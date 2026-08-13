import httpx

from app.core.config import settings


async def get_weather(
    latitude: float,
    longitude: float,
    forecast_days: int = 7,
):
    params = {
        "latitude": latitude,
        "longitude": longitude,

        "current": ",".join([
            "temperature_2m",
            "relative_humidity_2m",
            "precipitation",
            "rain",
        ]),

        "daily": ",".join([
            "temperature_2m_max",
            "temperature_2m_min",
            "precipitation_sum",
            "rain_sum",
            "precipitation_probability_max",
        ]),

        "forecast_days": forecast_days,
        "timezone": "auto",
    }

    async with httpx.AsyncClient(timeout=10.0) as client:
        response = await client.get(
            settings.weather_url,
            params=params,
        )

    response.raise_for_status()

    return response.json()


async def get_historical_weather(
    latitude: float,
    longitude: float,
    start_date: str,
    end_date: str,
):
    params = {
        "latitude": latitude,
        "longitude": longitude,
        "start_date": start_date,
        "end_date": end_date,
        "daily": ",".join([
            "temperature_2m_mean",
            "relative_humidity_2m_mean",
            "precipitation_sum",
        ]),
        "timezone": "auto",
    }

    async with httpx.AsyncClient(timeout=10.0) as client:
        response = await client.get(
            "https://archive-api.open-meteo.com/v1/archive",
            params=params,
        )

    response.raise_for_status()

    return response.json()