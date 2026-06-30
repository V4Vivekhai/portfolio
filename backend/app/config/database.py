"""
MongoDB Atlas connection setup using Motor (async driver).
Import `get_database()` wherever you need DB access — don't create new clients elsewhere.
"""
from motor.motor_asyncio import AsyncIOMotorClient
from app.config.settings import settings

_client: AsyncIOMotorClient | None = None


def connect_to_mongo():
    """Called once on app startup."""
    global _client
    if settings.MONGODB_URI:
        _client = AsyncIOMotorClient(settings.MONGODB_URI)


def close_mongo_connection():
    """Called once on app shutdown."""
    global _client
    if _client:
        _client.close()


def get_database():
    """Returns the active database instance, or None if not configured yet."""
    if _client is None:
        return None
    return _client[settings.DB_NAME]
