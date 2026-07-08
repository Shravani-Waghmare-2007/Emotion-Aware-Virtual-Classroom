from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from bson import ObjectId
from datetime import datetime
from app import mongo

attendance_bp = Blueprint("attendance_bp", __name__)
@attendance_bp.route("/mark", methods=["POST"])
@jwt_required()
def mark_attendance():

    student_id = str(get_jwt_identity())

    data = request.json
    meeting_id = data.get("meetingId")

    if not meeting_id:
        return jsonify({"message": "Meeting ID missing"}), 400

    # Already marked?
    already = mongo.db.attendance.find_one({
        "meetingId": meeting_id,
        "studentId": student_id
    })

    if already:
        return jsonify({"message": "Attendance already marked"}), 200

    student = mongo.db.users.find_one({
        "_id": ObjectId(student_id)
    })

    mongo.db.attendance.insert_one({

        "meetingId": meeting_id,
        "studentId": student_id,
        "studentName": student.get("name", "Student"),
        "present": True,
        "joinTime": datetime.utcnow()

    })

    return jsonify({
        "message": "Attendance Marked Successfully"
    }), 201