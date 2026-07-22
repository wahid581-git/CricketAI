from pydantic import Field
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )

    # ==========================
    # MongoDB
    # ==========================
    mongo_uri: str = Field(
        default="mongodb://localhost:27017",
        alias="MONGO_URI",
    )

    mongo_db_name: str = Field(
        default="cricketai",
        alias="MONGO_DB_NAME",
    )

    # ==========================
    # JWT Authentication
    # ==========================
    jwt_secret_key: str = Field(
        default="dev-secret-change-me",
        alias="JWT_SECRET_KEY",
    )

    jwt_algorithm: str = Field(
        default="HS256",
        alias="JWT_ALGORITHM",
    )

    token_expire_minutes: int = Field(
        default=10080,
        alias="TOKEN_EXPIRE_MINUTES",
    )

    # ==========================
    # File Upload
    # ==========================
    upload_dir: str = Field(
        default="uploads",
        alias="UPLOAD_DIR",
    )

    max_video_size_mb: int = Field(
        default=200,
        alias="MAX_VIDEO_SIZE_MB",
    )

    # ==========================
    # Gemini AI
    # ==========================
    gemini_api_key: str = Field(
        default="",
        alias="GEMINI_API_KEY",
    )

    # ==========================
    # CORS
    # ==========================
    allowed_origins: list[str] = [
        "http://localhost:3000",
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:5174",
        "http://127.0.0.1:5174",
    ]


settings = Settings()
