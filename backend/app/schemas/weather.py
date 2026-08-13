from pydantic import BaseModel


class WeatherResponse(BaseModel):
    latitude: float
    longitude: float
    timezone: str

    current: dict
    daily: dict