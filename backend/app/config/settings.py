"""
Central place where ALL environment variables are read.
Nothing else in the app should call os.getenv() directly — import `settings` instead.
"""
import os
from dotenv import load_dotenv

load_dotenv()  # reads variables from a local .env file when running locally


class Settings:
    # --- MongoDB Atlas ---
    # Paste your MongoDB Atlas connection string here (via the .env file, not in code).
    MONGODB_URI: str = os.getenv("MONGODB_URI", "")
    DB_NAME: str = os.getenv("DB_NAME", "portfolio_db")

    # --- CORS ---
    # Comma-separated list of frontend URLs allowed to call this API.
    # Must include your real Vercel URL once deployed, e.g.:
    # ALLOWED_ORIGINS=http://localhost:5173,https://vivek-portfolio.vercel.app
    ALLOWED_ORIGINS: list[str] = os.getenv(
        "ALLOWED_ORIGINS", "http://localhost:5173"
    ).split(",")

    # --- App info ---
    APP_NAME: str = "Vivek Portfolio API"
    APP_VERSION: str = "1.0.0"


settings = Settings()
