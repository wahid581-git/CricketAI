from dataclasses import asdict

from app.ai.video_processor import load_video
from app.ai.pose_detector import detect_landmarks

from app.ai.batting_analyzer import analyze_batting
from app.ai.bowling_analyzer import analyze_bowling

from app.ai.scoring import score_for
from app.ai.prompt_generator import build_coaching_prompt
from app.ai.feedback import generate_feedback


def analyze(video_path: str, analysis_type: str = "Batting"):

    # Validate and load the video
    load_video(video_path)

    # Detect pose landmarks
    frames = detect_landmarks(video_path)

    # Analyze technique
    if analysis_type.lower() == "bowling":
        metrics = analyze_bowling(frames)
    else:
        metrics = analyze_batting(frames)

    # Calculate score
    score = score_for(
        analysis_type,
        metrics,
    )

    # Convert metrics dataclass to dictionary
    metrics_dict = asdict(metrics)

    issues = metrics_dict.pop("issues")

    # Generate strengths, weaknesses and drills
    feedback = generate_feedback(metrics)

    # Generate coaching prompt (for Gemini later)
    coaching_prompt = build_coaching_prompt(
        analysis_type=analysis_type,
        score=score,
        issues=issues,
        metrics=metrics_dict,
    )

    # Summary
    if issues:
        summary = issues[0]
    else:
        summary = "Technique looks good overall."

    return {
        "score": score,
        "summary": summary,

        "strengths": feedback["strengths"],
        "weaknesses": feedback["weaknesses"],
        "recommended_drills": feedback["recommended_drills"],

        "issues": issues,
        "metrics": metrics_dict,
        "coaching_prompt": coaching_prompt,
    }
