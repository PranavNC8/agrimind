from pydantic import BaseModel, Field


class LocationResponse(BaseModel):
    name: str
    country: str
    country_code: str | None = None
    region: str | None = None
    latitude: float
    longitude: float
    elevation: float | None = None