from twilio.twiml.voice_response import VoiceResponse, Gather

def ai_ivr_response(message, say_voice='Polly.Aditi'):
    """Generate a TwiML response with TTS for AI answer."""
    resp = VoiceResponse()
    resp.say(message, voice=say_voice, language='en-IN')
    gather = Gather(input='speech dtmf', timeout=5, num_digits=1, action='/ivr/ai', method='POST')
    gather.say("You can ask another question or press 0 to talk to a human.")
    resp.append(gather)
    return str(resp)

def forward_to_human(human_number):
    """Generate a TwiML response to forward the call to a human agent."""
    resp = VoiceResponse()
    resp.say("Please wait while we connect you to a human counselor.", voice='Polly.Aditi', language='en-IN')
    resp.dial(human_number)
    return str(resp)
