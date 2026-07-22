from datetime import datetime, timezone
from typing import Optional

from beanie import Document, PydanticObjectId
from pydantic import Field


class Analysis(Document):
    user_id: PydanticObjectId

    # Detected action (batting / bowling)
    type: str

    status: str = "processing"

    score: Optional[int] = None

    # NEW: AI confidence
    confidence: Optional[float] = None

    summary: Optional[str] = None

    strengths: list[str] = Field(default_factory=list)
    weaknesses: list[str] = Field(default_factory=list)
    recommended_drills: list[str] = Field(default_factory=list)

    metrics: dict = Field(default_factory=dict)

    coaching_feedback: Optional[str] = None

    file_path: Optional[str] = None

    created_at: datetime = Field(
        default_factory=lambda: datetime.now(timezone.utc)
    )

    class Settings:
        name = "analyses"
