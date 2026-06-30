from fastapi import APIRouter, HTTPException
from app.config.database import get_database
from app.models.contact import ContactMessageIn, ContactMessageDB

router = APIRouter(tags=["contact"])


@router.post("/api/contact")
async def submit_contact(payload: ContactMessageIn):
    db = get_database()
    if db is None:
        raise HTTPException(
            status_code=503,
            detail="Database not configured. Set MONGODB_URI in environment variables.",
        )

    document = ContactMessageDB(**payload.model_dump())

    try:
        result = await db.messages.insert_one(document.model_dump())
    except Exception as exc:
        raise HTTPException(status_code=500, detail=f"Failed to save message: {exc}")

    return {"success": True, "id": str(result.inserted_id)}
