from pydantic import BaseModel


class PlanItemOut(BaseModel):
    id: str
    label: str
    done: bool


class ToggleItemRequest(BaseModel):
    done: bool
