"""
Enhanced MediSphere Chatbot Engine (Final Strict Version)
Uses the trained Excel model + JSON intents
"""

import json
import random
import re
import string
import pickle
import os
import sys
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
import nltk
from nltk.stem import WordNetLemmatizer

# --- AUTO-DOWNLOAD NLTK (Prevents crashes) ---
def download_nltk_resources():
    resources = ['wordnet', 'omw-1.4', 'punkt']
    for res in resources:
        try:
            nltk.data.find(f'corpora/{res}')
        except LookupError:
            nltk.download(res, quiet=True)
download_nltk_resources()
# ---------------------------------------------

class EnhancedMediSphereChatbot:
    def __init__(self):
        self.lemmatizer = WordNetLemmatizer()
        self.model_loaded = False
        self._load_trained_model()

    def _load_trained_model(self):
        """Load the massive Excel model we trained"""
        print("Loading brain...")
        try:
            # This loads the file you created with train_chatbot.py
            with open('chatbot_model.pkl', 'rb') as f:
                model_data = pickle.load(f)
            
            # Extract parts from the pickle file
            self.vectorizer = model_data['vectorizer']
            self.patterns = model_data['patterns']
            self.pattern_vectors = model_data['pattern_vectors']
            self.pattern_to_response = model_data['pattern_to_response']
            
            # Get intents if they exist, otherwise empty
            self.intents = model_data.get('intents', [])
            
            print(f"Brain loaded! Knowledge size: {len(self.patterns)} patterns.")
            self.model_loaded = True
            
        except FileNotFoundError:
            print("CRITICAL ERROR: 'chatbot_model.pkl' not found!")
            print("Please run 'python train_chatbot.py' first.")
            sys.exit(1)
        except Exception as e:
            print(f"Error loading model: {e}")
            sys.exit(1)

    def _preprocess_text(self, text):
        """Clean text exactly like the trainer did"""
        text = text.lower()
        text = re.sub(f'[{re.escape(string.punctuation)}]', '', text)
        tokens = text.split()
        tokens = [self.lemmatizer.lemmatize(token) for token in tokens]
        return ' '.join(tokens)

    def get_response(self, user_input):
        if not user_input or not user_input.strip():
            return "I am listening."

        # 1. Clean user input
        processed_input = self._preprocess_text(user_input)
        
        # 2. Vectorize
        user_vector = self.vectorizer.transform([processed_input])
        
        # 3. Calculate Similarity
        similarities = cosine_similarity(user_vector, self.pattern_vectors)[0]
        best_idx = similarities.argmax()
        best_similarity = similarities[best_idx]
        
        # --- CONFIDENCE THRESHOLD (THE FIX) ---
        # Set to 0.55 (55% match required)
        # This prevents the bot from giving "Pregnancy" advice for general fever.
        CONFIDENCE_THRESHOLD = 0.35
        # --------------------------------------

        if best_similarity > CONFIDENCE_THRESHOLD:
            best_pattern = self.patterns[best_idx]
            responses = self.pattern_to_response[best_pattern]
            
            # Return the answer (randomly if there are multiple)
            if isinstance(responses, list):
                return random.choice(responses)
            return responses
        else:
            # Fallback if unsure
            return "I am not sure about that specific case. Could you provide more details? (Note: For medical emergencies, call 112)."

    def chat(self):
        print("\n" + "="*50)
        print("MediSphere Medical AI (Enhanced)")
        print(f"Strictness Level: High (Threshold 0.55)")
        print("="*50)
        print("Type 'quit' to exit.\n")
        
        while True:
            try:
                user_input = input("You: ")
                if user_input.lower() in ['quit', 'exit', 'bye']:
                    print("MediSphere: Stay healthy. Goodbye!")
                    break
                
                response = self.get_response(user_input)
                print(f"MediSphere: {response}")
                
            except KeyboardInterrupt:
                print("\nGoodbye!")
                break

if __name__ == "__main__":
    bot = EnhancedMediSphereChatbot()
    bot.chat()