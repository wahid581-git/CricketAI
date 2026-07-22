from collections import defaultdict
from datetime import datetime, timedelta, timezone

from fastapi import APIRouter, Depends

from app.models.analysis import Analysis
from app.models.user import User
from app.schemas.dashboard import (
    LatestAnalysis,
    StatsOverview,
    WeeklyPoint,
)
from app.services.auth_service import get_current_user

router = APIRouter()


@router.get("/overview", response_model=StatsOverview)
async def get_overview(
    current_user: User = Depends(get_current_user),
):
    analyses = (
        await Analysis.find(
            Analysis.user_id == current_user.id
        )
        .sort("+created_at")
        .to_list()
    )

    if not analyses:
        return StatsOverview(
            skill_score=0,
            average_score=0,
            best_score=0,
            average_confidence=0,
            skill_score_delta=0,
            practice_streak_days=0,
            total_analyses=0,
            latest_analysis=None,
        )

    scores = [
        a.score
        for a in analyses
        if a.score is not None
    ]

    confidences = [
        a.confidence
        for a in analyses
        if a.confidence is not None
    ]

    latest = analyses[-1]

    # -------------------------
    # Dashboard Statistics
    # -------------------------

    skill_score = latest.score or 0

    average_score = (
        round(sum(scores) / len(scores))
        if scores
        else 0
    )

    best_score = max(scores) if scores else 0

    average_confidence = (
        round(sum(confidences) / len(confidences), 1)
        if confidences
        else 0
    )

    if len(scores) >= 2:
        skill_delta = scores[-1] - scores[-2]
    else:
        skill_delta = 0

    # -------------------------
    # Practice Streak
    # -------------------------

    streak = 0

    unique_days = sorted(
        {
            a.created_at.astimezone(timezone.utc).date()
            for a in analyses
        },
        reverse=True,
    )

    expected = datetime.now(timezone.utc).date()

    for day in unique_days:
        if day == expected:
            streak += 1
            expected -= timedelta(days=1)

        elif day == expected - timedelta(days=1):
            streak += 1
            expected = day - timedelta(days=1)

        else:
            break

    # -------------------------
    # Latest Analysis
    # -------------------------

    latest_analysis = None

    if latest.score is not None:
        latest_analysis = LatestAnalysis(
            id=str(latest.id),
            analysis_type=latest.type,
            score=latest.score or 0,
            confidence=latest.confidence or 0,
            created_at=latest.created_at,
            summary=latest.summary,
            coaching_feedback=latest.coaching_feedback,
            strengths=latest.strengths,
            weaknesses=latest.weaknesses,
            recommended_drills=latest.recommended_drills,
        )

    return StatsOverview(
        skill_score=skill_score,
        average_score=average_score,
        best_score=best_score,
        average_confidence=average_confidence,
        skill_score_delta=skill_delta,
        practice_streak_days=streak,
        total_analyses=len(analyses),
        latest_analysis=latest_analysis,
    )


@router.get(
    "/weekly-progress",
    response_model=list[WeeklyPoint],
)
async def get_weekly_progress(
    current_user: User = Depends(get_current_user),
):
    analyses = (
        await Analysis.find(
            Analysis.user_id == current_user.id
        )
        .sort("+created_at")
        .to_list()
    )

    today = datetime.now(timezone.utc).date()

    daily_scores = defaultdict(list)

    for analysis in analyses:
        if analysis.score is None:
            continue

        day = analysis.created_at.astimezone(
            timezone.utc
        ).date()

        daily_scores[day].append(
            analysis.score
        )

    points = []

    for i in range(6, -1, -1):
        day = today - timedelta(days=i)

        scores = daily_scores.get(day, [])

        average = (
            round(sum(scores) / len(scores))
            if scores
            else 0
        )

        points.append(
            WeeklyPoint(
                day=day.strftime("%a"),
                score=average,
            )
        )

    return points
