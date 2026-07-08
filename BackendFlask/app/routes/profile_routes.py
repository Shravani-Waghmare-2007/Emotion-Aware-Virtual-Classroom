from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app import mongo

profile_bp = Blueprint("profile_bp", __name__)

# 🔹 Get admin profile
@profile_bp.route("/me", methods=["GET"])
@jwt_required()
def get_profile():
    user_id = get_jwt_identity()
    user = mongo.db.users.find_one({"_id": user_id}, {"password": 0})

    user["_id"] = str(user["_id"])
    return jsonify(user), 200


# 🔹 Update admin profile
@profile_bp.route("/update", methods=["PUT"])
@jwt_required()
def update_profile():
    user_id = get_jwt_identity()
    data = request.json

    mongo.db.users.update_one(
        {"_id": user_id},
        {"$set": {
            "name": data.get("name"),
            "email": data.get("email")
        }}
    )

    return jsonify({"success": True, "message": "Profile updated"}), 200
