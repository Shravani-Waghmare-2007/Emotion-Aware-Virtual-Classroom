from flask import Blueprint, jsonify
from app import mongo
from collections import defaultdict

analytics_bottom_bp = Blueprint("analytics_bottom_bp", __name__)

print("✅ Analytics_Bottom loaded")

# ==============================
# ✅ CLASS ANALYTICS (FINAL 🔥)
# ==============================
@analytics_bottom_bp.route("/class", methods=["GET"])
def get_class_analytics():
    records = list(mongo.db.emotions.find())

    print("🔥 CLASS RECORDS:", records)  # DEBUG

    emotion_count = defaultdict(int)

    for r in records:
        emotion = r.get("emotion", "neutral")
        emotion_count[emotion] += 1

    return jsonify(dict(emotion_count))


# ==============================
# ✅ PER STUDENT ANALYTICS (FINAL 🔥)
# ==============================
@analytics_bottom_bp.route("/student", methods=["GET"])
def per_student_analytics():
    records = list(mongo.db.emotions.find())

    print("🔥 STUDENT RECORDS:", records)  # DEBUG

    student_data = defaultdict(lambda: defaultdict(int))
    scores = defaultdict(int)

    for r in records:
        sid = r.get("studentId")
        emotion = r.get("emotion")

        if not sid:
            continue  # skip invalid data

        student_data[sid][emotion] += 1

        # 🎯 scoring logic
        if emotion == "happy":
            scores[sid] += 2
        elif emotion == "neutral":
            scores[sid] += 1
        elif emotion == "sad":
            scores[sid] -= 1
        elif emotion == "fear":
            scores[sid] -= 2

    leaderboard = sorted(
        [{"studentId": k, "score": v} for k, v in scores.items()],
        key=lambda x: x["score"],
        reverse=True
    )

    # convert defaultdict → normal dict
    student_data = {k: dict(v) for k, v in student_data.items()}

    return jsonify({
        "students": student_data,
        "leaderboard": leaderboard
    })