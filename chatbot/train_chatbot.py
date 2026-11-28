"""
MediSphere Chatbot Training Script (Final Corrected Version)
"""

import pandas as pd
import json
import pickle
import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
import nltk
from nltk.stem import WordNetLemmatizer
import re
import string

# --- MANUAL NLTK SETUP ---
try:
    nltk.data.find('corpora/wordnet')
    nltk.data.find('corpora/omw-1.4')
except LookupError:
    print("Downloading required NLTK data...")
    nltk.download('wordnet')
    nltk.download('omw-1.4')
    nltk.download('punkt')
# -------------------------

class ChatbotTrainer:
    def __init__(self):
        self.lemmatizer = WordNetLemmatizer()
        self.intents = []
        self.medical_qa = []
        
    def load_json_intents(self, json_path='training_data.json'):
        """Load intent data from JSON (Optional)"""
        print("Loading JSON training data...")
        try:
            with open(json_path, 'r', encoding='utf-8') as f:
                data = json.load(f)
                self.intents = data.get('intents', [])
            print(f"Loaded {len(self.intents)} intents from JSON")
        except FileNotFoundError:
            print("Warning: training_data.json not found. Using empty intents.")
            self.intents = []
        except Exception as e:
            print(f"Error loading JSON: {e}")
            self.intents = []

    def load_excel_dataset(self, excel_path='Medical_Intelligence_Professional_Cleaned.xlsx'):
        print(f"Attempting to load: {excel_path}")
        try:
            df = pd.read_excel(excel_path)
            print("Excel loaded successfully.")
            
            # --- HARDCODED COLUMNS (FIXED) ---
            q_col = 'input'   # The Patient's question
            a_col = 'output'  # The Doctor's response
            # ---------------------------------
            
            print(f"Using columns: '{q_col}' for Questions and '{a_col}' for Answers")
            
            # Process rows
            for _, row in df.iterrows():
                q_text = str(row[q_col])
                a_text = str(row[a_col])
                
                # Only add if both question and answer exist
                if pd.notna(q_text) and pd.notna(a_text) and q_text.lower() != 'nan':
                    self.medical_qa.append({
                        'question': q_text.strip(),
                        'answer': a_text.strip()
                    })
            
            print(f"Loaded {len(self.medical_qa)} Q&A pairs.")
            
        except Exception as e:
            print(f"CRITICAL ERROR loading Excel: {e}")

    def preprocess_text(self, text):
        if not isinstance(text, str):
            return ""
        text = text.lower()
        text = re.sub(f'[{re.escape(string.punctuation)}]', '', text)
        tokens = text.split()
        if not tokens:
            return ""
        return ' '.join([self.lemmatizer.lemmatize(t) for t in tokens])

    def train_model(self):
        print("\nStarting training...")
        
        all_patterns = []
        pattern_to_response = {}
        
        # 1. Add Intents
        for intent in self.intents:
            for pattern in intent.get('patterns', []):
                processed = self.preprocess_text(pattern)
                if processed:
                    all_patterns.append(processed)
                    responses = intent.get('responses', ["I understand."])
                    pattern_to_response[processed] = responses

        # 2. Add Excel Data (Taking top 5000 for better accuracy)
        limit = 5000
        print(f"Processing top {limit} Excel entries...")
        
        for qa in self.medical_qa[:limit]:
            processed = self.preprocess_text(qa['question'])
            if processed:
                all_patterns.append(processed)
                pattern_to_response[processed] = [qa['answer']]
        
        if not all_patterns:
            print("ERROR: No training data found! Check your Excel file.")
            return None

        # 3. Vectorize
        print(f"Vectorizing {len(all_patterns)} patterns...")
        vectorizer = TfidfVectorizer(max_features=2000, ngram_range=(1, 2))
        pattern_vectors = vectorizer.fit_transform(all_patterns)
        
        # 4. Save
        model_data = {
            'vectorizer': vectorizer,
            'patterns': all_patterns,
            'pattern_vectors': pattern_vectors,
            'pattern_to_response': pattern_to_response,
            'intents': self.intents
        }
        
        with open('chatbot_model.pkl', 'wb') as f:
            pickle.dump(model_data, f)
            
        print("SUCCESS: Model saved to 'chatbot_model.pkl'")
        return model_data

if __name__ == "__main__":
    trainer = ChatbotTrainer()
    trainer.load_json_intents()
    trainer.load_excel_dataset()
    trainer.train_model()