import cv2
import math
import mediapipe as mp
import numpy as np

from app.services.gemini_service import generate_analysis

# -----------------------------
# MediaPipe Initialization
# -----------------------------

mp_pose = mp.solutions.pose

pose = mp_pose.Pose(
    static_image_mode=False,
    model_complexity=1,
    smooth_landmarks=True,
    min_detection_confidence=0.5,
    min_tracking_confidence=0.5,
)

# -----------------------------
# Landmark IDs
# -----------------------------

LEFT_SHOULDER = mp_pose.PoseLandmark.LEFT_SHOULDER.value
RIGHT_SHOULDER = mp_pose.PoseLandmark.RIGHT_SHOULDER.value

LEFT_HIP = mp_pose.PoseLandmark.LEFT_HIP.value
RIGHT_HIP = mp_pose.PoseLandmark.RIGHT_HIP.value

LEFT_KNEE = mp_pose.PoseLandmark.LEFT_KNEE.value
RIGHT_KNEE = mp_pose.PoseLandmark.RIGHT_KNEE.value

LEFT_ANKLE = mp_pose.PoseLandmark.LEFT_ANKLE.value
RIGHT_ANKLE = mp_pose.PoseLandmark.RIGHT_ANKLE.value

LEFT_WRIST = mp_pose.PoseLandmark.LEFT_WRIST.value
RIGHT_WRIST = mp_pose.PoseLandmark.RIGHT_WRIST.value

NOSE = mp_pose.PoseLandmark.NOSE.value


# -----------------------------
# Utility Functions
# -----------------------------

def distance(a, b):
    return math.sqrt(
        (a.x - b.x) ** 2 +
        (a.y - b.y) ** 2
    )


def calculate_angle(a, b, c):
    a = np.array([a.x, a.y])
    b = np.array([b.x, b.y])
    c = np.array([c.x, c.y])

    radians = (
        np.arctan2(c[1] - b[1], c[0] - b[0])
        - np.arctan2(a[1] - b[1], a[0] - b[0])
    )

    angle = np.abs(radians * 180 / np.pi)

    if angle > 180:
        angle = 360 - angle

    return angle


def midpoint(a, b):
    return (
        (a.x + b.x) / 2,
        (a.y + b.y) / 2,
    )


# -----------------------------
# Extract Batting Metrics
# -----------------------------

def extract_batting_metrics(video_path):

    cap = cv2.VideoCapture(video_path)

    head_positions = []
    shoulder_widths = []
    hip_widths = []
    wrist_distances = []
    knee_angles = []

    frame_count = 0

    while True:

        ret, frame = cap.read()

        if not ret:
            break

        frame_count += 1

        rgb = cv2.cvtColor(
            frame,
            cv2.COLOR_BGR2RGB
        )

        results = pose.process(rgb)

        if not results.pose_landmarks:
            continue

        lm = results.pose_landmarks.landmark

        left_shoulder = lm[LEFT_SHOULDER]
        right_shoulder = lm[RIGHT_SHOULDER]

        left_hip = lm[LEFT_HIP]
        right_hip = lm[RIGHT_HIP]

        left_knee = lm[LEFT_KNEE]
        right_knee = lm[RIGHT_KNEE]

        left_ankle = lm[LEFT_ANKLE]
        right_ankle = lm[RIGHT_ANKLE]

        left_wrist = lm[LEFT_WRIST]
        right_wrist = lm[RIGHT_WRIST]

        nose = lm[NOSE]

        head_positions.append(nose.y)

        shoulder_widths.append(
            distance(left_shoulder, right_shoulder)
        )

        hip_widths.append(
            distance(left_hip, right_hip)
        )

        wrist_distances.append(
            distance(left_wrist, right_wrist)
        )

        left_angle = calculate_angle(
            left_hip,
            left_knee,
            left_ankle,
        )

        right_angle = calculate_angle(
            right_hip,
            right_knee,
            right_ankle,
        )

        knee_angles.append(
            (left_angle + right_angle) / 2
        )

    cap.release()

    if frame_count == 0:
        return {
            "head_stability": 50,
            "balance": 50,
            "footwork": 50,
            "bat_swing": 50,
            "follow_through": 50,
            "timing": 50,
        }

    head_variation = np.std(head_positions)
    shoulder_avg = np.mean(shoulder_widths)
    hip_avg = np.mean(hip_widths)
    wrist_avg = np.mean(wrist_distances)
    knee_avg = np.mean(knee_angles)

    metrics = {

        "head_stability": max(
            0,
            min(
                100,
                int(100 - head_variation * 500)
            )
        ),

        "balance": max(
            0,
            min(
                100,
                int((shoulder_avg / hip_avg) * 80)
            )
        ),

        "footwork": max(
            0,
            min(
                100,
                int((knee_avg / 180) * 100)
            )
        ),

        "bat_swing": max(
            0,
            min(
                100,
                int(wrist_avg * 350)
            )
        ),

        "follow_through": 80,

        "timing": 82,
    }

    return metrics


# -----------------------------
# Main Function
# -----------------------------

def calculate_batting_confidence(metrics):
    """
    Calculate confidence that the uploaded video is a batting action.
    """

    confidence = (
        metrics["head_stability"] * 0.20 +
        metrics["balance"] * 0.15 +
        metrics["footwork"] * 0.20 +
        metrics["bat_swing"] * 0.20 +
        metrics["follow_through"] * 0.10 +
        metrics["timing"] * 0.15
    ) / 100

    return round(confidence, 2)

def analyze_batting(video_path):
    metrics = extract_batting_metrics(video_path)

    analysis = generate_analysis(
        metrics,
        "batting",
    )

    analysis["metrics"] = metrics
    analysis["confidence"] = calculate_batting_confidence(metrics)

    print("\n===== BATTING ANALYSIS =====")
    print(analysis)

    return analysis
