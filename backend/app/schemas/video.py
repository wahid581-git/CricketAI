from typing import Optional

from pydantic import BaseModel, Field


class AnalysisOut(BaseModel):
    id: str

    # Action selected by the AI
    type: str

    status: str

    score: Optional[int] = None

    # Confidence returned by the decision engine
    confidence: Optional[float] = None

    summary: Optional[str] = None

    strengths: list[str] = Field(default_factory=list)

    weaknesses: list[str] = Field(default_factory=list)

    recommended_drills: list[str] = Field(default_factory=list)

    metrics: dict = Field(default_factory=dict)

    coaching_feedback: Optional[str] = None
