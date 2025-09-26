from flask import Flask, render_template, request, jsonify, redirect, url_for, flash
from flask_sqlalchemy import SQLAlchemy
from flask_login import LoginManager, UserMixin, login_user, logout_user, login_required, current_user
from flask_cors import CORS
from flask_wtf import FlaskForm, CSRFProtect
from flask_wtf.csrf import validate_csrf
from wtforms import StringField, PasswordField, SelectField
from wtforms.validators import DataRequired, Email
from werkzeug.security import generate_password_hash, check_password_hash
from dotenv import load_dotenv
import os
from openai import OpenAI
from datetime import datetime
import requests

# Load environment variables
load_dotenv()

app = Flask(__name__)
app.config['SECRET_KEY'] = os.getenv('SESSION_SECRET', 'dev-secret-key-change-in-production')
# Database configuration with SQLite fallback
database_url = os.getenv('DATABASE_URL')
if database_url:
    app.config['SQLALCHEMY_DATABASE_URI'] = database_url
else:
    app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///edubridge.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

# Initialize extensions
db = SQLAlchemy(app)
login_manager = LoginManager()
login_manager.init_app(app)
login_manager.login_view = 'login'
csrf = CSRFProtect(app)
CORS(app)

# Set up OpenAI client
client = OpenAI(api_key=os.getenv('OPENAI_API_KEY')) if os.getenv('OPENAI_API_KEY') else None

# Forms with CSRF protection
class LoginForm(FlaskForm):
    username = StringField('Username', validators=[DataRequired()])
    password = PasswordField('Password', validators=[DataRequired()])

class RegisterForm(FlaskForm):
    username = StringField('Username', validators=[DataRequired()])
    email = StringField('Email', validators=[DataRequired(), Email()])
    password = PasswordField('Password', validators=[DataRequired()])
    user_type = SelectField('User Type', choices=[('student', 'Student'), ('parent', 'Parent'), ('mentor', 'Mentor')])
    language = SelectField('Language', choices=[('english', 'English'), ('hindi', 'Hindi'), ('urdu', 'Urdu'), ('kashmiri', 'Kashmiri')])

# User model
class User(UserMixin, db.Model):
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(80), unique=True, nullable=False)
    email = db.Column(db.String(120), unique=True, nullable=False)
    password_hash = db.Column(db.String(128))
    user_type = db.Column(db.String(20), nullable=False)  # student, parent, mentor
    language_preference = db.Column(db.String(10), default='english')
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    def set_password(self, password):
        self.password_hash = generate_password_hash(password)
        
    def check_password(self, password):
        return check_password_hash(self.password_hash, password)

# College model
class College(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(200), nullable=False)
    location = db.Column(db.String(100), nullable=False)
    type = db.Column(db.String(50), nullable=False)  # government, private
    courses = db.Column(db.Text)  # JSON string of available courses
    cutoff_marks = db.Column(db.Text)  # JSON string of cutoff data
    facilities = db.Column(db.Text)
    contact_info = db.Column(db.Text)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

# Scholarship model
class Scholarship(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(200), nullable=False)
    provider = db.Column(db.String(100), nullable=False)
    amount = db.Column(db.String(50))
    eligibility = db.Column(db.Text)
    deadline = db.Column(db.DateTime)
    application_link = db.Column(db.String(500))
    target_group = db.Column(db.String(100))  # women, minorities, general
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

# Alumni Story model
class AlumniStory(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    college = db.Column(db.String(200))
    course = db.Column(db.String(100))
    current_position = db.Column(db.String(200))
    story = db.Column(db.Text)
    image_url = db.Column(db.String(500))
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

@login_manager.user_loader
def load_user(user_id):
    return User.query.get(int(user_id))

# Routes
@app.route('/')
def index():
    return render_template('index.html')

@app.route('/register', methods=['GET', 'POST'])
def register():
    form = RegisterForm()
    if request.method == 'POST':
        try:
            validate_csrf(request.headers.get('X-CSRFToken'))
            data = request.get_json()
            username = data.get('username')
            email = data.get('email')
            password = data.get('password')
            user_type = data.get('user_type', 'student')
            language = data.get('language', 'english')
            
            if User.query.filter_by(username=username).first():
                return jsonify({'error': 'Username already exists'}), 400
            
            if User.query.filter_by(email=email).first():
                return jsonify({'error': 'Email already registered'}), 400
            
            user = User(
                username=username,
                email=email,
                user_type=user_type,
                language_preference=language
            )
            user.set_password(password)
            
            db.session.add(user)
            db.session.commit()
            
            login_user(user)
            return jsonify({'message': 'Registration successful', 'user_id': user.id})
        except Exception as e:
            return jsonify({'error': 'Invalid request'}), 400
    
    return render_template('register.html', form=form)

@app.route('/login', methods=['GET', 'POST'])
def login():
    form = LoginForm()
    if request.method == 'POST':
        try:
            validate_csrf(request.headers.get('X-CSRFToken'))
            data = request.get_json()
            username = data.get('username')
            password = data.get('password')
            
            user = User.query.filter_by(username=username).first()
            
            if user and user.check_password(password):
                login_user(user)
                return jsonify({'message': 'Login successful', 'user_id': user.id})
            else:
                return jsonify({'error': 'Invalid username or password'}), 401
        except Exception as e:
            return jsonify({'error': 'Invalid request'}), 400
    
    return render_template('login.html', form=form)

@app.route('/logout')
@login_required
def logout():
    logout_user()
    return jsonify({'message': 'Logged out successfully'})

@app.route('/career-assessment')
def career_assessment():
    return render_template('career_assessment.html')

@app.route('/api/chat', methods=['POST'])
def chat():
    data = request.get_json()
    message = data.get('message', '')
    language = data.get('language', 'english')
    
    # Language prompts for different languages
    language_prompts = {
        'english': "You are a career guidance counselor for students in Kashmir. Provide helpful career advice.",
        'hindi': "आप कश्मीर के छात्रों के लिए एक कैरियर गाइडेंस काउंसलर हैं। सहायक कैरियर सलाह प्रदान करें।",
        'urdu': "آپ کشمیر کے طلباء کے لیے کیریئر گائیڈنس کاؤنسلر ہیں۔ مددگار کیریئر مشورے فراہم کریں۔",
        'kashmiri': "तुम छ कश्मीरस् विद्यार्थियन खातिर एकि कैरियर गाइडेंस काउंसलर। मददगार कैरियर सलाह दिय।"
    }
    
    try:
        # Check if OpenAI API key is available
        if not os.getenv('OPENAI_API_KEY'):
            # Fallback response when OpenAI is not configured
            fallback_responses = {
                'english': "Hello! I'm here to help with your career guidance. Please ask me about colleges, courses, or career paths in Kashmir.",
                'hindi': "नमस्ते! मैं आपके कैरियर मार्गदर्शन में मदद के लिए यहाँ हूँ। कृपया कश्मीर के कॉलेज, कोर्स या कैरियर पथ के बारे में पूछें।",
                'urdu': "السلام علیکم! میں آپ کی کیریئر گائیڈنس میں مدد کے لیے حاضر ہوں۔ کشمیر کے کالجوں، کورسوں یا کیریئر کے راستوں کے بارے میں پوچھیے۔",
                'kashmiri': "आदाब! अज़ चुस तुहुंद कैरियर गाइडेंसस् मदद खातिर यतै। कश्मीरुक कॉलेज، कोर्स या कैरियर पथन मुताल्लिक़ पुछिय।"
            }
            return jsonify({'response': fallback_responses.get(language, fallback_responses['english'])})
        
        # Use OpenAI for intelligent responses
        response = client.chat.completions.create(
            model="gpt-3.5-turbo",
            messages=[
                {"role": "system", "content": language_prompts.get(language, language_prompts['english'])},
                {"role": "user", "content": message}
            ],
            max_tokens=300,
            temperature=0.7
        )
        
        ai_response = response.choices[0].message.content.strip()
        return jsonify({'response': ai_response})
        
    except Exception as e:
        # Fallback response for any errors
        error_responses = {
            'english': "I'm here to help with career guidance. What would you like to know about education and careers in Kashmir?",
            'hindi': "मैं कैरियर गाइडेंस में मदद के लिए यहाँ हूँ। कश्मीर में शिक्षा और करियर के बारे में आप क्या जानना चाहते हैं?",
            'urdu': "میں کیریئر گائیڈنس میں مدد کے لیے یہاں موجود ہوں۔ کشمیر میں تعلیم اور کیریئر کے بارے میں آپ کیا جاننا چاہتے ہیں؟",
            'kashmiri': "अज़ चुस कैरियर गाइडेंसस् मदद खातिर यतै। कश्मीरस् तालीम त कैरियरन मुताल्लिक़ क्या ज़ानुन चिव?"
        }
        return jsonify({'response': error_responses.get(language, error_responses['english'])})

@app.route('/api/colleges')
def get_colleges():
    colleges = College.query.all()
    college_list = []
    for college in colleges:
        college_list.append({
            'id': college.id,
            'name': college.name,
            'location': college.location,
            'type': college.type,
            'courses': college.courses,
            'cutoff_marks': college.cutoff_marks,
            'facilities': college.facilities,
            'contact_info': college.contact_info
        })
    return jsonify({'colleges': college_list})

@app.route('/api/scholarships')
def get_scholarships():
    scholarships = Scholarship.query.all()
    scholarship_list = []
    for scholarship in scholarships:
        scholarship_list.append({
            'id': scholarship.id,
            'name': scholarship.name,
            'provider': scholarship.provider,
            'amount': scholarship.amount,
            'eligibility': scholarship.eligibility,
            'deadline': scholarship.deadline.isoformat() if scholarship.deadline else None,
            'application_link': scholarship.application_link,
            'target_group': scholarship.target_group
        })
    return jsonify({'scholarships': scholarship_list})

@app.route('/api/alumni-stories')
def get_alumni_stories():
    stories = AlumniStory.query.all()
    story_list = []
    for story in stories:
        story_list.append({
            'id': story.id,
            'name': story.name,
            'college': story.college,
            'course': story.course,
            'current_position': story.current_position,
            'story': story.story,
            'image_url': story.image_url
        })
    return jsonify({'stories': story_list})

@app.route('/api/career-assessment', methods=['POST'])
def career_assessment_api():
    data = request.get_json()
    answers = data.get('answers', [])
    language = data.get('language', 'english')
    
    # Simple career assessment logic
    science_score = 0
    commerce_score = 0
    arts_score = 0
    
    # Basic scoring based on interests (this would be more sophisticated in production)
    for answer in answers:
        if 'math' in answer.lower() or 'science' in answer.lower() or 'technology' in answer.lower():
            science_score += 1
        elif 'business' in answer.lower() or 'money' in answer.lower() or 'management' in answer.lower():
            commerce_score += 1
        else:
            arts_score += 1
    
    # Determine recommendation
    if science_score >= commerce_score and science_score >= arts_score:
        stream = 'Science'
    elif commerce_score >= arts_score:
        stream = 'Commerce'
    else:
        stream = 'Arts'
    
    recommendations = {
        'english': {
            'Science': 'Based on your interests, Science stream would be ideal. Consider engineering, medical, or research careers.',
            'Commerce': 'Commerce stream suits your interests. Explore business, banking, accounting, or entrepreneurship.',
            'Arts': 'Arts stream aligns with your interests. Consider teaching, social work, journalism, or civil services.'
        },
        'hindi': {
            'Science': 'आपकी रुचियों के आधार पर, विज्ञान स्ट्रीम आदर्श होगी। इंजीनियरिंग, मेडिकल या रिसर्च करियर पर विचार करें।',
            'Commerce': 'कॉमर्स स्ट्रीम आपकी रुचियों के अनुकूल है। व्यापार, बैंकिंग, लेखा या उद्यमिता का अन्वेषण करें।',
            'Arts': 'आर्ट्स स्ट्रीम आपकी रुचियों के साथ मेल खाती है। शिक्षण, सामाजिक कार्य, पत्रकारिता या सिविल सेवा पर विचार करें।'
        }
    }
    
    recommendation_text = recommendations.get(language, recommendations['english']).get(stream, '')
    
    return jsonify({
        'recommended_stream': stream,
        'recommendation': recommendation_text,
        'scores': {
            'science': science_score,
            'commerce': commerce_score,
            'arts': arts_score
        }
    })

@app.route('/api/roi-calculator', methods=['POST'])
def roi_calculator():
    data = request.get_json()
    course = data.get('course', '')
    investment = float(data.get('investment', 0))
    
    # Sample ROI data (would be from a comprehensive database in production)
    roi_data = {
        'engineering': {
            'average_salary': 600000,
            'job_prospects': 'High',
            'roi_years': 2
        },
        'medical': {
            'average_salary': 800000,
            'job_prospects': 'Very High',
            'roi_years': 5
        },
        'commerce': {
            'average_salary': 400000,
            'job_prospects': 'Good',
            'roi_years': 3
        },
        'arts': {
            'average_salary': 300000,
            'job_prospects': 'Moderate',
            'roi_years': 4
        }
    }
    
    course_data = roi_data.get(course.lower(), roi_data['arts'])
    annual_return = course_data['average_salary'] - investment
    roi_percentage = (annual_return / investment * 100) if investment > 0 else 0
    
    return jsonify({
        'course': course,
        'investment': investment,
        'expected_salary': course_data['average_salary'],
        'annual_return': annual_return,
        'roi_percentage': round(roi_percentage, 2),
        'roi_years': course_data['roi_years'],
        'job_prospects': course_data['job_prospects']
    })

# Initialize database
def create_tables():
    with app.app_context():
        db.create_all()
    
        # Add some sample data if tables are empty
        if College.query.count() == 0:
            sample_colleges = [
                College(
                    name="Government Degree College Srinagar",
                    location="Srinagar",
                    type="government",
                    courses='["B.A.", "B.Sc.", "B.Com.", "M.A.", "M.Sc.", "M.Com."]',
                    cutoff_marks='{"B.A.": "45%", "B.Sc.": "50%", "B.Com.": "48%"}',
                    facilities="Library, Computer Lab, Sports Ground",
                    contact_info='{"phone": "0194-2345678", "email": "info@gdcsrinagar.edu"}'
                ),
                College(
                    name="Government Degree College Baramulla",
                    location="Baramulla",
                    type="government",
                    courses='["B.A.", "B.Sc.", "B.Com.", "BBA"]',
                    cutoff_marks='{"B.A.": "42%", "B.Sc.": "48%", "B.Com.": "45%"}',
                    facilities="Library, Science Labs, Hostel",
                    contact_info='{"phone": "0194-2567890", "email": "info@gdcbaramulla.edu"}'
                )
            ]
            
            for college in sample_colleges:
                db.session.add(college)
            
            sample_scholarships = [
                Scholarship(
                    name="Merit Scholarship for Kashmir Students",
                    provider="J&K Government",
                    amount="Rs. 25,000 per year",
                    eligibility="Students with 80%+ marks in Class 12",
                    application_link="https://jkscholarship.gov.in",
                    target_group="general"
                ),
                Scholarship(
                    name="Women Empowerment Scholarship",
                    provider="Ministry of Women & Child Development",
                    amount="Rs. 30,000 per year",
                    eligibility="Female students from rural areas",
                    application_link="https://wcd.gov.in/scholarships",
                    target_group="women"
                )
            ]
            
            for scholarship in sample_scholarships:
                db.session.add(scholarship)
            
            sample_stories = [
                AlumniStory(
                    name="Fatima Khan",
                    college="Government Degree College Srinagar",
                    course="B.Com.",
                    current_position="Bank Manager, J&K Bank",
                    story="After completing B.Com from Government Degree College, I cleared banking exams and now manage a branch. Government college education gave me a strong foundation."
                ),
                AlumniStory(
                    name="Mohammad Ali",
                    college="Government Degree College Baramulla",
                    course="B.Sc. (Computer Science)",
                    current_position="Software Engineer, Tech Company",
                    story="My journey from a small town to a tech career started at Government Degree College. The quality education and supportive faculty made it possible."
                )
            ]
            
            for story in sample_stories:
                db.session.add(story)
            
            db.session.commit()

if __name__ == '__main__':
    create_tables()
    app.run(debug=True, host='0.0.0.0', port=5000)