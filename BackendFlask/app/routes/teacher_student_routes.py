from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from werkzeug.security import generate_password_hash
from app.extensions import mongo

teacher_student_bp = Blueprint("teacher_student_bp", __name__)

@teacher_student_bp.route("/teacher/add-student", methods=["POST"])
@jwt_required()
def add_student_by_teacher():
    data = request.get_json()

    name = data.get("name", "").strip()
    email = data.get("email", "").strip().lower()
    password = data.get("password", "").strip()
    unique_id = data.get("uniqueId", "").strip()
    batch = data.get("batch", "").strip()

    if not name or not email or not password or not unique_id or not batch:
        return jsonify({"message": "All fields are required"}), 400

    if mongo.db.users.find_one({"email": email}):
        return jsonify({"message": "Email already exists"}), 400

    if mongo.db.users.find_one({"uniqueId": unique_id}):
        return jsonify({"message": "Student ID already exists"}), 400

    current_user_id = get_jwt_identity()

    student_data = {
        "name": name,
        "email": email,
        "password": generate_password_hash(password),
        "role": "student",
        "uniqueId": unique_id,
        "batch": batch,
        "teacherId": current_user_id,
        "status": "Active",
    }

    mongo.db.users.insert_one(student_data)

    return jsonify({"message": "Student added successfully"}), 201


@teacher_student_bp.route("/teacher/students", methods=["GET"])
@jwt_required()
def get_teacher_students():
    students_cursor = mongo.db.users.find(
        {"role": "student"},
        {"password": 0}
    )

    students = []
    for student in students_cursor:
        students.append({
            "_id": str(student.get("_id")),
            "name": student.get("name", ""),
            "email": student.get("email", ""),
            "uniqueId": student.get("uniqueId", ""),
            "batch": student.get("batch", ""),
            "status": student.get("status", "Active"),
        })

    return jsonify(students), 200