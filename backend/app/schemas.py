from pydantic import BaseModel, EmailStr
from typing import Optional, List, Any
from datetime import datetime

# User Schemas
class UserBase(BaseModel):
    email: EmailStr

class UserCreate(UserBase):
    password: str

class User(UserBase):
    id: str
    created_at: datetime
    class Config:
        from_attributes = True

# Token Schemas
class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    email: Optional[str] = None

# Document Schemas
class DocumentBase(BaseModel):
    title: str
    file_type: str

class DocumentCreate(DocumentBase):
    content: str

class Document(DocumentBase):
    id: str
    user_id: str
    created_at: datetime
    class Config:
        from_attributes = True

# Summary Schemas
class SummaryCreate(BaseModel):
    document_id: str
    mode: str = "Extractive" # Extractive, Abstractive, Bullet, ELI5
    language: str = "en"

class Summary(BaseModel):
    id: str
    document_id: str
    summary_text: str
    mode: str
    compression_ratio: float
    created_at: datetime
    class Config:
        from_attributes = True

# Chat Schemas
class ChatRequest(BaseModel):
    document_id: str
    question: str

class ChatResponse(BaseModel):
    answer: str
