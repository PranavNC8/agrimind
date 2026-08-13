from pydantic import BaseModel, Field


class PredictionRequest(BaseModel):
    location: str
    country_code: str = "IN"

    N: float = Field(..., ge=0)
    P: float = Field(..., ge=0)
    K: float = Field(..., ge=0)

    ph: float = Field(..., ge=0)
    month: int | None = Field(None, ge=1, le=12)



class PredictionResponse(BaseModel):
    crop: str
    confidence: float