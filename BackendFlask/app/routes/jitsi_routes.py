
import os
from datetime import datetime, timedelta, timezone

import jwt
from flask import Blueprint, jsonify, request

jitsi_bp = Blueprint("jitsi_bp", __name__)

JITSI_APP_ID = os.getenv(
    "JITSI_APP_ID",
    "vpaas-magic-cookie-51395379113a4f0d9d04d4e0b4c13dcb",
)

JITSI_KEY_ID = os.getenv("JITSI_KEY_ID", "")


JITSI_PRIVATE_KEY = os.getenv("JITSI_PRIVATE_KEY", "").replace("\\n", "\n")


@jitsi_bp.route("/jitsi/token/<meeting_id>", methods=["GET"])
def get_jitsi_token(meeting_id):
    if not JITSI_KEY_ID or not JITSI_PRIVATE_KEY:
        return jsonify({
            "message": "Jitsi JWT config missing",
            "hint": "Set JITSI_KEY_ID and JITSI_PRIVATE_KEY in BackendFlask/.env"
        }), 500

    role = (request.args.get("role") or "student").strip().lower()
    user_name = (request.args.get("name") or role.title()).strip()

    is_moderator = role in ["teacher", "admin", "moderator"]

    now = datetime.now(timezone.utc)

    payload = {
        "aud": "jitsi",
        "iss": "chat",
        "sub": JITSI_APP_ID,
        "room": "*",
        "nbf": int(now.timestamp()) - 10,
        "exp": int((now + timedelta(hours=2)).timestamp()),
        "context": {
            "user": {
                "id": f"{role}-{meeting_id}",
                "name": user_name,
                "moderator": is_moderator,
            },
            "features": {
                "recording": False,
                "livestreaming": False,
                "transcription": False,
                "outbound-call": False,
                "sip-outbound-call": False,
            },
            "room": {
                "regex": False
            }
        },
    }

    headers = {
        "kid": JITSI_KEY_ID,
        "typ": "JWT",
        "alg": "RS256",
    }

    try:
        token = jwt.encode(
            payload,
            JITSI_PRIVATE_KEY,
            algorithm="RS256",
            headers=headers,
        )
        return jsonify({"token": token}), 200
    except Exception as e:
        return jsonify({
            "message": "Failed to generate Jitsi token",
            "error": str(e),
        }), 500