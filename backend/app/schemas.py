from pydantic import BaseModel
from typing import Optional
from uuid import UUID
from datetime import datetime

class NoteCreate(BaseModel):
    title: Optional[str] = ""
    content: Optional[str] = ""

class NoteUpdate(BaseModel):
    title: Optional[str]
    content: Optional[str]

class NoteOut(BaseModel):
    id: UUID
    user_id: UUID
    title: Optional[str]
    content: Optional[str]
    created_at: datetime
    updated_at: datetime
