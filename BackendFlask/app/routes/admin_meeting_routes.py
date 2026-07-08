
from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required
from datetime import datetime
from app import mongo

admin_meeting_bp = Blueprint("admin_meeting_bp", __name__)

# ================= CREATE (ADMIN) =================
@admin_meeting_bp.route("/meetings", methods=["POST"])
@jwt_required()
def create_admin_meeting():
    data = request.json

    meeting = {
        "meetingId": data.get("meetingId"),
        "title": data.get("title"),
        "subject": data.get("subject"),
        "topic": data.get("topic"),
        "date": data.get("date"),
        "time": data.get("time"),
        "endTime": data.get("endTime"),  # 🔥 ADD THIS
        "audience": data.get("audience"),  # 🔥 ADD THIS (Teacher/Student)
        "standard": data.get("standard", "ALL"),
        "link": data.get("link") or data.get("meetingLink"),
        "createdBy": "admin",
        "teacherId": data.get("teacherId", "ALL"),

        # 🔥 TTL FIELD (DO NOT REMOVE)
        "createdAt": datetime.utcnow()
    }

    mongo.db.meetings.insert_one(meeting)
    return jsonify({"message": "Admin meeting created"}), 201

# ================= GET (ADMIN DASHBOARD) =================
@admin_meeting_bp.route("/meetings", methods=["GET"])
@jwt_required()
def get_admin_meetings():

    meetings = mongo.db.meetings.find(
        {"createdBy": "admin"}
    ).sort("createdAt", -1)

    teacher_count = mongo.db.users.count_documents({"role": "teacher"})

    result = []
    for m in meetings:
        m["_id"] = str(m["_id"])
        m["teacherCount"] = teacher_count
        result.append(m)

    return jsonify(result), 200


# ================= UPDATE =================
@admin_meeting_bp.route("/meetings/<meetingId>", methods=["PUT"])
@jwt_required()
def update_admin_meeting(meetingId):
    data = request.json

    for key in ["createdAt", "createdBy", "teacherId"]:
        data.pop(key, None)

    res = mongo.db.meetings.update_one(
        {"meetingId": meetingId, "createdBy": "admin"},
        {"$set": data}
    )

    if res.matched_count == 0:
        return jsonify({"message": "Meeting not found"}), 404

    return jsonify({"message": "Admin meeting updated"}), 200


# ================= DELETE =================
@admin_meeting_bp.route("/meetings/<meetingId>", methods=["DELETE"])
@jwt_required()
def delete_admin_meeting(meetingId):
    res = mongo.db.meetings.delete_one(
        {"meetingId": meetingId, "createdBy": "admin"}
    )

    if res.deleted_count == 0:
        return jsonify({"message": "Meeting not found"}), 404

    return jsonify({"message": "Admin meeting deleted"}), 200
