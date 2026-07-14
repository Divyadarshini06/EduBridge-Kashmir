import openai
from flask import current_app

def ask_openai(message):
    api_key = current_app.config.get('OPENAI_API_KEY')
    if not api_key:
        raise RuntimeError('OPENAI_API_KEY is not configured. Set it in the environment or in backend/config.py.')
    openai.api_key = api_key
    response = openai.ChatCompletion.create(
        model="gpt-3.5-turbo",
        messages=[
            {"role": "system", "content": "You are a career mentor for Kashmir students."},
            {"role": "user", "content": message}
        ],
        max_tokens=200
    )
    return response.choices[0].message.content.strip()
