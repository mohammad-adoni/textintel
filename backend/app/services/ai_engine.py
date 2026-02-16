from transformers import pipeline, AutoModelForSeq2SeqLM, AutoTokenizer
from langdetect import detect
import torch
import logging
import traceback
import os

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Initialize models
summarizer = None
qa_pipeline = None

def load_models():
    global summarizer, qa_pipeline
    
    print("Loading summarization model...")
    try:
        # Use a smaller model for faster downloading and initialization
        # Original: "sshleifer/distilbart-cnn-12-6" (~1.2GB)
        # New: "sshleifer/distilbart-cnn-6-6" (~460MB)
        model_name = "sshleifer/distilbart-cnn-6-6"
        revision = "main" # default
        
        print(f"Downloading/Loading model: {model_name}...")
        
        # Explicitly load model and tokenizer
        tokenizer = AutoTokenizer.from_pretrained(model_name)
        model = AutoModelForSeq2SeqLM.from_pretrained(model_name)
        
        summarizer = pipeline("summarization", model=model, tokenizer=tokenizer)
        print("Summarization model loaded successfully.")
    except Exception as e:
        print(f"Error loading summarizer model: {e}")
        traceback.print_exc()
        summarizer = None

    print("Loading QA model...")
    try:
        # Using a smaller QA model if possible, but keeping original for now
        # "deepset/roberta-base-squad2" is ~500MB
        qa_pipeline = pipeline("question-answering", model="deepset/roberta-base-squad2")
        print("QA model loaded successfully.")
    except Exception as e:
        print(f"Error loading QA model: {e}")
        traceback.print_exc()
        qa_pipeline = None

# Load models on import (or call this explicitly on startup)
load_models()

def detect_language(text: str) -> str:
    try:
        return detect(text)
    except:
        return "en"

def generate_summary_ai(text: str, max_length: int = 130, min_length: int = 30):
    if len(text) > 3000:
        text = text[:3000] 
        
    if summarizer:
        try:
            summary = summarizer(text, max_length=max_length, min_length=min_length, do_sample=False)
            return summary[0]['summary_text']
        except Exception as e:
            logger.error(f"Summarization failed: {e}")
            return f"Error during summarization: {str(e)}"
    else:
        return "AI Summarization unavailable (Model not loaded. Check server logs for download errors)."

def generate_bullet_points(text: str):
    summary = generate_summary_ai(text)
    if "unavailable" in summary or "Error" in summary:
        return summary
    sentences = summary.split('. ')
    bullets = "\n".join([f"- {s.strip()}" for s in sentences if s.strip()])
    return bullets

def answer_question(context: str, question: str):
    if qa_pipeline:
        try:
            result = qa_pipeline(question=question, context=context)
            return result['answer']
        except Exception as e:
            return f"Error during QA: {str(e)}"
    else:
        return "AI QA unavailable (Model not loaded. Check server logs)."
