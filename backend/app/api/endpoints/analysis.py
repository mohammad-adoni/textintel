from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app import schemas
from app.api import deps
from app.db import models
import nltk
from nltk.corpus import stopwords
from collections import Counter
import re

# Ensure nltk data is downloaded (doing it here for simplicity, ideally in startup event)
try:
    nltk.data.find('corpora/stopwords')
except LookupError:
    nltk.download('stopwords')

router = APIRouter()

def get_keywords(text: str, num: int = 10):
    text = text.lower()
    # Remove special chars
    text = re.sub(r'[^a-zA-Z0-9\s]', '', text)
    words = text.split()
    
    stop_words = set(stopwords.words('english'))
    # Filter stopwords and short words
    filtered_words = [w for w in words if w not in stop_words and len(w) > 2]
    
    counter = Counter(filtered_words)
    return [word for word, count in counter.most_common(num)]

@router.get("/{summary_id}", response_model=dict)
def get_analysis(
    summary_id: str,
    db: Session = Depends(deps.get_db),
    current_user: models.User = Depends(deps.get_current_user),
):
    summary = db.query(models.Summary).filter(models.Summary.id == summary_id).first()
    if not summary:
        raise HTTPException(status_code=404, detail="Summary not found")
    
    document = db.query(models.Document).filter(models.Document.id == summary.document_id).first()
    
    # Calculate stats
    original_word_count = len(document.content.split())
    summary_word_count = len(summary.summary_text.split())
    try:
        compression_ratio = summary.compression_ratio
    except:
        compression_ratio = summary_word_count / original_word_count if original_word_count > 0 else 0

    # Reading time (avg 200 wpm)
    reading_time_original = original_word_count / 200
    reading_time_summary = summary_word_count / 200
    time_saved_minutes = reading_time_original - reading_time_summary
    
    keywords = get_keywords(document.content)

    return {
        "original_word_count": original_word_count,
        "summary_word_count": summary_word_count,
        "compression_ratio": compression_ratio,
        "reading_time_saved_minutes": max(0, time_saved_minutes),
        "top_keywords": keywords
    }
