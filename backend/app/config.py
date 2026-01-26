from functools import lru_cache
from pathlib import Path
from pydantic_settings import BaseSettings
from pydantic import Field

class Settings(BaseSettings):
    """Application configuration loaded from environment variables."""

    supabase_url: str = Field(..., env="SUPABASE_URL")
    supabase_key: str = Field(..., env="SUPABASE_KEY")
    supabase_jwt_secret: str = Field(..., env="SUPABASE_JWT_SECRET")
    gemini_api_key: str = Field(..., env="GEMINI_API_KEY")
    database_url: str = Field(..., env="DATABASE_URL")

    class Config:
        env_file = ".env"
        env_file_encoding = "utf-8"
        extra = 'ignore'

@lru_cache()
def get_settings() -> Settings:
    settings = Settings()
    # settings.upload_dir.mkdir(parents=True, exist_ok=True)
    return settings

