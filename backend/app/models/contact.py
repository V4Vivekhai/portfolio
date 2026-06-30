"""
Pydantic models for the Contact feature — request validation + the shape
of what gets stored in MongoDB.
"""
from datetime import datetime, timezone
from pydantic import BaseModel, EmailStr, Field


class ContactMessageIn(BaseModel):
    """What the frontend sends when someone submits the contact form."""
    name: str = Field(..., min_length=1, max_length=100)
    email: EmailStr
    message: str = Field(..., min_length=1, max_length=2000)


class ContactMessageDB(ContactMessageIn):
    """What actually gets saved in the `messages` collection in MongoDB."""
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
