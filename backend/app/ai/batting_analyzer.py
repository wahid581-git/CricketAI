from dataclasses import dataclass, field

from app.ai.metrics import extract_all_metrics


@dataclass
class BattingMetrics:
    avg_right_elbow_angle: float
    avg_left_elbow_angle: float
    avg_right_knee_angle: float
    avg_left_knee_angle: float
    head_stability: float
    issues: list[str] = field(default_factory=list)


def analyze_batting(frames):

    if not frames:
        return BattingMetrics(
            0,
            0,
            0,
            0,
            0,
            ["No pose detected."]
        )

    metrics = extract_all_metrics(frames)

    avg_right_elbow = sum(
        m.right_elbow_angle for m in metrics
    ) / len(metrics)

    avg_left_elbow = sum(
        m.left_elbow_angle for m in metrics
    ) / len(metrics)

    avg_right_knee = sum(
        m.right_knee_angle for m in metrics
    ) / len(metrics)

    avg_left_knee = sum(
        m.left_knee_angle for m in metrics
    ) / len(metrics)

    head_positions = [
        m.head_y
        for m in metrics
    ]

    head_stability = (
        max(head_positions)
        - min(head_positions)
    )

    issues = []

    if avg_right_elbow < 150:
        issues.append(
            "Right elbow is dropping before impact."
        )

    if avg_left_elbow < 150:
        issues.append(
            "Left elbow is collapsing."
        )

    if avg_right_knee > 170:
        issues.append(
            "Right knee remains too straight."
        )

    if avg_left_knee > 170:
        issues.append(
            "Left knee remains too straight."
        )

    if head_stability > 0.05:
        issues.append(
            "Head movement is excessive during the shot."
        )

    return BattingMetrics(
        avg_right_elbow_angle=round(avg_right_elbow, 1),
        avg_left_elbow_angle=round(avg_left_elbow, 1),
        avg_right_knee_angle=round(avg_right_knee, 1),
        avg_left_knee_angle=round(avg_left_knee, 1),
        head_stability=round(head_stability, 3),
        issues=issues,
    )
