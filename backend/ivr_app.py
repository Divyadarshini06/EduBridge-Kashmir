from dotenv import load_dotenv
from flask import Flask, request, Response, current_app
from config import Config
from utils.openai_client import ask_openai
from utils.twilio_helpers import ai_ivr_response, forward_to_human

load_dotenv()

app = Flask(__name__)
app.config.from_object(Config)

@app.route('/ivr/entry', methods=['POST'])
def ivr_entry():
    """Entry point for IVR call (Twilio webhook)."""
    resp = ai_ivr_response("Welcome to EduBridge Kashmir. Ask your question or press 0 to talk to a human.")
    return Response(resp, mimetype='text/xml')

@app.route('/ivr/ai', methods=['POST'])
def ivr_ai():
    """Handle AI-powered IVR (speech or DTMF input)."""
    speech = request.values.get('SpeechResult', '').strip().lower()
    digits = request.values.get('Digits', '').strip()
    # Human fallback if user presses 0 or says 'talk to human'
    if digits == '0' or 'human' in speech or 'agent' in speech:
        resp = forward_to_human(current_app.config['HUMAN_AGENT_NUMBER'])
        return Response(resp, mimetype='text/xml')
    # AI response for other queries
    if speech:
        ai_answer = ask_openai(speech)
        resp = ai_ivr_response(ai_answer)
        return Response(resp, mimetype='text/xml')
    else:
        # If no input, prompt again
        resp = ai_ivr_response("Sorry, I didn't catch that. Please ask your question or press 0 to talk to a human.")
        return Response(resp, mimetype='text/xml')

if __name__ == '__main__':
    app.run(debug=True)
