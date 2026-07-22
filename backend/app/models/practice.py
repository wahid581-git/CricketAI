from beanie import Document, PydanticObjectId
from pydantic import BaseModel


class PlanItem(BaseModel):
    id: str
    label: str
    done: bool = False


class PracticePlan(Document):
    user_id: PydanticObjectId
    daily: list[PlanItem] = []
    weekly: list[PlanItem] = []
    monthly: list[PlanItem] = []

    class Settings:
        name = "practice_plans"


def default_plan_items() -> dict[str, list[PlanItem]]:
    return {
        "daily": [
            PlanItem(id="d1", label="10 mins front-elbow drill"),
            PlanItem(id="d2", label="Shadow batting, 3 sets"),
        ],
        "weekly": [
            PlanItem(id="w1", label="2x video analysis uploads"),
            PlanItem(id="w2", label="Bowling run-up consistency drill"),
        ],
        "monthly": [
            PlanItem(id="m1", label="Raise skill score by 5 points"),
        ],
    }
