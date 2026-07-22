from motor.motor_asyncio import AsyncIOMotorClient
from beanie import init_beanie

from app.config import settings
from app.models.user import User
from app.models.analysis import Analysis
from app.models.practice import PracticePlan

_client: AsyncIOMotorClient | None = None


async def connect_to_mongo():
    global _client

    _client = AsyncIOMotorClient(settings.mongo_uri)

    database = _client[settings.mongo_db_name]

    await init_beanie(
        database=database,
        document_models=[
            User,
            Analysis,
            PracticePlan,
        ],
    )


async def close_mongo_connection():
    global _client

    if _client is not None:
        _client.close()
