from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app import schemas
from app.api import deps
from app.db import models
from app.services import ai_engine

router = APIRouter()

@router.post("/", response_model=schemas.ChatResponse)
def chat_with_document(
    chat_in: schemas.ChatRequest,
    db: Session = Depends(deps.get_db),
    current_user: models.User = Depends(deps.get_current_user),
):
    document = db.query(models.Document).filter(models.Document.id == chat_in.document_id).first()
    if not document:
        raise HTTPException(status_code=404, detail="Document not found")
    if document.user_id != current_user.id:
         raise HTTPException(status_code=400, detail="Not enough permissions")

    answer = ai_engine.answer_question(context=document.content, question=chat_in.question)
    
    # Save chat history
    chat_history = models.ChatHistory(
        document_id=document.id,
        user_message=chat_in.question,
        bot_response=answer
    )
    db.add(chat_history)
    db.commit()
    
    return {"answer": answer}
