# MediSphere Chatbot Service

AI-powered chatbot for MediSphere Healthcare Management System using NLP (Natural Language Processing).

## Features

- **Intent Recognition**: Uses TF-IDF vectorization and cosine similarity for accurate intent matching
- **19 Intent Categories**: Covers greetings, appointments, medical records, emergencies, and more
- **REST API**: Flask-based API for easy integration with frontend
- **Session Management**: Maintains chat history per session
- **NLTK Integration**: Uses WordNet lemmatization for better text understanding

## Setup

### Prerequisites

- Python 3.8 or higher
- pip (Python package manager)

### Installation

1. Install dependencies:
```bash
pip install -r requirements.txt
```

2. Copy environment file:
```bash
copy .env.example .env
```

3. Run the chatbot service:
```bash
python app.py
```

The chatbot API will start on `http://localhost:5001`

## API Endpoints

### POST /api/chat
Send a message to the chatbot

**Request:**
```json
{
  "message": "I need an appointment",
  "sessionId": "user123"
}
```

**Response:**
```json
{
  "status": "success",
  "response": "To book an appointment, please log in to your account...",
  "sessionId": "user123"
}
```

### GET /api/chat/history/:sessionId
Get chat history for a session

### DELETE /api/chat/clear/:sessionId
Clear chat history for a session

### GET /api/health
Health check endpoint

## Training Data

The chatbot is trained on healthcare-specific intents including:
- Greetings and farewells
- Appointment booking and management
- Medical records access
- Hospital information
- Emergency handling
- Privacy and security
- And more...

## Testing

Test the chatbot interactively:
```bash
python chatbot_engine.py
```

## Integration

The chatbot is integrated with the main MediSphere backend through the `/api/chatbot` routes, which proxy requests to this service.

## Technology Stack

- **Flask**: Web framework
- **NLTK**: Natural language processing
- **scikit-learn**: Machine learning (TF-IDF, cosine similarity)
- **Flask-CORS**: Cross-origin resource sharing
