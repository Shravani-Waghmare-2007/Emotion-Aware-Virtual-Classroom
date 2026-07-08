
from flask import Blueprint, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from datetime import datetime
from collections import Counter
from bson import ObjectId
from app import mongo

analytics_history_bp = Blueprint(
    "analytics_history_bp",
    __name__
)


# =====================================================
# END MEETING
# =====================================================

@analytics_history_bp.route("/end-meeting/<meetingId>", methods=["POST"])
@jwt_required()
def end_meeting(meetingId):

    try:

        teacher_id = str(get_jwt_identity())

        print("=" * 60)
        print("END MEETING API")
        print("Teacher JWT ID :", teacher_id)
        print("Meeting ID     :", meetingId)

        # ------------------------------------------------
        # Get Meeting
        # ------------------------------------------------

        meeting = mongo.db.meetings.find_one({
            "meetingId": meetingId,
            # "teacherId": teacher_id,
            "createdBy": "teacher"
        })

        print("Meeting Found :", meeting)

        if not meeting:
            return jsonify({
                "success": False,
                "message": "Meeting not found"
            }), 404
        print("STEP 1 OK")
        # ------------------------------------------------
        # Get Emotion Records
        # ------------------------------------------------

        emotions = list(
            mongo.db.emotions.find({
                "meetingId": meetingId
            })
        )

        print("Emotion Records :", len(emotions))

        if len(emotions) == 0:
            return jsonify({
                "success": False,
                "message": "No emotion data found"
            }), 404
        print("STEP 2 OK")
        # ------------------------------------------------
        # Teacher Records
        # ------------------------------------------------

        teacher_records = [
            e for e in emotions
            if e.get("role") == "teacher"
        ]

        teacher_counter = Counter(
            x.get("emotion", "neutral")
            for x in teacher_records
        )
        print("STEP 3 OK")

        # ------------------------------------------------
        # Student Records
        # ------------------------------------------------

        student_records = [
            e for e in emotions
            if e.get("role") == "student"
        ]

        student_counter = Counter(
            x.get("emotion", "neutral")
            for x in student_records
        )
        print("STEP 4 OK")

        # ------------------------------------------------
        # Attendance
        # ------------------------------------------------

        attendance_count = mongo.db.attendance.count_documents({
            "meetingId": meetingId,
            "present": True
        })
        print("STEP 5 OK")
        # ------------------------------------------------
        # Teacher Details
        # ------------------------------------------------

        teacher_user = mongo.db.users.find_one({
            "_id": ObjectId(teacher_id)
        })

        teacher_current = "No Data"

        if teacher_records:
            teacher_current = teacher_records[-1].get(
                "emotion",
                "neutral"
            )

        teacher_info = {
            "name": teacher_user.get("name", "Teacher")
            if teacher_user else "Teacher",

            "emotion": teacher_current
        }
        print("STEP 6 OK")

        # ------------------------------------------------
        # Per Student Analytics
        # ------------------------------------------------

        student_map = {}

        for record in student_records:

            sid = record.get("userId")

            if not sid:
                continue

            if sid not in student_map:

                student = mongo.db.users.find_one({
                    "_id": ObjectId(sid)
                })

                student_map[sid] = {
                    "studentId": sid,
                    "name": student.get("name", "Student")
                    if student else "Student",
                    "role": "student",
                    "emotions": []
                }

            student_map[sid]["emotions"].append(
                record.get("emotion", "neutral")
            )
            print("STEP 7 OK")
        # ------------------------------------------------
        # Leaderboard
        # ------------------------------------------------

        leaderboard = []

        for sid, student in student_map.items():

            positive = sum(
                1
                for e in student["emotions"]
                if e in [
                    "happy",
                    "neutral",
                    "surprise"
                ]
            )

            leaderboard.append({
                "studentId": sid,
                "name": student["name"],
                "score": positive
            })

        leaderboard.sort(
            key=lambda x: x["score"],
            reverse=True
        )
        print("STEP 8 OK")

                # ------------------------------------------------
        # Analytics Document
        # ------------------------------------------------

        analytics_document = {

            "meetingId": meeting["meetingId"],

            "teacherId": teacher_id,

            "title": meeting.get("title"),

            "subject": meeting.get("subject"),

            "topic": meeting.get("topic"),

            "date": meeting.get("date"),

            "time": meeting.get("time"),

            "duration": meeting.get("duration"),

            "students": meeting.get("students", 0),

            "attendance": attendance_count,

            "teacherEmotion": dict(teacher_counter),

            "studentEmotion": dict(student_counter),

            "teacher": teacher_info,

            "leaderboard": leaderboard,

            "perStudent": student_map,

            "studentAnalytics": list(student_map.values()),

            "aiSummary": {},

            "generatedAt": datetime.utcnow()

        }
        print("STEP 9 OK")
        # ------------------------------------------------
        # Save Analytics
        # ------------------------------------------------

        mongo.db.meeting_analytics.replace_one(
            {
                "meetingId": meetingId
            },
            analytics_document,
            upsert=True
        )

        print("Analytics Saved Successfully")

        return jsonify({

            "success": True,

            "message": "Meeting analytics generated successfully",

            "meetingId": meetingId

        }), 200

    except Exception as e:

        print("END MEETING ERROR :", str(e))

        import traceback
        traceback.print_exc()

        return jsonify({

            "success": False,

            "message": str(e)

        }), 500
print("STEP 10 OK")

# =====================================================
# OVERVIEW API
# =====================================================

@analytics_history_bp.route("/overview", methods=["GET"])
@jwt_required()
def get_overview():

    teacher_id = str(get_jwt_identity())

    analytics = list(
        mongo.db.meeting_analytics.find({
            # "teacherId": teacher_id
        })
    )

    total_meetings = len(analytics)

    total_students = 0

    teacher_emotions = Counter()

    student_emotions = Counter()

    attendance = 0

    for meeting in analytics:

        total_students += meeting.get("students", 0)

        attendance += meeting.get("attendance", 0)

        teacher_emotions.update(
            meeting.get("teacherEmotion", {})
        )

        student_emotions.update(
            meeting.get("studentEmotion", {})
        )

    average_engagement = 0

    if student_emotions:

        total = sum(student_emotions.values())

        positive = (
            student_emotions.get("happy", 0)
            + student_emotions.get("neutral", 0)
            + student_emotions.get("surprise", 0)
        )

        if total > 0:
            average_engagement = round(
                (positive / total) * 100
            )

    total_alerts = (
        student_emotions.get("sad", 0)
        + student_emotions.get("fear", 0)
        + student_emotions.get("angry", 0)
        + student_emotions.get("disgust", 0)
    )

    return jsonify({

        "totalMeetings": total_meetings,

        "totalStudents": total_students,

        "attendance": attendance,

        "averageEngagement": average_engagement,

        "totalAlerts": total_alerts

    }), 200
print("STEP 11 OK")

# =====================================================
# HISTORY API
# =====================================================

@analytics_history_bp.route("/history", methods=["GET"])
@jwt_required()
def get_history():

    teacher_id = str(get_jwt_identity())

    analytics = mongo.db.meeting_analytics.find().sort("generatedAt", -1)

    meetings = []

    for item in analytics:

        student_emotions = item.get(
            "studentEmotion",
            {}
        )
        print("STEP 12 OK")

        # -----------------------------
        # Engagement
        # -----------------------------

        engagement = 0

        if student_emotions:

            total = sum(student_emotions.values())

            positive = (
                student_emotions.get("happy", 0)
                + student_emotions.get("neutral", 0)
                + student_emotions.get("surprise", 0)
            )

            if total > 0:
                engagement = round(
                    (positive / total) * 100
                )
                print("STEP 13 OK")

        # -----------------------------
        # Alerts
        # -----------------------------

        alerts = (
            student_emotions.get("sad", 0)
            + student_emotions.get("fear", 0)
            + student_emotions.get("angry", 0)
            + student_emotions.get("disgust", 0)
        )

        meetings.append({

            "meetingId": item.get("meetingId"),

            "meetingName": item.get(
                "title"
            ) or item.get(
                "subject"
            ) or "Meeting",

            "subject": item.get(
                "subject",
                "-"
            ),

            "topic": item.get(
                "topic",
                "-"
            ),

            "date": item.get(
                "date",
                "-"
            ),

            "time": item.get(
                "time",
                "-"
            ),

            "duration": item.get(
                "duration",
                60
            ),

            "students": item.get(
                "students",
                0
            ),

            "attendance": item.get(
                "attendance",
                0
            ),

            "engagement": engagement,

            "alerts": alerts,

            # Live analytics sathi save kelela data
            "teacher": item.get(
                "teacher",
                {}
            ),

            "teacherEmotion": item.get(
                "teacherEmotion",
                {}
            ),

            "studentEmotion": item.get(
                "studentEmotion",
                {}
            ),

            "leaderboard": item.get(
                "leaderboard",
                []
            ),

            "perStudent": item.get(
                "perStudent",
                {}
            ),

            "studentAnalytics": item.get(
                "studentAnalytics",
                []
            ),

            "aiSummary": item.get(
                "aiSummary",
                {}
            )

        })

    return jsonify(meetings), 200
print("STEP 14 OK")
# =====================================================
# SINGLE MEETING ANALYTICS
# =====================================================

@analytics_history_bp.route("/meeting/<meetingId>", methods=["GET"])
@jwt_required()
def get_single_meeting(meetingId):

    teacher_id = str(get_jwt_identity())

    meeting = mongo.db.meeting_analytics.find_one({
        "meetingId": meetingId,
        # "teacherId": teacher_id
    })

    if not meeting:

        return jsonify({
            "success": False,
            "message": "Meeting not found"
        }), 404

    meeting["_id"] = str(meeting["_id"])

    return jsonify({

        "meetingId": meeting.get("meetingId"),

        "meetingName": meeting.get("title")
            or meeting.get("subject")
            or "Meeting",

        "subject": meeting.get("subject"),

        "topic": meeting.get("topic"),

        "date": meeting.get("date"),

        "time": meeting.get("time"),

        "duration": meeting.get("duration"),

        "students": meeting.get("students"),

        "attendance": meeting.get("attendance"),

        "teacher": meeting.get("teacher", {}),

        "teacherEmotion": meeting.get(
            "teacherEmotion",
            {}
        ),

        "studentEmotion": meeting.get(
            "studentEmotion",
            {}
        ),

        "leaderboard": meeting.get(
            "leaderboard",
            []
        ),

        "perStudent": meeting.get(
            "perStudent",
            {}
        ),

        "studentAnalytics": meeting.get(
            "studentAnalytics",
            []
        ),

        "aiSummary": meeting.get(
            "aiSummary",
            {}
        ),

        "generatedAt": meeting.get(
            "generatedAt"
        )

    }), 200
print("STEP 15 OK")
