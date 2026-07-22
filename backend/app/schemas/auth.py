from typing import Optional

from pydantic import BaseModel, EmailStr


class RegisterRequest(BaseModel):
    name: str
    email: EmailStr
    password: str
    playingRole: Optional[str] = None
    skillLevel: Optional[str] = None


class LoginRequest(BaseModel):
    email: EmailStr
    password: str


class ProfileUpdateRequest(BaseModel):
    name: Optional[str] = None
    playingRole: Optional[str] = None
    skillLevel: Optional[str] = None


class UserOut(BaseModel):
    id: str
    name: str
    email: EmailStr
    playingRole: Optional[str] = None
    skillLevel: Optional[str] = None


class AuthResponse(BaseModel):
    token: str
    user: UserOut
