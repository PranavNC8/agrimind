from datetime import datetime
import calendar

from fastapi import APIRouter, HTTPException

from app.schemas.prediction import (
    PredictionRequest
)

from app.services.geocoding_service import (
    search_location
)

from app.services.weather_service import (
    get_historical_weather
)

from app.services.prediction_service import (
    predict_crop
)
from app.services.crop_service import (
    get_crop_details
)

router = APIRouter(
    prefix="/api/v1/recommend",
    tags=["Recommendation"]
)


@router.post("")
async def recommend(
    request: PredictionRequest
):
    try:
        locations = await search_location(
            request.location,
            request.country_code
        )
    except Exception as e:
        raise HTTPException(
            status_code=400,
            detail=f"Geocoding service error for location '{request.location}': {str(e)}"
        )

    if not locations:
        raise HTTPException(
            status_code=404,
            detail=f"Location '{request.location}' could not be found. Please enter a valid city or district (e.g., 'Nashik', 'Punjab', 'Des Moines')."
        )

    lat = locations[0]["latitude"]
    lon = locations[0]["longitude"]

    # Calculate last year's same month dynamically
    today = datetime.now()
    year = today.year - 1
    month = request.month if request.month is not None else today.month

    last_day = calendar.monthrange(year, month)[1]
    start_date = f"{year}-{month:02d}-01"
    end_date = f"{year}-{month:02d}-{last_day:02d}"

    # Fetch historical climate averages instead of current weather
    hist_weather = await get_historical_weather(
        lat,
        lon,
        start_date,
        end_date
    )

    daily = hist_weather.get("daily", {})

    # Filter out None values in case of missing data
    temps = [t for t in daily.get("temperature_2m_mean", []) if t is not None]
    humidities = [h for h in daily.get("relative_humidity_2m_mean", []) if h is not None]
    precips = [p for p in daily.get("precipitation_sum", []) if p is not None]

    temperature = sum(temps) / len(temps) if temps else 22.0
    humidity = sum(humidities) / len(humidities) if humidities else 80.0
    rainfall = sum(precips) if precips else 100.0

    prediction = predict_crop(
        N=request.N,
        P=request.P,
        K=request.K,
        temperature=temperature,
        humidity=humidity,
        ph=request.ph,
        rainfall=rainfall
    )

    recommendations = []
    for item in prediction["recommendations"]:
        crop_details = get_crop_details(item["crop"])
        if crop_details is not None:
            item.update(crop_details)
        recommendations.append(item)

    return {
        "location": request.location,

        "weather": {
            "temperature": round(temperature, 2),
            "humidity": round(humidity, 2),
            "rainfall": round(rainfall, 2)
        },

        "recommendations": recommendations
    }

