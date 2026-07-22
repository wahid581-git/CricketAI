from datetime import datetime
from typing import Optional

from pydantic import BaseModel


class LatestAnalysis(BaseModel):
    id: str

    analysis_type: str

    score: int

    confidence: float

    created_at: datetime

    summary: Optional[str] = None

    coaching_feedback: Optional[str] = None

    strengths: list[str] = []

    weaknesses: list[str] = []

    recommended_drills: list[str] = []


class StatsOverview(BaseModel):
    skill_score: int

    average_score: int

    best_score: int

    average_confidence: float

    skill_score_delta: Optional[int] = None

    practice_streak_days: int

    total_analyses: int

    latest_analysis: Optional[LatestAnalysis] = None


class WeeklyPoint(BaseModel):
    day: str

    score: int
