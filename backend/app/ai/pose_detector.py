
from dataclasses import dataclass
import cv2
import mediapipe as mp

mp_pose = mp.solutions.pose


@dataclass
class PoseFrame:
    frame_index: int
    landmarks: list


def detect_landmarks(video_path: str, sample_every_n: int = 5):
    pose = mp_pose.Pose(
        static_image_mode=False,
        model_complexity=1,
        min_detection_confidence=0.5,
        min_tracking_confidence=0.5,
    )

    cap = cv2.VideoCapture(video_path)

    frames = []
    frame_index = 0

    while cap.isOpened():
        success, frame = cap.read()

        if not success:
            break

        if frame_index % sample_every_n == 0:
            rgb = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)

            result = pose.process(rgb)

            if result.pose_landmarks:
                landmarks = [
                    (lm.x, lm.y, lm.z)
                    for lm in result.pose_landmarks.landmark
                ]

                frames.append(
                    PoseFrame(
                        frame_index=frame_index,
                        landmarks=landmarks,
                    )
                )

        frame_index += 1

    cap.release()
    pose.close()

    return frames
