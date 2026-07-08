
from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required
from app import mongo
from bson import ObjectId
from werkzeug.security import generate_password_hash
from datetime import datetime, timedelta

admin_bp = Blueprint("admin_bp", __name__)

# ================= TEACHER COUNT =================
@admin_bp.route("/teacher-count", methods=["GET"])
@jwt_required()
def teacher_count():
    count = mongo.db.users.count_documents({
        "role": "teacher"
    })
    return jsonify({"teachers": count}), 200


# ================= STUDENT COUNT =================
@admin_bp.route("/student-count", methods=["GET"])
@jwt_required()
def student_count():
    count = mongo.db.users.count_documents({
        "role": "student"
    })
    return jsonify({"students": count}), 200


# ================= TOTAL CLASSES =================
@admin_bp.route("/total-class-count", methods=["GET"])
@jwt_required()
def total_class_count():
    # 🔥 meetings collection (NOT classes)
    count = mongo.db.meetings.count_documents({})
    return jsonify({"totalClasses": count}), 200


# ================= ACTIVE CLASSES (LAST 24 HOURS) =================
@admin_bp.route("/active-class-count", methods=["GET"])
@jwt_required()
def active_class_count():
    last_24h = datetime.utcnow() - timedelta(hours=24)

    count = mongo.db.meetings.count_documents({
        "createdAt": {"$gte": last_24h}
    })

    return jsonify({"activeClasses": count}), 200


# ================= ADD USER (STUDENT / TEACHER) =================
@admin_bp.route("/add-user", methods=["POST"])
@jwt_required()
def add_user():
    try:
        data = request.json

        name = data.get("name")
        email = data.get("email")
        password = data.get("password")
        role = data.get("role")
        unique_id = data.get("uniqueId")
        batch = data.get("batch")  # only for students

        # ✅ validation
        if not all([name, email, password, role, unique_id]):
            return jsonify({"message": "All fields are required"}), 400

        # ✅ duplicate email
        if mongo.db.users.find_one({"email": email}):
            return jsonify({"message": "Email already exists"}), 400

        # ✅ duplicate uniqueId
        if mongo.db.users.find_one({"uniqueId": unique_id}):
            return jsonify({"message": "Unique ID already exists"}), 400

        # ✅ student must have batch
        if role == "student" and not batch:
            return jsonify({"message": "Batch is required for student"}), 400

        user = {
            "name": name,
            "email": email,
            "password": generate_password_hash(password),
            "role": role,
            "uniqueId": unique_id
        }

        if role == "student":
            user["batch"] = batch

        mongo.db.users.insert_one(user)

        return jsonify({"success": True}), 201

    except Exception as e:
        return jsonify({"message": str(e)}), 500


# ================= GET USERS BY ROLE =================
@admin_bp.route("/users/<role>", methods=["GET"])
@jwt_required()
def get_users_by_role(role):
    users = mongo.db.users.find({"role": role})

    user_list = []
    for user in users:
        user_list.append({
            "id": str(user["_id"]),
            "name": user.get("name"),
            "email": user.get("email"),
            "role": user.get("role"),
            "uniqueId": user.get("uniqueId"),
            "batch": user.get("batch")
        })

    return jsonify(user_list), 200


# ================= UPDATE USER =================
@admin_bp.route("/users/<user_id>", methods=["PUT"])
@jwt_required()
def update_user(user_id):
    data = request.json

    update_data = {
        "name": data.get("name"),
        "email": data.get("email"),
        "uniqueId": data.get("uniqueId")
    }

    if data.get("role") == "student":
        update_data["batch"] = data.get("batch")

    mongo.db.users.update_one(
        {"_id": ObjectId(user_id)},
        {"$set": update_data}
    )

    return jsonify({"message": "User updated successfully"}), 200


# ================= DELETE USER =================
@admin_bp.route("/users/<user_id>", methods=["DELETE"])
@jwt_required()
def delete_user(user_id):
    mongo.db.users.delete_one({"_id": ObjectId(user_id)})
    return jsonify({"message": "User deleted successfully"}), 200
