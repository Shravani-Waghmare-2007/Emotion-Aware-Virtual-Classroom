
from flask import Blueprint, request, jsonify
from flask_jwt_extended import create_access_token
from werkzeug.security import generate_password_hash, check_password_hash
from app import mongo

auth_bp = Blueprint("auth_bp", __name__)


# =========================
# 🟢 REGISTER
# =========================
@auth_bp.route("/register", methods=["POST"])
def register():
    data = request.get_json()

    name = data.get("name")
    email = data.get("email", "").lower().strip()
    password = data.get("password")
    role = data.get("role", "").lower().strip()
    batch = data.get("batch", "")

    if mongo.db.users.find_one({"email": email}):
        return jsonify({"message": "User already exists"}), 409

    hashed_password = generate_password_hash(password)

    mongo.db.users.insert_one({
        "name": name,
        "email": email,
        "password": hashed_password,
        "role": role,
        "batch": batch
    })

    return jsonify({"message": "User registered successfully"}), 201


# =========================
# 🔑 LOGIN
# =========================


@auth_bp.route("/login", methods=["POST"])
def login():
    try:
        data = request.get_json()

        print("Request:", data)

        if not data:
            return jsonify({"message": "No data received"}), 400

        email = data.get("email", "").lower().strip()
        password = data.get("password", "").strip()
        role = data.get("role", "").lower().strip()

        print("Email:", email)
        print("Role:", role)

        if not email or not password:
            return jsonify({"message": "Email and password are required"}), 400

        user = mongo.db.users.find_one({"email": email})

        if not user:
            return jsonify({"message": "Invalid email or password"}), 401

        # Role Check
        db_role = str(user.get("role", "")).lower().strip()

        if role and db_role != role:
            return jsonify({
                "message": f"This account is registered as '{db_role}', not '{role}'"
            }), 403

        stored_password = user.get("password")
        password_ok = False

        # Hashed Password
        if (
            isinstance(stored_password, str)
            and (
                stored_password.startswith("scrypt:")
                or stored_password.startswith("pbkdf2:")
            )
        ):
            password_ok = check_password_hash(stored_password, password)

        # Plain Password (Old Users)
        else:
            password_ok = stored_password == password

            if password_ok:
                mongo.db.users.update_one(
                    {"_id": user["_id"]},
                    {
                        "$set": {
                            "password": generate_password_hash(password)
                        }
                    }
                )

        if not password_ok:
            return jsonify({"message": "Invalid email or password"}), 401

        token = create_access_token(
            identity=str(user["_id"]),
            additional_claims={
                "role": user.get("role"),
                "name": user.get("name"),
                "email": user.get("email"),
                "batch": user.get("batch", "")
            }
        )

        return jsonify({
            "message": "Login Successful",
            "token": token,
            "user": {
                "_id": str(user["_id"]),
                "name": user.get("name"),
                "email": user.get("email"),
                "role": user.get("role"),
                "batch": user.get("batch", "")
            }
        }), 200

    except Exception as e:
        return jsonify({
            "message": "Server error",
            "error": str(e)
        }), 500


# =========================
# 🔧 RESET ADMIN PASSWORD
# =========================
@auth_bp.route("/reset-admin", methods=["GET"])
def reset_admin():
    new_hash = generate_password_hash("admin123")

    mongo.db.users.update_one(
        {"email": "admin@gmail.com"},
        {"$set": {"password": new_hash}}
    )

    return jsonify({
        "message": "Admin password reset successfully",
        "new_password": "admin123"
    }), 200