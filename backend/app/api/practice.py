from typing import Literal

from fastapi import APIRouter, Depends, HTTPException, status

from app.models.user import User
from app.schemas.practice import PlanItemOut, ToggleItemRequest
from app.services.auth_service import get_current_user
from app.services.practice_service import get_or_create_plan

router = APIRouter()

PlanPeriod = Literal["daily", "weekly", "monthly"]


@router.get("/{period}", response_model=list[PlanItemOut])
async def get_plan(period: PlanPeriod, current_user: User = Depends(get_current_user)):
    plan = await get_or_create_plan(current_user.id)
    return getattr(plan, period)


@router.patch("/{period}/{item_id}", response_model=PlanItemOut)
async def toggle_plan_item(
    period: PlanPeriod,
    item_id: str,
    payload: ToggleItemRequest,
    current_user: User = Depends(get_current_user),
):
    plan = await get_or_create_plan(current_user.id)
    items = getattr(plan, period)

    for item in items:
        if item.id == item_id:
            item.done = payload.done
            await plan.save()
            return item

    raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Plan item not found.")
