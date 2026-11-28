"""
MediSphere Chatbot API Service
Flask-based REST API for the chatbot
"""

from flask import Flask, request, jsonify
from flask_cors import CORS
from enhanced_chatbot_engine import EnhancedMediSphereChatbot
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Initialize Flask app
app = Flask(__name__)

# Configure CORS
CORS(app, resources={
    r"/api/*": {
        "origins": [
            os.getenv('FRONTEND_URL', 'http://localhost:5173'),
            os.getenv('BACKEND_URL', 'http://localhost:5000'),
            "http://localhost:5173",
            "http://localhost:5174"
        ],
        "methods": ["GET", "POST", "OPTIONS"],
        "allow_headers": ["Content-Type", "Authorization"]
    }
})

# --- FIX IS HERE ---
# Initialize enhanced chatbot (Removed the invalid argument)
print("Initializing Enhanced MediSphere Chatbot...")
chatbot = EnhancedMediSphereChatbot() 
print("Chatbot initialized successfully!")
# -------------------

# Store chat history (in production, use a database)
chat_sessions = {}


@app.route('/', methods=['GET'])
def home():
    """Health check endpoint"""
    return jsonify({
        'status': 'success',
        'message': 'MediSphere Chatbot API is running',
        'version': '1.0.0'
    }), 200


@app.route('/api/chat', methods=['POST'])
def chat():
    """
    Chat endpoint
    Expects JSON: { "message": "user message", "sessionId": "optional session id" }
    Returns JSON: { "response": "bot response", "sessionId": "session id" }
    """
    try:
        data = request.get_json()
        
        if not data or 'message' not in data:
            return jsonify({
                'status': 'error',
                'message': 'Missing message in request body'
            }), 400
        
        user_message = data['message']
        session_id = data.get('sessionId', 'default')
        
        # Get chatbot response
        bot_response = chatbot.get_response(user_message)
        
        # Store in chat history
        if session_id not in chat_sessions:
            chat_sessions[session_id] = []
        
        chat_sessions[session_id].append({
            'user': user_message,
            'bot': bot_response
        })
        
        # Keep only last 50 messages per session
        if len(chat_sessions[session_id]) > 50:
            chat_sessions[session_id] = chat_sessions[session_id][-50:]
        
        return jsonify({
            'status': 'success',
            'response': bot_response,
            'sessionId': session_id
        }), 200
        
    except Exception as e:
        print(f"Error in chat endpoint: {str(e)}")
        return jsonify({
            'status': 'error',
            'message': 'An error occurred processing your request',
            'error': str(e)
        }), 500


@app.route('/api/chat/history/<session_id>', methods=['GET'])
def get_chat_history(session_id):
    """Get chat history for a session"""
    try:
        history = chat_sessions.get(session_id, [])
        return jsonify({
            'status': 'success',
            'sessionId': session_id,
            'history': history
        }), 200
    except Exception as e:
        return jsonify({
            'status': 'error',
            'message': 'Error retrieving chat history',
            'error': str(e)
        }), 500


@app.route('/api/chat/clear/<session_id>', methods=['DELETE'])
def clear_chat_history(session_id):
    """Clear chat history for a session"""
    try:
        if session_id in chat_sessions:
            del chat_sessions[session_id]
        
        return jsonify({
            'status': 'success',
            'message': 'Chat history cleared'
        }), 200
    except Exception as e:
        return jsonify({
            'status': 'error',
            'message': 'Error clearing chat history',
            'error': str(e)
        }), 500


@app.route('/api/health', methods=['GET'])
def health_check():
    """Detailed health check"""
    return jsonify({
        'status': 'healthy',
        'service': 'MediSphere Chatbot',
        'intents_loaded': len(chatbot.intents),
        # Added safety check for patterns
        'patterns_loaded': len(chatbot.patterns) if hasattr(chatbot, 'patterns') else 0
    }), 200


if __name__ == '__main__':
    port = int(os.getenv('CHATBOT_PORT', 5001))
    debug = os.getenv('FLASK_ENV', 'development') == 'development'
    
    print(f"\n{'='*50}")
    print(f"MediSphere Chatbot API Server")
    print(f"{'='*50}")
    print(f"Port: {port}")
    print(f"Debug Mode: {debug}")
    print(f"Intents Loaded: {len(chatbot.intents)}")
    print(f"{'='*50}\n")
    
    app.run(host='0.0.0.0', port=port, debug=debug)