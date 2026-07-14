from flask import Blueprint, request, jsonify
from utils.openai_client import ask_openai

ai_mentor_bp = Blueprint('ai_mentor', __name__)

@ai_mentor_bp.route('/chat', methods=['POST'])
def chat():
    data = request.json
    message = data.get('message', '')
    response = ask_openai(message)
    return jsonify({'response': response})
