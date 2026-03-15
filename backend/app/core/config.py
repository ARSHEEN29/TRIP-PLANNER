from pydantic_settings import BaseSettings
from typing import Optional

class Settings(BaseSettings):
    PROJECT_NAME: str = "AI Trip Planner"
    DATABASE_URL: str = "postgresql://postgres:password@localhost:5432/trip_planner"
    SECRET_KEY: str = "your-secret-key-for-jwt" # Change in production
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30
    
    # External API Keys
    GOOGLE_MAPS_API_KEY: Optional[str] = None
    OPEN_TRIP_MAP_API_KEY: Optional[str] = None
    OPEN_WEATHER_MAP_API_KEY: Optional[str] = None
    ROME2RIO_API_KEY: Optional[str] = None

    class Config:
        env_file = ".env"

settings = Settings()
