from beanie import PydanticObjectId

from app.models.practice import PracticePlan, default_plan_items


async def get_or_create_plan(user_id: PydanticObjectId) -> PracticePlan:
    plan = await PracticePlan.find_one(PracticePlan.user_id == user_id)
    if plan is None:
        items = default_plan_items()
        plan = PracticePlan(user_id=user_id, **items)
        await plan.insert()
    return plan
