from flask import Blueprint, request, jsonify
from app import mongo
from datetime import datetime

notice_bp = Blueprint("notice_bp", __name__)

# ================= CREATE NOTICE (ADMIN) =================
@notice_bp.route("/create", methods=["POST"])
def create_notice():
    try:
        data = request.json

        title = data.get("title")
        message = data.get("message")
        role = data.get("role")  # student / teacher / admin

        if not all([title, message, role]):
            return jsonify({
                "success": False,
                "message": "All fields are required"
            }), 400

        created_at = datetime.utcnow()

        created_by = data.get("createdBy", "created_by")

        notice = {
            "title": title,
            "message": message,
            "role": role,
            "createdBy": created_by,
            "createdAt": created_at
        }

        result = mongo.db.notices.insert_one(notice)

        # ✅ SEND CLEAN RESPONSE (ISO STRING)
        notice_response = {
            "_id": str(result.inserted_id),
            "title": title,
            "message": message,
            "role": role,
            "createdBy": "admin",
            "createdAt": created_at.isoformat()
        }

        return jsonify({
            "success": True,
            "notice": notice_response
        }), 201

    except Exception as e:
        return jsonify({
            "success": False,
            "message": str(e)
        }), 500


# ================= GET NOTICES (ROLE WISE) =================
@notice_bp.route("/<role>", methods=["GET"])
def get_notices(role):
    try:
        notices = mongo.db.notices.find(
            {"role": {"$in": [role, "admin"]}}
        ).sort("createdAt", -1)

        notice_list = []

        for notice in notices:
            notice_list.append({
                "_id": str(notice["_id"]),
                "title": notice.get("title"),
                "message": notice.get("message"),
                "role": notice.get("role"),
                "createdBy": notice.get("createdBy"),
                # ✅ CONVERT datetime → string
                "createdAt": notice.get("createdAt").isoformat()
                if notice.get("createdAt") else None
            })

        return jsonify(notice_list), 200

    except Exception as e:
        return jsonify({"message": str(e)}), 500
