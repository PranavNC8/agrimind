from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    app_name: str = "AgriMind API"
    app_version: str = "1.0.0"

    geocoding_url: str = (
        "https://geocoding-api.open-meteo.com/v1/search"
    )

    weather_url: str = (
        "https://api.open-meteo.com/v1/forecast"
    )

    class Config:
        env_file = ".env"


settings = Settings()