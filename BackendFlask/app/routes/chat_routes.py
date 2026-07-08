
from flask import Blueprint, request, jsonify
from app import mongo
from datetime import datetime
from bson.objectid import ObjectId

chat_bp = Blueprint("chat_bp", __name__)


# ================= SEND MESSAGE =================

@chat_bp.route("/send", methods=["POST"])
def send_message():
    print(request.get_json())
    try:
        data = request.get_json() or {}

        # React Teacher + React Student compatibility
        sender = (
            data.get("sender")
            or data.get("sender_id")
            or "Unknown"
        )

        sender_role = (
            data.get("senderRole")
            or data.get("sender_role")
            or "student"
        )

        batch = (
            data.get("batch")
            or "ALL"
        ).strip().upper()

        message = data.get("message", "").strip()

        if message == "":
            return jsonify({
                "success": False,
                "message": "Message cannot be empty"
            }), 400

        chat = {
            "sender": sender,
            "senderRole": sender_role,
            "batch": batch,
            "message": message,
            "createdAt": datetime.utcnow(),
            "edited": False
        }

        result = mongo.db.messages.insert_one(chat)

        return jsonify({
            "success": True,
            "message": "Message sent successfully",
            "id": str(result.inserted_id)
        }), 201

    except Exception as e:
        return jsonify({
            "success": False,
            "message": str(e)
        }), 500
    
    # ================= GET BATCH CHAT =================
    
@chat_bp.route("/<batch>", methods=["GET"])
def get_batch_messages(batch):
    print("Batch:", batch)
    try:
        batch = batch.strip().upper()

        messages = mongo.db.messages.find({
            "$or": [
                {"batch": batch},
                {"batch": "ALL"}
            ]
        }).sort("createdAt", 1)

        result = []

        for msg in messages:
            result.append({
                "_id": str(msg["_id"]),
                "sender": msg.get("sender"),
                "senderRole": msg.get("senderRole"),
                "batch": msg.get("batch"),
                "message": msg.get("message"),
                "edited": msg.get("edited", False),
                "createdAt": msg.get("createdAt").isoformat()
                if msg.get("createdAt")
                else None
            })

        return jsonify(result), 200

    except Exception as e:
        return jsonify({
            "success": False,
            "message": str(e)
        }), 500


# ================= GET ALL CHAT =================
@chat_bp.route("/all", methods=["GET"])
def get_all_messages():
    try:
        messages = mongo.db.messages.find().sort("createdAt", 1)

        result = []

        for msg in messages:
            result.append({
                "_id": str(msg["_id"]),
                "sender": msg.get("sender"),
                "senderRole": msg.get("senderRole"),
                "batch": msg.get("batch"),
                "message": msg.get("message"),
                "edited": msg.get("edited", False),
                "createdAt": msg.get("createdAt").isoformat()
                if msg.get("createdAt")
                else None
            })

        return jsonify(result), 200

    except Exception as e:
        return jsonify({
            "success": False,
            "message": str(e)
        }), 500
    

    # ================= EDIT MESSAGE =================
@chat_bp.route("/edit/<message_id>", methods=["PUT"])
def edit_message(message_id):
    try:
        data = request.get_json() or {}

        new_message = data.get("message", "").strip()

        if not new_message:
            return jsonify({
                "success": False,
                "message": "Message is required"
            }), 400

        result = mongo.db.messages.update_one(
            {"_id": ObjectId(message_id)},
            {
                "$set": {
                    "message": new_message,
                    "edited": True
                }
            }
        )

        if result.matched_count == 0:
            return jsonify({
                "success": False,
                "message": "Message not found"
            }), 404

        return jsonify({
            "success": True,
            "message": "Message updated successfully"
        }), 200

    except Exception as e:
        return jsonify({
            "success": False,
            "message": str(e)
        }), 500


# ================= DELETE MESSAGE =================
@chat_bp.route("/delete/<message_id>", methods=["DELETE"])
def delete_message(message_id):
    try:
        result = mongo.db.messages.delete_one(
            {"_id": ObjectId(message_id)}
        )

        if result.deleted_count == 0:
            return jsonify({
                "success": False,
                "message": "Message not found"
            }), 404

        return jsonify({
            "success": True,
            "message": "Message deleted successfully"
        }), 200

    except Exception as e:
        return jsonify({
            "success": False,
            "message": str(e)
        }), 500


# ================= UPDATE STATUS =================
@chat_bp.route("/status/<message_id>", methods=["PUT"])
def update_status(message_id):
    try:
        data = request.get_json() or {}

        status = data.get("status", "seen")

        result = mongo.db.messages.update_one(
            {"_id": ObjectId(message_id)},
            {
                "$set": {
                    "status": status
                }
            }
        )

        if result.matched_count == 0:
            return jsonify({
                "success": False,
                "message": "Message not found"
            }), 404

        return jsonify({
            "success": True,
            "message": "Status updated successfully"
        }), 200

    except Exception as e:
        return jsonify({
            "success": False,
            "message": str(e)
        }), 500