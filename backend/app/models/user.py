from typing import Optional

from beanie import Document, Indexed
from pydantic import EmailStr


class User(Document):
    name: str
    email: Indexed(EmailStr, unique=True)
    hashed_password: str
    playing_role: Optional[str] = None
    skill_level: Optional[str] = None

    class Settings:
        name = "users"
