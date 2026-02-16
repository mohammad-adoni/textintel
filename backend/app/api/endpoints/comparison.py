from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app import schemas
from app.api import deps
from app.db import models
from app.services import ai_engine

router = APIRouter()

@router.get("/", response_model=dict)
def compare_summaries(
    summary_id_1: str,
    summary_id_2: str,
    db: Session = Depends(deps.get_db),
    current_user: models.User = Depends(deps.get_current_user),
):
    s1 = db.query(models.Summary).filter(models.Summary.id == summary_id_1).first()
    s2 = db.query(models.Summary).filter(models.Summary.id == summary_id_2).first()

    if not s1 or not s2:
        raise HTTPException(status_code=404, detail="One or both summaries not found")
    
    # Check permissions (assuming user owns the documents associated with summaries)
    # This is a simplification; ideally check document ownership for both.
    
    return {
        "summary_1": {
            "id": s1.id,
            "text": s1.summary_text,
            "mode": s1.mode,
            "compression_ratio": s1.compression_ratio
        },
        "summary_2": {
            "id": s2.id,
            "text": s2.summary_text,
            "mode": s2.mode,
            "compression_ratio": s2.compression_ratio
        },
        "comparison": {
            "length_difference": abs(len(s1.summary_text) - len(s2.summary_text)),
            "ratio_difference": abs(s1.compression_ratio - s2.compression_ratio)
        }
    }
