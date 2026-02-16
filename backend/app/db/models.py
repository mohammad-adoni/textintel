from sqlalchemy import Column, Integer, String, Text, ForeignKey, TIMESTAMP, Enum, Float
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
import uuid
from app.db.session import Base

class User(Base):
    __tablename__ = "users"

    id = Column(String, primary_key=True, index=True, default=lambda: str(uuid.uuid4()))
    email = Column(String, unique=True, index=True, nullable=False)
    hashed_password = Column(String, nullable=False)
    created_at = Column(TIMESTAMP, server_default=func.now())

    documents = relationship("Document", back_populates="owner")

class Document(Base):
    __tablename__ = "documents"

    id = Column(String, primary_key=True, index=True, default=lambda: str(uuid.uuid4()))
    user_id = Column(String, ForeignKey("users.id"))
    title = Column(String, index=True)
    content = Column(Text)
    file_type = Column(String) # PDF, DOCX, URL, TEXT
    created_at = Column(TIMESTAMP, server_default=func.now())

    owner = relationship("User", back_populates="documents")
    summaries = relationship("Summary", back_populates="document")
    chat_history = relationship("ChatHistory", back_populates="document")

class Summary(Base):
    __tablename__ = "summaries"

    id = Column(String, primary_key=True, index=True, default=lambda: str(uuid.uuid4()))
    document_id = Column(String, ForeignKey("documents.id"))
    summary_text = Column(Text)
    mode = Column(String) # Extractive, Abstractive, Bullet, ELI5
    language = Column(String)
    compression_ratio = Column(Float)
    created_at = Column(TIMESTAMP, server_default=func.now())

    document = relationship("Document", back_populates="summaries")

class ChatHistory(Base):
    __tablename__ = "chat_history"

    id = Column(String, primary_key=True, index=True, default=lambda: str(uuid.uuid4()))
    document_id = Column(String, ForeignKey("documents.id"))
    user_message = Column(Text)
    bot_response = Column(Text)
    timestamp = Column(TIMESTAMP, server_default=func.now())

    document = relationship("Document", back_populates="chat_history")
