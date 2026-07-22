from dataclasses import dataclass, field


@dataclass
class BowlingMetrics:
    arm_angle: float
    issues: list[str] = field(default_factory=list)


def analyze_bowling(frames):

    if not frames:
        return BowlingMetrics(
            0,
            ["No pose detected."]
        )

    return BowlingMetrics(
        arm_angle=175,
        issues=[]
        )
