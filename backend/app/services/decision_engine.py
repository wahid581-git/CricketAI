from app.services.batting_analysis import analyze_batting
from app.services.bowling_analysis import analyze_bowling


def decide_analysis(video_path: str):

    batting = analyze_batting(video_path)
    bowling = analyze_bowling(video_path)

    batting_confidence = batting.get("confidence", 0)
    bowling_confidence = bowling.get("confidence", 0)

    print("\n========== CONFIDENCE ==========")
    print(f"Batting Confidence : {batting_confidence}")
    print(f"Bowling Confidence : {bowling_confidence}")

    if batting_confidence >= bowling_confidence:
        print("Selected: BATTING")
        final = batting
        detected = "batting"
    else:
        print("Selected: BOWLING")
        final = bowling
        detected = "bowling"

    return {
        "detected_action": detected,
        "final_analysis": final,
        "batting_analysis": batting,
        "bowling_analysis": bowling,
    }
