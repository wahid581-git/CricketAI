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

LEFT_ELBOW = mp_pose.PoseLandmark.LEFT_ELBOW.value
RIGHT_ELBOW = mp_pose.PoseLandmark.RIGHT_ELBOW.value

LEFT_WRIST = mp_pose.PoseLandmark.LEFT_WRIST.value
RIGHT_WRIST = mp_pose.PoseLandmark.RIGHT_WRIST.value

LEFT_HIP = mp_pose.PoseLandmark.LEFT_HIP.value
RIGHT_HIP = mp_pose.PoseLandmark.RIGHT_HIP.value

LEFT_KNEE = mp_pose.PoseLandmark.LEFT_KNEE.value
RIGHT_KNEE = mp_pose.PoseLandmark.RIGHT_KNEE.value

LEFT_ANKLE = mp_pose.PoseLandmark.LEFT_ANKLE.value
RIGHT_ANKLE = mp_pose.PoseLandmark.RIGHT_ANKLE.value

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


# -----------------------------
# Extract Bowling Metrics
# -----------------------------

def extract_bowling_metrics(video_path):

    cap = cv2.VideoCapture(video_path)

    arm_angles = []
    shoulder_widths = []
    hip_widths = []
    knee_angles = []
    head_positions = []
    wrist_heights = []

    frame_count = 0

    while True:

        ret, frame = cap.read()

        if not ret:
            break

        frame_count += 1

        rgb = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)

        results = pose.process(rgb)

        if not results.pose_landmarks:
            continue

        lm = results.pose_landmarks.landmark

        ls = lm[LEFT_SHOULDER]
        rs = lm[RIGHT_SHOULDER]

        re = lm[RIGHT_ELBOW]
        rw = lm[RIGHT_WRIST]

        lh = lm[LEFT_HIP]
        rh = lm[RIGHT_HIP]

        lk = lm[LEFT_KNEE]
        rk = lm[RIGHT_KNEE]

        la = lm[LEFT_ANKLE]
        ra = lm[RIGHT_ANKLE]

        nose = lm[NOSE]

        arm_angles.append(
            calculate_angle(rs, re, rw)
        )

        shoulder_widths.append(
            distance(ls, rs)
        )

        hip_widths.append(
            distance(lh, rh)
        )

        knee_angles.append(
            (
                calculate_angle(lh, lk, la)
                + calculate_angle(rh, rk, ra)
            ) / 2
        )

        head_positions.append(nose.y)
        wrist_heights.append(rw.y)

    cap.release()

    if frame_count == 0:
        return {
            "run_up": 50,
            "balance": 50,
            "release_point": 50,
            "bowling_arm": 50,
            "hip_rotation": 50,
            "follow_through": 50,
        }

    arm_avg = np.mean(arm_angles)
    shoulder_avg = np.mean(shoulder_widths)
    hip_avg = np.mean(hip_widths)
    knee_avg = np.mean(knee_angles)
    head_std = np.std(head_positions)
    wrist_avg = np.mean(wrist_heights)

    metrics = {

        "run_up": max(
            0,
            min(
                100,
                int(100 - head_std * 450)
            )
        ),

        "balance": max(
            0,
            min(
                100,
                int((shoulder_avg / hip_avg) * 80)
            )
        ),

        "release_point": max(
            0,
            min(
                100,
                int((1 - wrist_avg) * 100)
            )
        ),

        "bowling_arm": max(
            0,
            min(
                100,
                int((arm_avg / 180) * 100)
            )
        ),

        "hip_rotation": max(
            0,
            min(
                100,
                int((hip_avg / shoulder_avg) * 100)
            )
        ),

        "follow_through": max(
            0,
            min(
                100,
                int((knee_avg / 180) * 100)
            )
        ),
    }

    return metrics


# -----------------------------
# Main Function
# -----------------------------

# -----------------------------
# Bowling Confidence
# -----------------------------

def calculate_bowling_confidence(metrics):
    """
    Calculate confidence that the uploaded video
    contains a bowling action.
    """

    confidence = (
        metrics["run_up"] * 0.25 +
        metrics["balance"] * 0.15 +
        metrics["release_point"] * 0.20 +
        metrics["bowling_arm"] * 0.20 +
        metrics["hip_rotation"] * 0.10 +
        metrics["follow_through"] * 0.10
    ) / 100

    return round(confidence, 2)

# -----------------------------
# Main Function
# -----------------------------

def analyze_bowling(video_path):
    metrics = extract_bowling_metrics(video_path)

    analysis = generate_analysis(
        metrics,
        "bowling",
    )

    analysis["metrics"] = metrics
    analysis["confidence"] = calculate_bowling_confidence(metrics)

    print("\n===== BOWLING ANALYSIS =====")
    print(analysis)

    return analysis
