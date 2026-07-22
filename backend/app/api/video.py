from fastapi import (
    APIRouter,
    Depends,
    File,
    Form,
    HTTPException,
    UploadFile,
    status,
)
from beanie import PydanticObjectId

from app.models.analysis import Analysis
from app.models.user import User
from app.schemas.video import AnalysisOut
from app.services.auth_service import get_current_user
from app.services.video_service import (
    ACCEPTED_VIDEO_TYPES,
    save_upload,
)
from app.services.batting_analysis import analyze_batting
from app.services.bowling_analysis import analyze_bowling
from app.services.local_coach import generate_local_feedback

router = APIRouter()


def analysis_to_out(
    analysis: Analysis,
    result: dict | None = None,
) -> AnalysisOut:
    return AnalysisOut(
        id=str(analysis.id),
        type=analysis.type,
        status=analysis.status,
        score=analysis.score,
        confidence=analysis.confidence,
        summary=analysis.summary,
        strengths=result.get("strengths", analysis.strengths)
        if result
        else analysis.strengths,
        weaknesses=result.get("weaknesses", analysis.weaknesses)
        if result
        else analysis.weaknesses,
        recommended_drills=result.get(
            "recommended_drills",
            analysis.recommended_drills,
        )
        if result
        else analysis.recommended_drills,
        metrics=result.get("metrics", analysis.metrics)
        if result
        else analysis.metrics,
        coaching_feedback=analysis.coaching_feedback,
    )


# ==========================================================
# Upload Video
# ==========================================================

@router.post("/upload", response_model=AnalysisOut)
async def upload_video(
    file: UploadFile = File(...),
    analysis_type: str = Form(...),
    current_user: User = Depends(get_current_user),
):
    # Validate file type
    if file.content_type not in ACCEPTED_VIDEO_TYPES:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Unsupported format. Upload an MP4 or MOV file.",
        )

    selected_action = analysis_type.lower()

    if selected_action not in ["batting", "bowling"]:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid analysis type. Choose batting or bowling.",
        )

    # Save uploaded file
    file_path = await save_upload(file)

    # Create analysis record
    analysis = Analysis(
        user_id=current_user.id,
        type=selected_action,
        status="processing",
        file_path=file_path,
    )

    await analysis.insert()

    try:
        print("=" * 60)
        print(f"Selected Analysis : {selected_action}")
        print(f"Video Path        : {file_path}")
        print("=" * 60)

        # Run analyzer
        if selected_action == "batting":
            result = analyze_batting(file_path)
        else:
            result = analyze_bowling(file_path)

        print("\nAnalysis Result")
        print(result)

        # Save results
        analysis.type = selected_action
        analysis.status = "complete"
        analysis.score = result.get("score", 0)
        analysis.confidence = result.get("confidence", 0)
        analysis.summary = result.get("summary", "")
        analysis.strengths = result.get("strengths", [])
        analysis.weaknesses = result.get("weaknesses", [])
        analysis.recommended_drills = result.get(
            "recommended_drills",
            [],
        )
        analysis.metrics = result.get("metrics", {})

        # AI Coach Feedback
        analysis.coaching_feedback = generate_local_feedback(
            analysis_type=selected_action,
            score=analysis.score,
            strengths=analysis.strengths,
            weaknesses=analysis.weaknesses,
            drills=analysis.recommended_drills,
        )

        # Save to MongoDB
        await analysis.save()

        print("\nAnalysis Saved Successfully")

        return analysis_to_out(
            analysis=analysis,
            result=result,
        )

    except Exception as e:
        analysis.status = "failed"
        analysis.summary = str(e)

        await analysis.save()

        print("\nAnalysis Failed")
        print(e)

        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Analysis failed: {str(e)}",
        )


# ==========================================================
# Get User Analysis History
# ==========================================================

@router.get("/history", response_model=list[AnalysisOut])
async def get_history(
    current_user: User = Depends(get_current_user),
):
    analyses = (
        await Analysis.find(
            Analysis.user_id == current_user.id
        )
        .sort(-Analysis.created_at)
        .to_list()
    )

    return [
        analysis_to_out(item)
        for item in analyses
    ]


# ==========================================================
# Get Single Analysis
# ==========================================================

@router.get("/{analysis_id}", response_model=AnalysisOut)
async def get_analysis(
    analysis_id: str,
    current_user: User = Depends(get_current_user),
):
    try:
        object_id = PydanticObjectId(analysis_id)
    except Exception:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid analysis ID",
        )

    analysis = await Analysis.get(object_id)

    if analysis is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Analysis not found",
        )

    if analysis.user_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="You are not authorized to access this analysis.",
        )

    return analysis_to_out(analysis)
