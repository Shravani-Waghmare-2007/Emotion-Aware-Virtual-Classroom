from flask import Blueprint, request, jsonify
from flask_jwt_extended import create_access_token
from app import mongo

auth_bp = Blueprint("auth_bp", __name__, url_prefix="/api/auth")


@auth_bp.route("/register", methods=["POST"])
def register():
    data = request.json
    email = data.get("email")
    password = data.get("password")
    role = data.get("role")

    if mongo.db.users.find_one({"email": email}):
        return jsonify({"message": "User already exists"}), 409

    mongo.db.users.insert_one({
        "email": email,
        "password": password,
        "role": role
    })

    return jsonify({"message": "User registered successfully"}), 201


@auth_bp.route("/login", methods=["POST"])
def login():
    data = request.json
    email = data.get("email")
    password = data.get("password")

    user = mongo.db.users.find_one({"email": email})

    if not user or user["password"] != password:
        return jsonify({"message": "Invalid credentials"}), 401

    token = create_access_token(
        identity=str(user["_id"]),
        additional_claims={"role": user["role"]}
    )

    return jsonify({
        "token": token,
        "role": user["role"]
    }), 200
