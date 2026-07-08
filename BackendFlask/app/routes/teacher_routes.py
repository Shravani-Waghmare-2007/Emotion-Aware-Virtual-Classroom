
from flask import Blueprint, jsonify, request
from flask_jwt_extended import jwt_required, get_jwt_identity
from app import mongo

teacher_bp = Blueprint("teacher_bp", __name__)

@teacher_bp.route("/students", methods=["GET"])
@jwt_required()
def get_teacher_students():
    print("AUTH HEADER FROM FRONTEND:", request.headers.get("Authorization"))

    teacher_id = get_jwt_identity()
    print("JWT IDENTITY:", teacher_id)

    students = mongo.db.users.find({"role": "student"})

    result = []
    for s in students:
        result.append({
            "id": str(s["_id"]),
            "name": s.get("name"),
            "grade": s.get("grade", "Grade 10"),
            "attendance": s.get("attendance", 0),
            "status": "Active"
        })

    return jsonify(result), 200
