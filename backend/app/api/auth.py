from fastapi import APIRouter, Depends, HTTPException, status

from app.models.user import User
from app.schemas.auth import (
    RegisterRequest,
    LoginRequest,
    ProfileUpdateRequest,
    UserOut,
    AuthResponse,
)
from app.services.auth_service import (
    hash_password,
    verify_password,
    create_access_token,
    get_current_user,
)

router = APIRouter()


def user_to_out(user: User) -> UserOut:
    return UserOut(
        id=str(user.id),
        name=user.name,
        email=user.email,
        playingRole=user.playing_role,
        skillLevel=user.skill_level,
    )


@router.post("/register", response_model=AuthResponse)
async def register(payload: RegisterRequest):
    existing = await User.find_one(User.email == payload.email)
    if existing is not None:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Email is already registered.")

    user = User(
        name=payload.name,
        email=payload.email,
        hashed_password=hash_password(payload.password),
        playing_role=payload.playingRole,
        skill_level=payload.skillLevel,
    )
    await user.insert()

    token = create_access_token(user.id)
    return AuthResponse(token=token, user=user_to_out(user))


@router.post("/login", response_model=AuthResponse)
async def login(payload: LoginRequest):
    user = await User.find_one(User.email == payload.email)
    if user is None or not verify_password(payload.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password.",
        )

    token = create_access_token(user.id)
    return AuthResponse(token=token, user=user_to_out(user))


@router.get("/me", response_model=UserOut)
async def get_me(current_user: User = Depends(get_current_user)):
    return user_to_out(current_user)


@router.patch("/profile", response_model=UserOut)
async def update_profile(payload: ProfileUpdateRequest, current_user: User = Depends(get_current_user)):
    updates = payload.model_dump(exclude_unset=True)

    if "name" in updates:
        current_user.name = updates["name"]
    if "playingRole" in updates:
        current_user.playing_role = updates["playingRole"]
    if "skillLevel" in updates:
        current_user.skill_level = updates["skillLevel"]

    await current_user.save()
    return user_to_out(current_user)
