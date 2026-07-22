from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import settings
from app.database import connect_to_mongo, close_mongo_connection
from app.api import auth, video, practice, dashboard


@asynccontextmanager
async def lifespan(app: FastAPI):
    await connect_to_mongo()
    yield
    await close_mongo_connection()


app = FastAPI(
    title="CricketAI API",
    description="Backend for AI-powered cricket coaching: video analysis, practice planning, and progress tracking.",
    version="0.1.0",
    lifespan=lifespan,
)

# ==========================
# CORS Configuration
# ==========================
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ==========================
# API Routers
# ==========================
app.include_router(auth.router, prefix="/api/auth", tags=["auth"])
app.include_router(video.router, prefix="/api/video", tags=["video"])
app.include_router(practice.router, prefix="/api/practice", tags=["practice"])
app.include_router(dashboard.router, prefix="/api/dashboard", tags=["dashboard"])


# ==========================
# Health Check
# ==========================
@app.get("/api/health", tags=["health"])
def health_check():
    return {
        "status": "ok",
        "service": "cricketai-api",
    }


@app.get("/", tags=["health"])
def root():
    return {
        "message": "CricketAI API is running. See /docs for endpoints."
    }
