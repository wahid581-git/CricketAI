from dataclasses import dataclass

from app.ai.geometry import calculate_angle
from app.ai.pose_detector import PoseFrame


@dataclass
class FrameMetrics:
    right_elbow_angle: float
    left_elbow_angle: float
    right_knee_angle: float
    left_knee_angle: float
    head_x: float
    head_y: float
    shoulder_width: float


def extract_metrics(frame: PoseFrame) -> FrameMetrics:
    """
    Extract useful body metrics from one MediaPipe frame.
    """

    lm = frame.landmarks

    # -------- Right Arm --------
    right_shoulder = lm[12]
    right_elbow = lm[14]
    right_wrist = lm[16]

    right_elbow_angle = calculate_angle(
        right_shoulder,
        right_elbow,
        right_wrist,
    )

    # -------- Left Arm --------
    left_shoulder = lm[11]
    left_elbow = lm[13]
    left_wrist = lm[15]

    left_elbow_angle = calculate_angle(
        left_shoulder,
        left_elbow,
        left_wrist,
    )

    # -------- Right Leg --------
    right_hip = lm[24]
    right_knee = lm[26]
    right_ankle = lm[28]

    right_knee_angle = calculate_angle(
        right_hip,
        right_knee,
        right_ankle,
    )

    # -------- Left Leg --------
    left_hip = lm[23]
    left_knee = lm[25]
    left_ankle = lm[27]

    left_knee_angle = calculate_angle(
        left_hip,
        left_knee,
        left_ankle,
    )

    # -------- Head --------
    nose = lm[0]

    head_x = nose[0]
    head_y = nose[1]

    # -------- Shoulder Width --------
    shoulder_width = abs(
        right_shoulder[0] - left_shoulder[0]
    )

    return FrameMetrics(
        right_elbow_angle=right_elbow_angle,
        left_elbow_angle=left_elbow_angle,
        right_knee_angle=right_knee_angle,
        left_knee_angle=left_knee_angle,
        head_x=head_x,
        head_y=head_y,
        shoulder_width=shoulder_width,
    )


def extract_all_metrics(frames: list[PoseFrame]) -> list[FrameMetrics]:
    """
    Extract metrics from every detected frame.
    """

    return [
        extract_metrics(frame)
        for frame in frames
    ]
