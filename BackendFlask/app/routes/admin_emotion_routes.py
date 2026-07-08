from flask import Blueprint, jsonify
from flask_jwt_extended import jwt_required
from app.extensions import mongo

admin_emotion_bp = Blueprint("admin_emotion_bp", __name__)


@admin_emotion_bp.route("/emotion-analytics/<meeting_id>", methods=["GET"])
@jwt_required()
def get_emotion_analytics(meeting_id):
    try:
        meeting_id = (meeting_id or "").strip()

        if not meeting_id:
            return jsonify({
                "success": False,
                "message": "meeting_id is required",
                "records": [],
                "summary": {
                    "totalCaptures": 0,
                    "happy": 0,
                    "neutral": 0,
                    "other": 0,
                }
            }), 400

        records_cursor = mongo.db.emotions.find(
            {"meetingId": meeting_id}
        ).sort("timestamp", -1)

        records = []
        happy = 0
        neutral = 0
        other = 0
        total = 0

        for row in records_cursor:
            total += 1
            emotion = (row.get("emotion") or "").strip().lower()

            if emotion == "happy":
                happy += 1
            elif emotion == "neutral":
                neutral += 1
            else:
                other += 1

            records.append({
                "_id": str(row.get("_id")),
                "studentId": row.get("studentId"),
                "meetingId": row.get("meetingId"),
                "emotion": row.get("emotion"),
                "confidence": float(row.get("confidence", 0) or 0),
                "timestamp": row.get("timestamp").isoformat()
                if row.get("timestamp")
                else None,
            })

        return jsonify({
            "success": True,
            "meetingId": meeting_id,
            "records": records,
            "summary": {
                "totalCaptures": total,
                "happy": happy,
                "neutral": neutral,
                "other": other,
            }
        }), 200

    except Exception as e:
        return jsonify({
            "success": False,
            "message": "Failed to fetch emotion analytics",
            "error": str(e),
            "records": [],
            "summary": {
                "totalCaptures": 0,
                "happy": 0,
                "neutral": 0,
                "other": 0,
            }
        }), 500