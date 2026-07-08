
from flask import Blueprint, request, jsonify, current_app
from werkzeug.utils import secure_filename
from app import mongo
import os
from datetime import datetime

material_bp = Blueprint("material_teacher", __name__)

# ================= UPLOAD MATERIAL =================
@material_bp.route("/upload", methods=["POST"])
def upload_material():
    try:
        subject = request.form.get("subject")
        topic = request.form.get("topic")
        batch = request.form.get("batch", "ALL").upper()
        teacher_name = request.form.get("teacherName", "Teacher")

        file = request.files["file"]

        filename = secure_filename(file.filename)

        file.save(
            os.path.join(
                current_app.config["UPLOAD_FOLDER"],
                filename
            )
        )

        material = {
            "subject": subject,
            "topic": topic,
            "batch": batch,
            "teacherName": teacher_name,
            "filename": filename,
            "fileUrl": f"/uploads/{filename}",
            "createdAt": datetime.utcnow()
        }

        mongo.db.materials.insert_one(material)

        return jsonify({
            "success": True,
            "message": "Material Uploaded"
        }), 201

    except Exception as e:
        return jsonify({
            "success": False,
            "message": str(e)
        }), 500


# ================= GET ALL =================
@material_bp.route("/all", methods=["GET"])
def get_all_materials():

    materials = list(
        mongo.db.materials.find().sort(
            "createdAt", -1
        )
    )

    result = []

    for m in materials:

        result.append({
            "_id": str(m["_id"]),
            "subject": m.get("subject"),
            "topic": m.get("topic"),
            "batch": m.get("batch"),
            "teacherName": m.get("teacherName"),
            "filename": m.get("filename"),
            "fileUrl": m.get("fileUrl")
        })

    return jsonify(result), 200


# ================= STUDENT =================
@material_bp.route("/student/<batch>", methods=["GET"])
def student_material(batch):

    batch = batch.upper()

    materials = list(
        mongo.db.materials.find({
            "$or": [
                {"batch": batch},
                {"batch": "ALL"}
            ]
        }).sort("createdAt", -1)
    )

    result = []

    for m in materials:

        result.append({
            "_id": str(m["_id"]),
            "subject": m.get("subject"),
            "topic": m.get("topic"),
            "batch": m.get("batch"),
            "teacherName": m.get("teacherName"),
            "fileUrl": m.get("fileUrl")
        })

    return jsonify(result), 200

