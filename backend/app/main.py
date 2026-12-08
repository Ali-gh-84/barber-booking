
from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy import text
from sqlalchemy.orm import Session
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import settings
from app.api.deps import get_db
from app.api.endpoints.auth import router as auth_router
from app.api.endpoints.services import router as services_router
from app.api.endpoints.barber import router as barbers_router
from app.api.endpoints.working_hours import router as working_hour_router
from app.api.endpoints.days_off import router as day_off_router
from app.api.endpoints.bookings import router as bookings_router

app = FastAPI(
    title=settings.PROJECT_NAME,
    description="BarberBook - Barber Appointment Booking System",
    version="1.0.0",
    debug=settings.DEBUG,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(
    auth_router,
    prefix=settings.API_V1_PREFIX,
)

app.include_router(
    services_router,
    prefix=settings.API_V1_PREFIX,
)

app.include_router(
    barbers_router,
    prefix=settings.API_V1_PREFIX,
)

app.include_router(
    working_hour_router,
    prefix=settings.API_V1_PREFIX,
)

app.include_router(
    day_off_router,
    prefix=settings.API_V1_PREFIX,
)

app.include_router(
    bookings_router,
    prefix=settings.API_V1_PREFIX,
)

@app.get("/")
def root():
    return {
        "message": "Welcome to BarberBook API go to /docs for API documentation.",
        "status": "running",
    }


@app.get("/health")
def health_check(db: Session = Depends(get_db)):
    try:
        db.execute(text("SELECT 1"))

        return {
            "status": "healthy",
            "database": "connected",
        }

    except Exception as e:
        raise HTTPException(
            status_code=503,
            detail="Database connection failed",
        ) from e
