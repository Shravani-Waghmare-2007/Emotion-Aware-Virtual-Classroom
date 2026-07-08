from flask import Blueprint, jsonify
from flask_jwt_extended import jwt_required
from app import mongo

student_bp = Blueprint("student_bp", __name__)

# 🔢 COUNT STUDENTS BY STANDARD
@student_bp.route("/count", methods=["GET"])
@jwt_required()
def count_students():
    result = {
        "ALL": mongo.db.users.count_documents({"role": "student"}),
        "FY": mongo.db.users.count_documents({"role": "student", "batch": "FY"}),
        "SY": mongo.db.users.count_documents({"role": "student", "batch": "SY"}),
        "TY": mongo.db.users.count_documents({"role": "student", "batch": "TY"}),
    }
    return jsonify(result), 200
