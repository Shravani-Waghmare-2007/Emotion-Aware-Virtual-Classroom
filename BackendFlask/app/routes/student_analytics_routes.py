from flask import Blueprint, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app import mongo

student_analytics_bp = Blueprint(
    "student_analytics_bp",
    __name__
)


# =====================================================
# STUDENT HISTORY
# =====================================================

@student_analytics_bp.route("/history", methods=["GET"])
@jwt_required()
def student_history():

    student_id = str(get_jwt_identity())

    analytics = list(
        mongo.db.meeting_analytics.find()
    )

    history = []

    for meeting in analytics:

        students = meeting.get("perStudent", {})

        if student_id not in students:
            continue

        student = students[student_id]

        emotions = student.get("emotions", [])

        total = len(emotions)

        positive = 0

        alerts = 0

        for emotion in emotions:

            if emotion in [
                "happy",
                "neutral",
                "surprise"
            ]:
                positive += 1

            if emotion in [
                "sad",
                "fear",
                "angry",
                "disgust"
            ]:
                alerts += 1

        engagement = 0

        if total > 0:
            engagement = round(
                (positive / total) * 100
            )

        attendance = mongo.db.attendance.find_one({

            "meetingId": meeting.get("meetingId"),

            "studentId": student_id

        })

        attendance_status = "Absent"

        if attendance and attendance.get("present"):
            attendance_status = "Present"

        current_emotion = "Neutral"

        if total > 0:
            current_emotion = emotions[-1].capitalize()

        history.append({

            "meetingId": meeting.get("meetingId"),

            "meetingName": meeting.get(
                "title",
                "Meeting"
            ),

            "subject": meeting.get(
                "subject",
                "-"
            ),

            "date": meeting.get(
                "date",
                "-"
            ),

            "attendance": attendance_status,

            "engagement": engagement,

            "alerts": alerts,

            "currentEmotion": current_emotion

        })

    return jsonify(history), 200
# =====================================================
# SINGLE MEETING ANALYTICS
# =====================================================

@student_analytics_bp.route(
    "/analytics/<meetingId>",
    methods=["GET"]
)
@jwt_required()
def student_meeting_analytics(meetingId):

    student_id = str(get_jwt_identity())

    meeting = mongo.db.meeting_analytics.find_one({

        "meetingId": meetingId

    })

    if not meeting:

        return jsonify({
            "message": "Analytics not found"
        }), 404

    students = meeting.get("perStudent", {})

    if student_id not in students:

        return jsonify({
            "message": "Student data not found"
        }), 404

    student = students[student_id]

    emotions = student.get("emotions", [])

    total = len(emotions)

    positive = 0

    alerts = 0

    for emotion in emotions:

        if emotion in [
            "happy",
            "neutral",
            "surprise"
        ]:
            positive += 1

        if emotion in [
            "sad",
            "fear",
            "angry",
            "disgust"
        ]:
            alerts += 1

    engagement = 0

    if total > 0:

        engagement = round(
            (positive / total) * 100
        )

    attendance = mongo.db.attendance.find_one({

        "meetingId": meetingId,

        "studentId": student_id

    })

    attendance_status = "Absent"

    if attendance and attendance.get("present"):

        attendance_status = "Present"

    current_emotion = "Neutral"

    if total > 0:

        current_emotion = emotions[-1].capitalize()

    return jsonify({

        "meetingId": meeting.get("meetingId"),

        "meetingName": meeting.get(
            "title",
            "Meeting"
        ),

        "subject": meeting.get(
            "subject",
            "-"
        ),

        "topic": meeting.get(
            "topic",
            "-"
        ),

        "date": meeting.get(
            "date",
            "-"
        ),

        "attendance": attendance_status,

        "engagement": engagement,

        "alerts": alerts,

        "currentEmotion": current_emotion,

        "emotions": emotions,

        "aiSummary":
            "You maintained good attention during this lecture. Keep participating actively."

    }), 200