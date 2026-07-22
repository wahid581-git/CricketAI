"""
Builds the prompt sent to an LLM (e.g. via the Anthropic API) to turn
raw metrics + flagged issues into the natural-language summary shown
in AIRecommendation.jsx and used by the AI Coach chatbot.

This module only builds the prompt text — it doesn't call any LLM API
itself. TODO: wire the output of build_coaching_prompt() into an actual
API call once that integration is in place.
"""


def build_coaching_prompt(
    analysis_type: str,
    score: int,
    issues: list[str],
    metrics: dict,
) -> str:
    metrics_lines = "\n".join(f"- {key}: {value}" for key, value in metrics.items())
    issues_lines = "\n".join(f"- {issue}" for issue in issues) if issues else "- No major issues detected."

    return f"""You are a cricket coach reviewing a player's {analysis_type.lower()} technique from video analysis.

Skill score: {score}/100

Metrics:
{metrics_lines}

Detected issues:
{issues_lines}

Write a short, encouraging coaching summary (2-3 sentences) that:
1. Names the single most important thing to work on first.
2. Suggests one concrete drill to address it.
3. Avoids jargon a beginner wouldn't understand.
"""


def build_chat_context(analysis_type: str, score: int, issues: list[str]) -> str:
    """
    Shorter context string for the AI Coach chatbot, so follow-up
    questions ("why did I get this score?") have the analysis handy
    without repeating the full prompt above.
    """
    issues_summary = "; ".join(issues) if issues else "no major issues detected"
    return (
        f"Player's most recent {analysis_type.lower()} analysis scored {score}/100. "
        f"Issues flagged: {issues_summary}."
    )

