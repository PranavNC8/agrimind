import httpx

from app.core.config import settings


async def search_location(
    location: str,
    country_code: str | None = None,
):
    params = {
        "name": location,
        "count": 5,
        "language": "en",
        "format": "json",
    }

    if country_code:
        params["countryCode"] = country_code.upper()

    async with httpx.AsyncClient(timeout=10.0) as client:
        response = await client.get(
            settings.geocoding_url,
            params=params,
        )

    response.raise_for_status()

    data = response.json()

    return data.get("results", [])