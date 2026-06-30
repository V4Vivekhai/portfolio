from fastapi import APIRouter
from app.config.database import get_database

router = APIRouter(tags=["health"])


@router.get("/api/health")
async def health_check():
    db = get_database()
    return {"status": "ok", "db_connected": db is not None}
