
from flask import Blueprint, request, jsonify
from app.extensions import mongo, socketio
from app.socket_state import (
    FRAME_TRACKER,
    TEACHER_ROOMS,
    ALERT_CACHE,
    USER_SOCKETS,
)
import base64
import os
import uuid
from datetime import datetime
from deepface import DeepFace

emotion_bp = Blueprint("emotion", __name__)

# frame_tracker = {}


UPLOAD_FOLDER = "uploads/emotions"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)


def _parse_timestamp(ts_value):
    try:
        if not ts_value:
            return datetime.utcnow()
        return datetime.utcfromtimestamp(int(ts_value) / 1000)
    except:
        return datetime.utcnow()


# ================= DETECT =================


@emotion_bp.route("/detect", methods=["POST"])
def detect_emotion():
    data = request.json or {}

    print("REQUEST DATA:", data)
    print("FRAME_TRACKER ID:", id(FRAME_TRACKER))

    # student_id = (data.get("studentId") or "").strip()
    user_id = (data.get("userId") or data.get("studentId") or "").strip()

    role = (data.get("role") or "student").strip().lower()



    name = (data.get("name") or "").strip()
    meeting_id = (data.get("meetingId") or "").strip()
    image_base64 = data.get("image")
    timestamp = data.get("timestamp")

    if not user_id:
        return jsonify({"msg":"userId missing"}),400

    if not meeting_id:
        return jsonify({"msg":"meetingId missing"}),400

    if not image_base64:
        return jsonify({"msg":"image missing"}),400

    if not user_id or not meeting_id or not image_base64:
        return jsonify({"success": False, "msg": "missing data"}), 400

    try:
        print("📌 REQUEST RECEIVED")

        print("ROUTE MODULE:", __name__)
        print("ROUTE FRAME_TRACKER ID:", id(FRAME_TRACKER))
        print("ROUTE FRAME_TRACKER:", FRAME_TRACKER)

        print("Meeting ID :", meeting_id)
        print("Frame Tracker :", FRAME_TRACKER)

        # ================= CHECK MEETING ACTIVE =================
        if meeting_id not in FRAME_TRACKER:
            return jsonify({
                "success": False,
                "msg": "emotion not active"
            }), 400

        # ================= CLEAN IMAGE =================
        if "," in image_base64:
            image_base64 = image_base64.split(",")[1]

        img_bytes = base64.b64decode(image_base64)

        # filename = f"{student_id}_{uuid.uuid4().hex}.jpg"
        filename = f"{user_id}_{uuid.uuid4().hex}.jpg"
        filepath = os.path.join(UPLOAD_FOLDER, filename)

        with open(filepath, "wb") as f:
            f.write(img_bytes)

        # ================= EMOTION =================
        result = DeepFace.analyze(
            img_path=filepath,
            actions=["emotion"],
            enforce_detection=False
        )

        if isinstance(result, list):
            result = result[0]

        emotion = result.get("dominant_emotion", "neutral")

        # print(f"🎯 {student_id} => {emotion}")
        print(f"🎯 [{role}] {user_id} => {emotion}")

        # ================= INIT TRACKER =================
        tracker = FRAME_TRACKER[meeting_id]
        print("Tracker:", tracker)
        print("Students:", tracker["students"])
        print("Current User:", user_id)
        students = tracker["students"]

        if user_id not in students:
         students[user_id] = 0
         print("After Add:", students)

        # if students[student_id] >= tracker["target_per_student"]:
        if students[user_id] >= tracker["target_per_student"]:
            return jsonify({"success": True, "skipped": True})
            print("After Increment:", students)

        # students[student_id] += 1
        students[user_id] += 1

        # ================= SAVE DB =================
        print("Saving To Mongo...")
        document = {
            "userId": user_id,
            "name": name,
            "role": role,
            "meetingId": meeting_id,
            "emotion": emotion,
            "imageFile": filename,
            "timestamp": _parse_timestamp(timestamp),
            "createdAt": datetime.utcnow()
        }

        print(document)

        insert_result = mongo.db.emotions.insert_one(document)

        # ================= SOCKET UPDATE =================

        socketio.emit(
            "emotion_update",
            {
                "meetingId": meeting_id,
                "studentId": user_id,
                "emotion": emotion,
            },
        )

        print("FRAME_TRACKER =", FRAME_TRACKER)
        print("TEACHER_ROOMS =", TEACHER_ROOMS)
        print("USER_SOCKETS =", USER_SOCKETS)

        # ================= LIVE ALERT =================

        recent = list(
            mongo.db.emotions.find({
            "meetingId": meeting_id,
            "userId": user_id
        })
        .sort("createdAt", -1)
        .limit(5)
        )

        recent_emotions = [x["emotion"] for x in recent]

        sad_count = recent_emotions.count("sad")
        fear_count = recent_emotions.count("fear")
        disgust_count = recent_emotions.count("disgust")
        

        alert_key = f"{meeting_id}_{user_id}"

        print("Recent Emotions:", recent_emotions)
        print("Sad Count:", sad_count)
        print("Fear Count:", fear_count)
        print("Disgust Count:", disgust_count)

        # Student struggling
        if sad_count >= 3 or fear_count >= 3 or disgust_count >= 3:

        
            print("🚨 ALERT CONDITION TRUE")
            print("Alert Key:", alert_key)
            print("Alert Cache:", ALERT_CACHE)

            # if alert_key not in ALERT_CACHE:

            #     ALERT_CACHE[alert_key] = True
                
            print("🚨 Sending Alerts")
            teacher_sid = TEACHER_ROOMS.get(meeting_id)

            print("Teacher SID:", teacher_sid)

            student_sid = USER_SOCKETS.get(user_id)
            print("Student SID:", student_sid)

                # Teacher popup
            if teacher_sid:
                    socketio.emit(
                            "teacher_alert",
                            {
                                "meetingId": meeting_id,
                                "studentName": name,
                                "emotion": emotion,
                                "userId": user_id,
                                "role": role,
                            },
                            to=teacher_sid,
                        )
                    print("========== TEACHER ALERT ==========")
                    print("name =", name)
                    print("role =", role)
                    print("userId =", user_id)
                    print("meetingId =", meeting_id)
                    print("emotion =", emotion)
                # Student popup
            student_sid = USER_SOCKETS.get(user_id)
            if student_sid:
                    socketio.emit(
                        "student_alert",
                        {
                            "meetingId": meeting_id,
                            "userId": user_id,
                            "emotion": emotion,
                            "message": "You seem confused or sad. Please ask your teacher if you need help."
                        },
                        to=student_sid,
                    )    
            # Student recovered
            else:

                ALERT_CACHE.pop(alert_key, None)

            # ================= AUTO STOP (FIXED LOGIC) =================
            all_done = all(
                    count >= tracker["target_per_student"]
                    for count in students.values()
                )

            if all_done:
                    print("🔥 AUTO OFF TRIGGERED")

                    socketio.emit("emotion_off", {
                        "meetingId": meeting_id
                    })

                    FRAME_TRACKER.pop(meeting_id, None)

            return jsonify({"success": True, "emotion": emotion}), 200

    except Exception as e:
        print("❌ ERROR:", e)
    # return jsonify({"success": False, "error": str(e)}), 500
    return jsonify({
    "success": True,
    "emotion": emotion
    }),200


# ================= ANALYTICS =================

@emotion_bp.route("/analytics/<meetingId>", methods=["GET"])
def get_analytics(meetingId):

    role = request.args.get("role")

    query = {
        "meetingId": meetingId
    }

    if role:
        query["role"] = role

    data = list(mongo.db.emotions.find(query))

    result = {}

    for item in data:
        emotion = item.get("emotion", "unknown")
        result[emotion] = result.get(emotion, 0) + 1

    return jsonify(result), 200


# ================= PER STUDENT =================

@emotion_bp.route("/per-student/<meetingId>", methods=["GET"])
def per_student_analytics(meetingId):

    data = list(
        mongo.db.emotions.find(
            {"meetingId": meetingId}
        ).sort("createdAt", 1)
    )

    students = {}

    for item in data:

        sid = item.get("userId")

        if sid not in students:

            students[sid] = {
                "name": item.get("name", "Unknown"),
                "role": item.get("role", "student"),
                "emotions": []
            }

        students[sid]["emotions"].append(
            item.get("emotion", "neutral")
        )

    leaderboard = []

    for sid, info in students.items():

        if info["role"] == "student":

            positive = sum(
                1
                for e in info["emotions"]
                if e in ["happy", "neutral", "surprise"]
            )

            leaderboard.append({
                "studentId": sid,
                "name": info["name"],
                "score": positive
            })

    leaderboard.sort(
        key=lambda x: x["score"],
        reverse=True
    )

    return jsonify({
        "students": students,
        "leaderboard": leaderboard
    }), 200