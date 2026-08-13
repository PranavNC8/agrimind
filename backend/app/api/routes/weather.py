from fastapi import APIRouter, Query

from app.services.weather_service import get_weather

router = APIRouter(
    prefix="/api/v1/weather",
    tags=["Weather"],
)


@router.get("")
async def weather(
    latitude: float = Query(..., ge=-90, le=90),
    longitude: float = Query(..., ge=-180, le=180),
    forecast_days: int = Query(
        default=7,
        ge=1,
        le=16,
    ),
):
    return await get_weather(
        latitude,
        longitude,
        forecast_days,
    )