from fastapi import APIRouter, HTTPException, Query

from app.services.geocoding_service import search_location

router = APIRouter(
    prefix="/api/v1/location",
    tags=["Location"],
)


@router.get("")
async def get_location(
    name: str = Query(
        ...,
        min_length=2,
        description="City, district, village or postal code",
    ),
    country_code: str | None = Query(
        default=None,
        description="ISO country code, e.g. IN",
    ),
):
    results = await search_location(
        name,
        country_code,
    )

    if not results:
        raise HTTPException(
            status_code=404,
            detail="Location not found",
        )

    return {
        "count": len(results),
        "results": results,
    }