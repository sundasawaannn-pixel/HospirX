# MediSphere Chatbot Training Guide

## Quick Start - Train Your Chatbot

### Step 1: Install Dependencies
```bash
cd chatbot
pip install -r requirements.txt
```

### Step 2: Train the Chatbot
```bash
python train_chatbot.py
```

This will:
- ✅ Load your JSON intents (19 categories)
- ✅ Process the Excel medical dataset
- ✅ Create a trained model (`chatbot_model.pkl`)
- ✅ Test the chatbot automatically
- ✅ Save enhanced training data

### Step 3: Start the Chatbot Service
```bash
python app.py
```

The chatbot API will run on `http://localhost:5001`

---

## What Gets Trained?

### 1. **JSON Intents** (`training_data.json`)
- Greeting & farewell responses
- Appointment booking
- Medical records access
- Hospital information
- Emergency handling
- Privacy & security
- And 13 more categories!

### 2. **Excel Medical Dataset** (`Medical_Intelligence_Professional_Cleaned.xlsx`)
- Medical Q&A pairs
- Symptom descriptions
- Treatment recommendations
- Diagnostic information

---

## Files Created During Training

| File | Purpose |
|------|---------|
| `chatbot_model.pkl` | Trained chatbot model (patterns + responses) |
| `enhanced_training_data.json` | Summary of training data |

---

## Testing Your Chatbot

### Option 1: Interactive Testing
```bash
python enhanced_chatbot_engine.py
```

Then type questions like:
- "Hello"
- "I need an appointment"
- "What are my symptoms?"
- "Emergency help"

### Option 2: API Testing
Start the service and test via API:

```bash
curl -X POST http://localhost:5001/api/chat \
  -H "Content-Type: application/json" \
  -d "{\"message\": \"I need an appointment\", \"sessionId\": \"test123\"}"
```

---

## How the Training Works

1. **Data Loading**: Reads JSON intents and Excel medical data
2. **Preprocessing**: Cleans text, removes punctuation, lemmatizes words
3. **Vectorization**: Converts text to TF-IDF vectors
4. **Model Creation**: Builds similarity-based response system
5. **Model Saving**: Saves trained model for fast loading

---

## Customization

### Add More Intents
Edit `training_data.json` and add new intents:

```json
{
  "tag": "your_new_intent",
  "patterns": [
    "Example question 1",
    "Example question 2"
  ],
  "responses": [
    "Response 1",
    "Response 2"
  ]
}
```

Then retrain:
```bash
python train_chatbot.py
```

### Update Medical Dataset
Replace or update `Medical_Intelligence_Professional_Cleaned.xlsx` with your own medical data, then retrain.

---

## Troubleshooting

### "Module not found" error
```bash
pip install -r requirements.txt
```

### "Training data not found"
Make sure you're in the `chatbot` directory and `training_data.json` exists.

### "Excel file error"
Ensure `Medical_Intelligence_Professional_Cleaned.xlsx` is in the chatbot directory.

### Chatbot gives generic responses
- Retrain the model: `python train_chatbot.py`
- Check if `chatbot_model.pkl` exists
- Verify training data quality

---

## Architecture

```
┌─────────────────┐
│  User Message   │
└────────┬────────┘
         │
         ▼
┌─────────────────────┐
│  Text Preprocessing │
│  (Lemmatization)    │
└────────┬────────────┘
         │
         ▼
┌─────────────────────┐
│  TF-IDF Vectorizer  │
└────────┬────────────┘
         │
         ▼
┌─────────────────────┐
│ Cosine Similarity   │
│   Matching          │
└────────┬────────────┘
         │
         ▼
┌─────────────────────┐
│  Best Response      │
│  (JSON or Excel)    │
└─────────────────────┘
```

---

## Next Steps

1. ✅ Train the chatbot
2. ✅ Test responses
3. ✅ Start the API service
4. ✅ Integrate with frontend

Your chatbot is now ready to answer medical and general healthcare questions!
