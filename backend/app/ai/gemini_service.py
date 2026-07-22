from google import genai

from app.config import settings

client = genai.Client(api_key=settings.gemini_api_key)


def generate_coaching_feedback(
    score: int,
    strengths: list[str],
    weaknesses: list[str],
    drills: list[str],
    metrics: dict,
) -> str:
    prompt = f"""
You are an ICC Level-3 Cricket Coach.

Analyze the player's batting technique.

Score: {score}/100

Strengths:
{strengths}

Weaknesses:
{weaknesses}

Recommended Drills:
{drills}

Metrics:
{metrics}

Write a professional coaching report with:
1. Overall Performance
2. Strengths
3. Technical Mistakes
4. Improvement Plan
5. Daily Practice Routine
6. Motivation

Maximum 250 words.
"""

    try:
        response = client.models.generate_content(
            model="gemini-flash-latest",
            contents=prompt,
        )

        return response.text

    except Exception as e:
        print(f"Gemini Error: {e}")

        return None
