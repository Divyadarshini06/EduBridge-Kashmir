from dotenv import load_dotenv # type: ignore
from flask import Flask
from flask_cors import CORS
from flask_jwt_extended import JWTManager
from models import db
from config import Config

load_dotenv()

# Blueprint imports
from routes.auth import auth_bp
from routes.users import users_bp
from routes.ai_mentor import ai_mentor_bp
from routes.sms_whatsapp import sms_whatsapp_bp
from routes.arvr import arvr_bp


def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)

    # Initialize extensions
    db.init_app(app)
    JWTManager(app)

    # Enable CORS (restrict to React frontend origin if needed)
    CORS(app, resources={r"/api/*": {"origins": "http://localhost:3000"}})

    # Register blueprints with URL prefixes
    app.register_blueprint(auth_bp, url_prefix='/api/auth')
    app.register_blueprint(users_bp, url_prefix='/api/users')
    app.register_blueprint(ai_mentor_bp, url_prefix='/api/ai-mentor')
    app.register_blueprint(sms_whatsapp_bp, url_prefix='/api/accessibility')
    app.register_blueprint(arvr_bp, url_prefix='/api/arvr')

    # Health check route
    @app.route("/")
    def health_check():
        return {"status": "Backend is running 🚀"}

    return app


if __name__ == "__main__":
    app = create_app()
    # Run on all interfaces so frontend can reach it
    app.run(host="0.0.0.0", port=5000, debug=True)
