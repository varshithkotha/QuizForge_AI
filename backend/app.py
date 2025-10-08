import os
import json
import google.generativeai as genai
from flask import Flask, request, jsonify
from flask_cors import CORS
from werkzeug.security import generate_password_hash, check_password_hash
from dotenv import load_dotenv

# Load environment variables from .env file
load_dotenv()

app = Flask(__name__)
# IMPORTANT: Update the origin to your React app's URL in production
# CORS(app, resources={r"/api/*": {"origins": "http://localhost:3000"}})
# This will allow all origins during development, making it easy to test.
CORS(app)
# --- AI Configuration ---
# Your Google API Key must be set as an environment variable
# Create a .env file in the backend folder and add: GOOGLE_API_KEY="your_api_key_here"
try:
    genai.configure(api_key=os.environ["GOOGLE_API_KEY"])
    # Use the stable model name 'gemini-1.0-pro'
    # Use the newer, more efficient Gemini 1.5 Flash model
    model = genai.GenerativeModel('gemini-1.5-flash-latest')
    print("Google Gemini AI model configured successfully.")
except Exception as e:
    print(f"Error configuring Google AI: {e}")
    model = None

# --- File-based Database Paths ---
USERS_FILE = 'users.json'
SCORES_FILE = 'scores.json'

# --- Helper Functions for Database ---
def read_data(file_path):
    if not os.path.exists(file_path):
        return {}
    with open(file_path, 'r') as f:
        return json.load(f)

def write_data(data, file_path):
    with open(file_path, 'w') as f:
        json.dump(data, f, indent=4)

# --- API Endpoints ---

@app.route('/api/register', methods=['POST'])
def register():
    data = request.get_json()
    username = data.get('username')
    password = data.get('password')

    if not username or not password:
        return jsonify({'error': 'Username and password are required'}), 400

    users = read_data(USERS_FILE)
    if username in users:
        return jsonify({'error': 'Username already exists'}), 409

    users[username] = {
        'password_hash': generate_password_hash(password)
    }
    write_data(users, USERS_FILE)
    return jsonify({'message': 'User registered successfully'}), 201

@app.route('/api/login', methods=['POST'])
def login():
    data = request.get_json()
    username = data.get('username')
    password = data.get('password')

    users = read_data(USERS_FILE)
    user = users.get(username)

    if not user or not check_password_hash(user['password_hash'], password):
        return jsonify({'error': 'Invalid username or password'}), 401

    return jsonify({'message': 'Login successful', 'username': username}), 200

@app.route('/api/generate-quiz', methods=['POST'])
def generate_quiz():
    if not model:
        return jsonify({'error': 'AI model is not configured. Check API key.'}), 500

    data = request.get_json()
    stream = data.get('stream')
    subject = data.get('subject')
    topic = data.get('topic')
    num_questions = data.get('numQuestions', 5)

    prompt = f"""
    Generate a quiz with {num_questions} multiple-choice questions on the topic '{topic}' within the subject '{subject}' from the '{stream}' stream.
    Each question must have 4 options and one correct answer.
    Provide the output in a strict JSON format as a single JSON object. Do not include any text before or after the JSON object.
    The JSON object should have a single key "questions" which is an array of objects.
    Each object in the array should have the following keys: "question", "options" (an array of 4 strings), and "correct_answer" (a string that exactly matches one of the options).

    Example format:
    {{
      "questions": [
        {{
          "question": "What is the capital of France?",
          "options": ["Berlin", "Madrid", "Paris", "Rome"],
          "correct_answer": "Paris"
        }}
      ]
    }}
    """
    try:
        response = model.generate_content(prompt)
        # Clean up the response to extract only the JSON part
        json_response_text = response.text.strip().replace('```json', '').replace('```', '')
        quiz_data = json.loads(json_response_text)
        return jsonify(quiz_data)
    except Exception as e:
        print(f"Error generating quiz or parsing JSON: {e}")
        return jsonify({'error': 'Failed to generate quiz from AI. Please try again.'}), 500


@app.route('/api/save-score', methods=['POST'])
def save_score():
    data = request.get_json()
    username = data.get('username')
    subject = data.get('subject')
    score = data.get('score')

    scores = read_data(SCORES_FILE)
    if username not in scores:
        scores[username] = []
    
    scores[username].append({'subject': subject, 'score': score})
    write_data(scores, SCORES_FILE)
    
    return jsonify({'message': 'Score saved successfully'}), 201

@app.route('/api/scoreboard/<username>', methods=['GET'])
def get_scoreboard(username):
    scores = read_data(SCORES_FILE)
    user_scores = scores.get(username, [])
    return jsonify(user_scores), 200


if __name__ == '__main__':
    app.run(debug=True, port=5001)