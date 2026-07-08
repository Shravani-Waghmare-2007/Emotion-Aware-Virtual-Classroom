from flask import request
from flask_socketio import join_room, leave_room, emit
from app.socket_state import (
    FRAME_TRACKER,
    TEACHER_ROOMS,
    ALERT_CACHE,
    USER_SOCKETS,
)
CONNECTED_CLIENTS = {}
ACTIVE_USER_SOCKETS = {}
# TEACHER_ROOMS = {}
# ALERT_CACHE = {}
SID_MEETINGS = {}
SID_BATCH_ROOM = {}

ACTIVE_MEETINGS = {}
ACTIVE_BATCH_MEETINGS = {}
GLOBAL_ACTIVE_MEETING_ID = None


def _build_user_key(role, student_id, teacher_id, sid):
    role = (role or "").strip().lower()

    if role == "student" and student_id:
        return f"student:{student_id}"

    if role in ["teacher", "admin"] and teacher_id:
        return f"{role}:{teacher_id}"

    return f"{role or 'unknown'}:{sid}"


def _normalize_batch(batch_value):
    return (batch_value or "").strip()


def _send_existing_active_class_to_sid(sid, batch):
    global GLOBAL_ACTIVE_MEETING_ID

    batch = _normalize_batch(batch)

    active_meeting_id = ACTIVE_BATCH_MEETINGS.get(batch)
    if active_meeting_id:
        active_payload = ACTIVE_MEETINGS.get(active_meeting_id)
        if active_payload:
            emit("class_started", active_payload, to=sid)
            print(
                f"SOCKET: sent batch active class_started to sid={sid} "
                f"for batch={batch} meetingId={active_meeting_id}"
            )
            return

    if GLOBAL_ACTIVE_MEETING_ID:
        active_payload = ACTIVE_MEETINGS.get(GLOBAL_ACTIVE_MEETING_ID)
        if active_payload:
            emit("class_started", active_payload, to=sid)
            print(
                f"SOCKET: sent GLOBAL active class_started to sid={sid} "
                f"for batch={batch} meetingId={GLOBAL_ACTIVE_MEETING_ID}"
            )


def register_socket_events(socketio):
    @socketio.on("connect")
    def on_connect():
        sid = request.sid

        student_id = (request.args.get("studentId", "") or "").strip()
        batch = (request.args.get("batch", "") or "").strip()
        role = (request.args.get("role", "") or "").strip().lower()
        teacher_id = (request.args.get("teacherId", "") or "").strip()

        user_key = _build_user_key(role, student_id, teacher_id, sid)

        print(
            f"SOCKET: connect sid={sid} role={role} "
            f"studentId={student_id} batch={batch} teacherId={teacher_id}"
        )

        old_sid = ACTIVE_USER_SOCKETS.get(user_key)
        if old_sid and old_sid != sid:
            print(
                f"SOCKET: duplicate user detected "
                f"user_key={user_key} old_sid={old_sid} new_sid={sid}"
            )

            old_meetings = SID_MEETINGS.get(old_sid, set())
            for meeting_id in list(old_meetings):
                try:
                    leave_room(meeting_id, sid=old_sid)
                    print(
                        f"SOCKET: force removed old sid={old_sid} "
                        f"from meeting room {meeting_id}"
                    )
                except Exception as e:
                    print(
                        f"SOCKET: old meeting cleanup error "
                        f"sid={old_sid} room={meeting_id} err={e}"
                    )

            old_batch_room = SID_BATCH_ROOM.get(old_sid)
            if old_batch_room:
                try:
                    leave_room(old_batch_room, sid=old_sid)
                    print(
                        f"SOCKET: force removed old sid={old_sid} "
                        f"from batch room {old_batch_room}"
                    )
                except Exception as e:
                    print(
                        f"SOCKET: old batch cleanup error "
                        f"sid={old_sid} room={old_batch_room} err={e}"
                    )

            CONNECTED_CLIENTS.pop(old_sid, None)
            SID_MEETINGS.pop(old_sid, None)
            SID_BATCH_ROOM.pop(old_sid, None)

        ACTIVE_USER_SOCKETS[user_key] = sid
        CONNECTED_CLIENTS[sid] = {
            "sid": sid,
            "studentId": student_id,
            "teacherId": teacher_id,
            "batch": batch,
            "role": role,
            "userKey": user_key,
        }
        SID_MEETINGS[sid] = set()

        if batch:
            batch_room = f"batch:{batch}"
            join_room(batch_room)
            SID_BATCH_ROOM[sid] = batch_room
            print(f"SOCKET: joined batch room {batch_room}")

            _send_existing_active_class_to_sid(sid, batch)

        emit("connected", {"sid": sid})

    @socketio.on("disconnect")
    def on_disconnect():
        sid = request.sid
        info = CONNECTED_CLIENTS.get(sid, {})
        user_key = info.get("userKey")

        print(f"SOCKET: disconnect {sid}")

        meetings = SID_MEETINGS.get(sid, set())
        for meeting_id in list(meetings):
            try:
                leave_room(meeting_id)
                print(f"SOCKET: disconnect cleanup left meeting room {meeting_id}")
            except Exception as e:
                print(f"SOCKET: disconnect cleanup error meeting={meeting_id} err={e}")

        batch_room = SID_BATCH_ROOM.get(sid)
        if batch_room:
            try:
                leave_room(batch_room)
                print(f"SOCKET: disconnect cleanup left batch room {batch_room}")
            except Exception as e:
                print(f"SOCKET: disconnect batch cleanup error room={batch_room} err={e}")

        if user_key and ACTIVE_USER_SOCKETS.get(user_key) == sid:
            ACTIVE_USER_SOCKETS.pop(user_key, None)

        CONNECTED_CLIENTS.pop(sid, None)
        SID_MEETINGS.pop(sid, None)
        SID_BATCH_ROOM.pop(sid, None)

    @socketio.on("join_batch")
    def join_batch(data):
        sid = request.sid
        data = data or {}
        batch = (data.get("batch") or "").strip()

        if not batch:
            return

        batch_room = f"batch:{batch}"

        old_batch_room = SID_BATCH_ROOM.get(sid)
        if old_batch_room and old_batch_room != batch_room:
            try:
                leave_room(old_batch_room)
            except Exception:
                pass

        join_room(batch_room)
        SID_BATCH_ROOM[sid] = batch_room

        print(f"SOCKET: join_batch -> {batch_room}")
        emit("joined_batch", {"batch": batch})

        _send_existing_active_class_to_sid(sid, batch)

    @socketio.on("join_meeting")
    def join_meeting(data):
        
        sid = request.sid
        data = data or {}

        meeting_id = (data.get("meetingId") or "").strip()

        if not meeting_id:
            return

        role = (data.get("role") or "").lower()

        user_id = (
            data.get("userId")
            or data.get("teacherId")
            or data.get("studentId")
            or ""
        ).strip()

        print("JOIN DATA:", data)
        print("USER_ID:", user_id)
        print("ROLE:", role)


        # Teacher Register
        if role == "teacher":
            TEACHER_ROOMS[meeting_id] = sid
            print(f"Teacher Registered : {sid}")
            print("TEACHER_ROOMS =", TEACHER_ROOMS)
            print("USER_SOCKETS =", USER_SOCKETS)
        # Student Register
        elif role == "student" and user_id:
            USER_SOCKETS[user_id] = sid
            print(f"Student Registered : {user_id} -> {sid}")
            print("TEACHER_ROOMS =", TEACHER_ROOMS)
            print("USER_SOCKETS =", USER_SOCKETS)
        joined_rooms = SID_MEETINGS.get(sid, set())

        if meeting_id in joined_rooms:
            print(f"SOCKET: sid={sid} already in meeting room {meeting_id}")
            emit("joined_meeting", {"meetingId": meeting_id}, to=sid)
            return

        join_room(meeting_id)

        print(f"{sid} joined room {meeting_id}")

        joined_rooms.add(meeting_id)
        SID_MEETINGS[sid] = joined_rooms

        emit("joined_meeting", {"meetingId": meeting_id}, to=sid)

        active_payload = ACTIVE_MEETINGS.get(meeting_id)

        if active_payload:
            emit("class_started", active_payload, to=sid)



        # user_id = (
        #     data.get("userId")
        #     or data.get("studentId")
        #     or ""
        # ).strip()

        # if user_id:
        #     USER_SOCKETS.pop(user_id, None)

    @socketio.on("leave_meeting")
    def leave_meeting(data):
        sid = request.sid
        data = data or {}
        meeting_id = (data.get("meetingId") or "").strip()

        user_id = (
            data.get("userId")
            or data.get("studentId")
            or ""
        ).strip()

        if TEACHER_ROOMS.get(meeting_id) == sid:
            TEACHER_ROOMS.pop(meeting_id, None)
            # Remove alert cache of this meeting
            keys = [
                    k for k in ALERT_CACHE
                    if k.startswith(f"{meeting_id}_")
                ]

            for k in keys:
                ALERT_CACHE.pop(k, None)

                # Remove frame tracker
                FRAME_TRACKER.pop(meeting_id, None)

                # Remove all connected students
                USER_SOCKETS.clear()
            ALERT_CACHE.clear()

        if not meeting_id:
            return

        joined_rooms = SID_MEETINGS.get(sid, set())

        if meeting_id in joined_rooms:
            try:
                leave_room(meeting_id)
            except Exception:
                pass

            joined_rooms.discard(meeting_id)
            SID_MEETINGS[sid] = joined_rooms
        if user_id:
            USER_SOCKETS.pop(user_id, None)
        print(f"Student Socket Removed : {user_id}")
        print(f"SOCKET: left meeting room {meeting_id}")
        emit("left_meeting", {"meetingId": meeting_id}, to=sid)

    @socketio.on("class_started")
    def class_started(data):
        global GLOBAL_ACTIVE_MEETING_ID

        data = data or {}
        meeting_id = (data.get("meetingId") or "").strip()
        batch = _normalize_batch(data.get("batch"))
        teacher_name = (data.get("teacherName") or "Teacher").strip()
        ts = data.get("ts")

        if not meeting_id:
            return

        old_payload = ACTIVE_MEETINGS.get(meeting_id)
        if old_payload and old_payload.get("ts") == ts:
            print(f"SOCKET: duplicate class_started ignored meetingId={meeting_id}")
            return

        payload = {
            "meetingId": meeting_id,
            "batch": batch,
            "teacherName": teacher_name,
            "ts": ts,
        }

        ACTIVE_MEETINGS[meeting_id] = payload

        if batch.upper() == "ALL":
            GLOBAL_ACTIVE_MEETING_ID = meeting_id
            print(f"SOCKET: GLOBAL active class set meetingId={meeting_id}")
            socketio.emit("class_started", payload)
            print("SOCKET: class_started broadcasted to ALL clients")
        elif batch:
            ACTIVE_BATCH_MEETINGS[batch] = meeting_id
            emit("class_started", payload, room=f"batch:{batch}")
            print(f"SOCKET: class_started emitted to batch room batch:{batch}")

        emit("class_started", payload, room=meeting_id)
        print(f"SOCKET: class_started {payload}")

    

    @socketio.on("emotion_on")
    def emotion_on(data):
        data = data or {}
        print("FRAME_TRACKER ID:", id(FRAME_TRACKER))

        meeting_id = (data.get("meetingId") or "").strip()

        if not meeting_id:
            return

        student_count = int(data.get("studentCount", 1))

        # Initialize frame tracker
        FRAME_TRACKER[meeting_id] = {
            "students": {},
            "target_per_student": 1000
        }



        print("SOCKET MODULE:", __name__)
        print("SOCKET FRAME_TRACKER ID:", id(FRAME_TRACKER))
        print("SOCKET FRAME_TRACKER:", FRAME_TRACKER) 

        print("Emotion Tracker Started")
        print(FRAME_TRACKER)

        emit("emotion_on", data, room=meeting_id)

        print(f"SOCKET: emotion_on {data}")

    @socketio.on("emotion_off")
    def emotion_off(data):
        print("emotion_off received but ignored for testing")
        return
        # data = data or {}

        meeting_id = (data.get("meetingId") or "").strip()

        if not meeting_id:
         return

        if meeting_id in FRAME_TRACKER:
            # FRAME_TRACKER.pop(meeting_id)

            emit("emotion_off", data, room=meeting_id)

            print(f"SOCKET: emotion_off {data}")

    @socketio.on("meeting_ended")
    def meeting_ended(data):
        global GLOBAL_ACTIVE_MEETING_ID

        data = data or {}
        meeting_id = (data.get("meetingId") or "").strip()

        if not meeting_id:
            return

        old_payload = ACTIVE_MEETINGS.pop(meeting_id, None)
        TEACHER_ROOMS.pop(meeting_id, None)
        if old_payload:
            old_batch = _normalize_batch(old_payload.get("batch"))

            if old_batch.upper() == "ALL":
                if GLOBAL_ACTIVE_MEETING_ID == meeting_id:
                    GLOBAL_ACTIVE_MEETING_ID = None
                    print(f"SOCKET: cleared GLOBAL active meeting {meeting_id}")
            elif old_batch and ACTIVE_BATCH_MEETINGS.get(old_batch) == meeting_id:
                ACTIVE_BATCH_MEETINGS.pop(old_batch, None)

        emit("meeting_ended", data, room=meeting_id)
        socketio.emit("meeting_ended", data)
        print(f"SOCKET: meeting_ended {data}")