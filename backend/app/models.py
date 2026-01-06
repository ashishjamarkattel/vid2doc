from datetime import datetime
from typing import List, Optional
from pydantic import BaseModel, EmailStr, Field


class AuthRequest(BaseModel):
    email: EmailStr
    password: str = Field(min_length=6)


class SignupRequest(AuthRequest):
    full_name: Optional[str] = None


class User(BaseModel):
    id: str
    email: EmailStr
    full_name: Optional[str] = None


class AuthResponse(BaseModel):
    access_token: str
    refresh_token: Optional[str] = None
    user: User


class DocumentStep(BaseModel):
    timestamp: float
    action: str
    details: str
    tip: Optional[str] = None
    image: Optional[str] = None


class DocumentCreate(BaseModel):
    title: str
    type: str = "Technical"


class Document(BaseModel):
    id: str
    owner_id: str
    title: str
    type: str
    file_path: str
    file_name: str
    created_at: datetime
    steps: List[DocumentStep] = []


class DocumentListResponse(BaseModel):
    documents: List[Document]

class DocumentDescription(BaseModel):
    id: str
    title: str
    type: str
    created_at: datetime

class DocumentListDescription(BaseModel):
    documents: List[DocumentDescription]



class WalkthroughStep(BaseModel):
    step: int
    timestamp: float
    action: str
    details: str
    tip: Optional[str] = None
    image_url: Optional[str] = None

