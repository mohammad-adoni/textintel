from typing import Any, List
from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, Form
from sqlalchemy.orm import Session
from app import schemas
from app.api import deps
from app.db import models
from app.services import ai_engine, file_processing

router = APIRouter()

@router.post("/upload", response_model=schemas.Document)
async def upload_document(
    file: UploadFile = File(None),
    url: str = Form(None),
    db: Session = Depends(deps.get_db),
    current_user: models.User = Depends(deps.get_current_user),
):
    if not file and not url:
        raise HTTPException(status_code=400, detail="Either file or URL must be provided")

    content = ""
    title = ""
    file_type = ""

    if file:
        file_type = file.filename.split('.')[-1].upper()
        title = file.filename
        content_bytes = await file.read()
        if file_type == "PDF":
            # For PDF, we need a file-like object or path.
            # We can save it temporarily or use io.BytesIO
            import io
            content = file_processing.extract_text_from_pdf(io.BytesIO(content_bytes))
        elif file_type == "DOCX" or file_type == "DOC":
             import io
             content = file_processing.extract_text_from_docx(io.BytesIO(content_bytes))
        else:
            content = content_bytes.decode("utf-8")
    elif url:
        file_type = "URL"
        title = url
        content = file_processing.extract_text_from_url(url)

    document = models.Document(
        title=title,
        content=content,
        file_type=file_type,
        user_id=current_user.id
    )
    db.add(document)
    db.commit()
    db.refresh(document)
    return document

@router.post("/summarize", response_model=schemas.Summary)
def generate_summary(
    summary_in: schemas.SummaryCreate,
    db: Session = Depends(deps.get_db),
    current_user: models.User = Depends(deps.get_current_user),
):
    document = db.query(models.Document).filter(models.Document.id == summary_in.document_id).first()
    if not document:
        raise HTTPException(status_code=404, detail="Document not found")
    if document.user_id != current_user.id:
         raise HTTPException(status_code=400, detail="Not enough permissions")

    summary_text = ""
    if summary_in.mode == "Bullet":
        summary_text = ai_engine.generate_bullet_points(document.content)
    else:
        # Default summarization
        summary_text = ai_engine.generate_summary_ai(document.content)

    # Calculate compression ratio
    original_len = len(document.content.split())
    summary_len = len(summary_text.split())
    ratio = summary_len / original_len if original_len > 0 else 0

    summary = models.Summary(
        document_id=document.id,
        summary_text=summary_text,
        mode=summary_in.mode,
        language=summary_in.language,
        compression_ratio=ratio
    )
    db.add(summary)
    db.commit()
    db.refresh(summary)
    return summary

@router.get("/", response_model=List[schemas.Document])
def read_documents(
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(deps.get_db),
    current_user: models.User = Depends(deps.get_current_user),
):
    documents = db.query(models.Document).filter(models.Document.user_id == current_user.id).offset(skip).limit(limit).all()
    return documents

@router.get("/{document_id}", response_model=schemas.Document)
def read_document(
    document_id: str,
    db: Session = Depends(deps.get_db),
    current_user: models.User = Depends(deps.get_current_user),
):
    document = db.query(models.Document).filter(models.Document.id == document_id).filter(models.Document.user_id == current_user.id).first()
    if not document:
        raise HTTPException(status_code=404, detail="Document not found")
    return document
