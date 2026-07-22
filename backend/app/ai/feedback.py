from app.ai.batting_analyzer import BattingMetrics


def generate_feedback(metrics: BattingMetrics):

    strengths = []
    weaknesses = []
    drills = []

    if metrics.head_stability <= 0.05:
        strengths.append("Excellent head stability.")

    if metrics.avg_right_elbow_angle >= 160:
        strengths.append("Right elbow position is good.")

    if metrics.avg_left_elbow_angle >= 160:
        strengths.append("Left elbow remains well aligned.")

    if metrics.avg_right_knee_angle < 170:
        strengths.append("Good front leg bend.")

    # Weaknesses
    if metrics.avg_right_elbow_angle < 160:
        weaknesses.append("Right elbow drops before impact.")
        drills.append("Shadow Batting")

    if metrics.avg_left_elbow_angle < 160:
        weaknesses.append("Left elbow collapses.")
        drills.append("High Elbow Drill")

    if metrics.avg_right_knee_angle > 170:
        weaknesses.append("Front knee remains too straight.")
        drills.append("Front Foot Drive Drill")

    if metrics.head_stability > 0.05:
        weaknesses.append("Head movement is excessive.")
        drills.append("Mirror Batting Practice")

    if not strengths:
        strengths.append("Body posture is consistent.")

    if not drills:
        drills.append("Continue regular net practice.")

    return {
        "strengths": strengths,
        "weaknesses": weaknesses,
        "recommended_drills": list(set(drills))
    }
