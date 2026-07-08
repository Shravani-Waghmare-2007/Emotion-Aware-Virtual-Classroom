
from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from datetime import datetime
from app import mongo

teacher_meeting_bp = Blueprint("teacher_meeting_bp", __name__)

# ================= CREATE (TEACHER) =================
@teacher_meeting_bp.route("/meetings", methods=["POST"])
@jwt_required()
def create_teacher_meeting():
    teacher_id = str(get_jwt_identity())
    data = request.json

    standard = data.get("standard")

    if standard == "ALL":
        students_count = mongo.db.users.count_documents({
            "role": "student"
        })
    else:
        students_count = mongo.db.users.count_documents({
            "role": "student",
            "batch": standard
        })

    meeting = {
        "meetingId": data.get("meetingId"),
        "title": data.get("title"),
        "subject": data.get("subject"),
        "topic": data.get("topic"),
        "duration": 60,
        "standard": standard,
        "students": students_count,
        "link": data.get("link"),
        "date": data.get("date"),
        "time": data.get("time"),
        "endTime": data.get("endTime"),
        "createdBy": "teacher",
        "teacherId": teacher_id,
        "createdAt": datetime.utcnow()
    }

    result = mongo.db.meetings.insert_one(meeting)

    return jsonify({
        "message": "Teacher meeting created",
        "meetingId": meeting["meetingId"],
        "insertedId": str(result.inserted_id),
        "students": students_count
    }), 201


# ================= GET (TEACHER DASHBOARD) =================
@teacher_meeting_bp.route("/meetings", methods=["GET"])
@jwt_required()
def get_teacher_meetings():
    teacher_id = str(get_jwt_identity())

    meetings_cursor = mongo.db.meetings.find({
    "createdBy": "teacher",
    "teacherId": teacher_id
    }).sort("createdAt", -1)

    result = []
    for m in meetings_cursor:
        m["_id"] = str(m["_id"])
        result.append(m)

    return jsonify(result), 200


# ================= 🔥 STUDENT BATCH ROUTE =================
@teacher_meeting_bp.route("/meetings/batch/<batch>", methods=["GET"])
def get_meetings_by_batch(batch):

    meetings_cursor = mongo.db.meetings.find({
    "createdBy": "teacher",
    "$or": [
        {"standard": batch},
        {"standard": "ALL"},
        {"standard": {"$regex": "^ALL$", "$options": "i"}}
    ]
    }).sort("createdAt", -1)
    result = []
    for m in meetings_cursor:
        m["_id"] = str(m["_id"])
        if "students" in m:
         m["students_count"] = m["students"]
        result.append(m)

    return jsonify(result), 200


# ================= UPDATE =================
@teacher_meeting_bp.route("/meetings/<meetingId>", methods=["PUT"])
@jwt_required()
def update_teacher_meeting(meetingId):
    teacher_id = str(get_jwt_identity())
    data = request.json

    data.pop("createdAt", None)
    data.pop("teacherId", None)
    data.pop("createdBy", None)

    if "standard" in data:
        standard = data.get("standard")

        if standard == "ALL":
            students_count = mongo.db.users.count_documents({
                "role": "student"
            })
        else:
            students_count = mongo.db.users.count_documents({
                "role": "student",
                "batch": standard
            })

        data["students"] = students_count

    res = mongo.db.meetings.update_one(
        {
            "meetingId": meetingId,
            "createdBy": "teacher",
            "teacherId": teacher_id
        },
        {"$set": data}
    )

    if res.matched_count == 0:
        return jsonify({"message": "Not allowed or meeting not found"}), 403

    return jsonify({"message": "Meeting updated"}), 200


# ================= DELETE =================
@teacher_meeting_bp.route("/meetings/<meetingId>", methods=["DELETE"])
@jwt_required()
def delete_teacher_meeting(meetingId):
    teacher_id = str(get_jwt_identity())

    res = mongo.db.meetings.delete_one({
        "meetingId": meetingId,
        "createdBy": "teacher",
        "teacherId": teacher_id
    })

    if res.deleted_count == 0:
        return jsonify({"message": "Not allowed or meeting not found"}), 403

    return jsonify({"message": "Meeting deleted"}), 200
