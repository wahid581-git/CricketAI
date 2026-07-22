def generate_local_feedback(
    analysis_type: str,
    score: int,
    strengths: list,
    weaknesses: list,
    drills: list,
) -> str:
    """
    Generate coaching feedback based on batting or bowling analysis.
    """

    # Performance level
    if score >= 85:
        level = "Excellent"
    elif score >= 70:
        level = "Advanced"
    elif score >= 55:
        level = "Intermediate"
    else:
        level = "Beginner"

    # Introduction based on analysis type
    if analysis_type.lower() == "batting":
        if score >= 85:
            intro = (
                "Excellent batting technique. Your balance, timing, and shot execution "
                "are impressive. Continue refining your skills against different bowling styles."
            )
        elif score >= 70:
            intro = (
                "Good batting performance. Your fundamentals are solid, but improving "
                "footwork and shot selection will make you more consistent."
            )
        elif score >= 55:
            intro = (
                "Your batting shows promise. Focus on improving timing, balance, and "
                "bat swing to play more confidently."
            )
        else:
            intro = (
                "Your batting fundamentals need improvement. Work on balance, "
                "footwork, and proper bat swing before attempting aggressive shots."
            )

    else:  # Bowling
        if score >= 85:
            intro = (
                "Excellent bowling action. Your rhythm, release point, and follow-through "
                "are well coordinated. Keep maintaining your consistency."
            )
        elif score >= 70:
            intro = (
                "Good bowling performance. Your action is stable, but improving your "
                "release point and follow-through can increase accuracy and pace."
            )
        elif score >= 55:
            intro = (
                "Your bowling action is developing well. Focus on improving your run-up "
                "rhythm and release point to become more consistent."
            )
        else:
            intro = (
                "Your bowling fundamentals need improvement. Practice a smooth run-up, "
                "balanced action, and proper follow-through before increasing speed."
            )

    feedback = []

    feedback.append(f"Performance Level: {level}")
    feedback.append("")
    feedback.append(intro)
    feedback.append("")

    # Strengths
    if strengths:
        feedback.append("Strengths:")
        for strength in strengths:
            feedback.append(f"• {strength}")
        feedback.append("")

    # Weaknesses
    if weaknesses:
        feedback.append("Areas to Improve:")
        for weakness in weaknesses:
            feedback.append(f"• {weakness}")
        feedback.append("")

    # Drills
    if drills:
        feedback.append("Recommended Drills:")
        for drill in drills:
            feedback.append(f"• {drill}")
        feedback.append("")

    # Closing message
    if analysis_type.lower() == "batting":
        closing = (
            "Keep practicing regularly. Consistent batting drills and match practice "
            "will improve your confidence and shot execution."
        )
    else:
        closing = (
            "Keep practicing regularly. Consistent bowling drills will improve your "
            "accuracy, rhythm, and overall effectiveness."
        )

    feedback.append(closing)

    return "\n".join(feedback)
