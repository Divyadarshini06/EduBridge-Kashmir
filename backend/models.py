from flask_sqlalchemy import SQLAlchemy
from datetime import datetime

db = SQLAlchemy()

class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(80), unique=True, nullable=False)
    email = db.Column(db.String(120), unique=True, nullable=False)
    password_hash = db.Column(db.String(128), nullable=False)
    role = db.Column(db.String(20), default='student')
    language_preference = db.Column(db.String(10), default='english')
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

class College(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(200), nullable=False)
    location = db.Column(db.String(100), nullable=False)
    type = db.Column(db.String(50), nullable=False)
    courses = db.Column(db.Text)
    cutoff_marks = db.Column(db.Text)
    facilities = db.Column(db.Text)
    contact_info = db.Column(db.Text)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

class Scholarship(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(200), nullable=False)
    provider = db.Column(db.String(100), nullable=False)
    amount = db.Column(db.String(50))
    eligibility = db.Column(db.Text)
    deadline = db.Column(db.DateTime)
    application_link = db.Column(db.String(500))
    target_group = db.Column(db.String(100))
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

class AlumniStory(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    college = db.Column(db.String(200))
    course = db.Column(db.String(100))
    current_position = db.Column(db.String(200))
    story = db.Column(db.Text)
    image_url = db.Column(db.String(500))
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

# For future: MentorSession, ARVRContent, etc.
