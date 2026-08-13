from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.routes import location
from app.api.routes import weather
from app.api.routes import recommend

app = FastAPI(
    title="AgriMind API",
    version="1.0.0",
    description="AI-powered crop recommendation backend",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


app.include_router(location.router)
app.include_router(weather.router)
app.include_router(recommend.router)


@app.get("/health", tags=["Health"])
async def health():
    return {
        "status": "healthy",
        "service": "AgriMind API",
    }