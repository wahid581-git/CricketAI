import json
import re

from google import genai
from google.genai import types

from app.config import settings

client = genai.Client(api_key=settings.gemini_api_key)


# -----------------------------
# Prompt Builders
# -----------------------------

def build_batting_prompt(metrics: dict) -> str:
    return f"""
You are an ICC Level-3 Cricket Coach analyzing a player's BATTING technique
from pose-estimation metrics extracted from their practice video.

Metrics (0-100 scale, higher is better):
- Head stability: {metrics.get("head_stability")}
- Balance: {metrics.get("balance")}
- Footwork: {metrics.get("footwork")}
- Bat swing: {metrics.get("bat_swing")}
- Follow-through: {metrics.get("follow_through")}
- Timing: {metrics.get("timing")}

Respond with ONLY valid JSON (no markdown, no code fences) in exactly this shape:

{{
  "score": <int 0-100>,
  "summary": "<one sentence overview>",
  "strengths": ["<strength1>", "<strength2>"],
  "weaknesses": ["<weakness1>", "<weakness2>"],
  "recommended_drills": ["<drill1>", "<drill2>"]
}}
"""


def build_bowling_prompt(metrics: dict) -> str:
    return f"""
You are an ICC Level-3 Cricket Coach analyzing a player's BOWLING technique
from pose-estimation metrics extracted from their practice video.

Metrics (0-100 scale, higher is better):
- Run-up: {metrics.get("run_up")}
- Balance: {metrics.get("balance")}
- Release point: {metrics.get("release_point")}
- Bowling arm: {metrics.get("bowling_arm")}
- Hip rotation: {metrics.get("hip_rotation")}
- Follow-through: {metrics.get("follow_through")}

Respond with ONLY valid JSON (no markdown, no code fences) in exactly this shape:

{{
  "score": <int 0-100>,
  "summary": "<one sentence overview>",
  "strengths": ["<strength1>", "<strength2>"],
  "weaknesses": ["<weakness1>", "<weakness2>"],
  "recommended_drills": ["<drill1>", "<drill2>"]
}}
"""


# -----------------------------
# Parse Gemini Response
# -----------------------------

def extract_json(text: str) -> dict:
    cleaned = text.strip()

    cleaned = re.sub(r"^```(?:json)?\s*", "", cleaned)
    cleaned = re.sub(r"\s*```$", "", cleaned)

    try:
        return json.loads(cleaned)

    except json.JSONDecodeError:

        match = re.search(
            r"\{.*\}",
            cleaned,
            re.DOTALL,
        )

        if match:
            return json.loads(match.group(0))

        raise ValueError(
            f"Could not parse Gemini JSON:\n{text}"
        )


# -----------------------------
# Generate AI Analysis
# -----------------------------

def generate_analysis(
    metrics: dict,
    analysis_type: str,
):

    analysis_type = analysis_type.lower()

    if analysis_type == "batting":
        prompt = build_batting_prompt(metrics)

    elif analysis_type == "bowling":
        prompt = build_bowling_prompt(metrics)

    else:
        raise ValueError("Invalid analysis type")

    try:

        response = client.models.generate_content(
            model="models/gemini-2.5-flash",
            contents=prompt,
            config=types.GenerateContentConfig(
                temperature=0.4,
                max_output_tokens=2048,
            ),
        )

        if response.text:
            return extract_json(response.text)

    except Exception as e:

        print("Gemini Error:", e)

    # ------------------------------------------------
    # Local Fallback (runs if Gemini fails)
    # ------------------------------------------------

    score = int(sum(metrics.values()) / len(metrics))

    if analysis_type == "batting":

        strengths = []
        weaknesses = []
        drills = []

        if metrics["head_stability"] >= 70:
            strengths.append("Good head stability")
        else:
            weaknesses.append("Keep your head still")
            drills.append("Shadow batting in front of a mirror")

        if metrics["balance"] >= 70:
            strengths.append("Balanced stance")
        else:
            weaknesses.append("Improve balance")
            drills.append("Single-leg balance drill")

        if metrics["footwork"] >= 70:
            strengths.append("Good footwork")
        else:
            weaknesses.append("Improve footwork")
            drills.append("Cone footwork drill")

        if metrics["bat_swing"] >= 70:
            strengths.append("Smooth bat swing")
        else:
            weaknesses.append("Improve bat swing")
            drills.append("Shadow batting")

        if not strengths:
            strengths.append("Good effort")

        if not weaknesses:
            weaknesses.append("Minor technical improvements")

        if not drills:
            drills.append("Practice shadow batting daily")

        return {
            "score": score,
            "summary": "Local batting analysis completed successfully.",
            "strengths": strengths,
            "weaknesses": weaknesses,
            "recommended_drills": drills,
        }

    return {
        "score": score,
        "summary": "Local bowling analysis completed successfully.",
        "strengths": [
            "Consistent bowling action",
        ],
        "weaknesses": [
            "Improve rhythm and follow-through",
        ],
        "recommended_drills": [
            "Run-up drill",
            "Target bowling drill",
        ],
    }
