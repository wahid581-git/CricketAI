"""
Video processing using OpenCV.
"""

import hashlib
from dataclasses import dataclass
import cv2


@dataclass
class VideoInfo:
    path: str
    duration_seconds: float
    frame_count: int
    fps: float
    seed: int


def _seed_from_path(path: str) -> int:
    digest = hashlib.sha256(path.encode()).hexdigest()
    return int(digest[:8], 16)


def load_video(path: str) -> VideoInfo:
    """
    Read video metadata using OpenCV.
    """

    cap = cv2.VideoCapture(path)

    if not cap.isOpened():
        raise ValueError(f"Unable to open video: {path}")

    fps = cap.get(cv2.CAP_PROP_FPS)

    if fps <= 0:
        fps = 30.0

    frame_count = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
    duration = frame_count / fps

    cap.release()

    return VideoInfo(
        path=path,
        duration_seconds=duration,
        frame_count=frame_count,
        fps=fps,
        seed=_seed_from_path(path),
    )


def sample_frame_indices(
    video: VideoInfo,
    sample_every_n: int = 5
):
    return list(range(0, video.frame_count, sample_every_n))
