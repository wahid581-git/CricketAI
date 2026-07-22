from dataclasses import asdict


def score_for(analysis_type, metrics):

    score = 100

    # Elbow
    if hasattr(metrics, "avg_right_elbow_angle"):
        if metrics.avg_right_elbow_angle < 160:
            score -= 12

    if hasattr(metrics, "avg_left_elbow_angle"):
        if metrics.avg_left_elbow_angle < 160:
            score -= 8

    # Knee
    if hasattr(metrics, "avg_right_knee_angle"):
        if metrics.avg_right_knee_angle > 170:
            score -= 8

    if hasattr(metrics, "avg_left_knee_angle"):
        if metrics.avg_left_knee_angle > 170:
            score -= 8

    # Head stability
    if hasattr(metrics, "head_stability"):
        if metrics.head_stability > 0.05:
            score -= 15

    score = max(40, min(100, score))

    return round(score)
