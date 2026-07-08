
import os
from dotenv import load_dotenv
from flask import Flask, send_from_directory
from flask_cors import CORS
from app.extensions import mongo, jwt, socketio

load_dotenv()

def create_app():
    app = Flask(__name__)

    CORS(
        app,
        resources={r"/*": {"origins": "*"}},
        supports_credentials=True
    )

    base_dir = os.path.abspath(os.path.dirname(os.path.dirname(__file__)))
    upload_folder = os.path.join(base_dir, "uploads")
    app.config["UPLOAD_FOLDER"] = upload_folder

    # LOCAL MONGODB
    app.config["MONGO_URI"] = "mongodb://localhost:27017/emotion_classroom"

    app.config["JWT_SECRET_KEY"] = "emotion-classroom-secret-key-32bytes-min"
    app.config["JWT_ACCESS_TOKEN_EXPIRES"] = False

    os.makedirs(app.config["UPLOAD_FOLDER"], exist_ok=True)

    mongo.init_app(app)
    jwt.init_app(app)

    socketio.init_app(
        app,
        cors_allowed_origins="*",
        async_mode="threading"
    )

    # ================= ROUTES =================

    from app.routes.auth_routes import auth_bp
    app.register_blueprint(auth_bp, url_prefix="/api/auth")

    from app.routes.admin_routes import admin_bp
    app.register_blueprint(admin_bp, url_prefix="/api/admin")

    from app.routes.notice_routes import notice_bp
    app.register_blueprint(notice_bp, url_prefix="/api/notices")

    from app.routes.profile_routes import profile_bp
    app.register_blueprint(profile_bp, url_prefix="/api/profile")

    from app.routes.student_routes import student_bp
    app.register_blueprint(student_bp, url_prefix="/api/student")

    from app.routes.teacher_routes import teacher_bp
    app.register_blueprint(teacher_bp, url_prefix="/api/teacher")

    from app.routes.teacher_meeting_routes import teacher_meeting_bp
    app.register_blueprint(teacher_meeting_bp, url_prefix="/api/teacher")

    from app.routes.admin_meeting_routes import admin_meeting_bp
    app.register_blueprint(admin_meeting_bp, url_prefix="/api/admin")

    from app.routes.admin_emotion_routes import admin_emotion_bp
    app.register_blueprint(admin_emotion_bp, url_prefix="/api/admin")

    from app.routes.chat_routes import chat_bp
    app.register_blueprint(chat_bp, url_prefix="/api/class-chat")

    from app.routes.material_routes import material_bp
    app.register_blueprint(material_bp, url_prefix="/api/materials")

    from app.routes.emotion_routes import emotion_bp
    app.register_blueprint(emotion_bp, url_prefix="/api/emotion")

    from app.routes.jitsi_routes import jitsi_bp
    app.register_blueprint(jitsi_bp, url_prefix="/api")

    from app.routes.AnalyticsLive import analytics_bottom_bp
    app.register_blueprint(analytics_bottom_bp, url_prefix="/api/analytics")

    from app.routes.AnalyticsHistory import analytics_history_bp
    app.register_blueprint(analytics_history_bp,url_prefix="/api/analytics-history")

    from app.routes.attendance_routes import attendance_bp
    app.register_blueprint(attendance_bp, url_prefix="/api/attendance")

    from app.routes.student_analytics_routes import student_analytics_bp
    app.register_blueprint(student_analytics_bp,url_prefix="/api/student")

    # ================= SOCKET EVENTS =================

    from app.socket_events import register_socket_events
    register_socket_events(socketio)

    # ================= STATIC FILES =================

    @app.route("/uploads/<filename>")
    def uploaded_file(filename):
        return send_from_directory(app.config["UPLOAD_FOLDER"], filename)

    @app.route("/")
    def home():
        return {"message": "Flask backend is running"}, 200


    print("\n=========== ROUTES ===========")

    for rule in app.url_map.iter_rules():
        print(rule)

    print("==============================\n")

    return app