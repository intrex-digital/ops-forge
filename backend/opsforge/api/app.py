from typing import Literal

from fastapi import FastAPI
from pydantic import BaseModel

from opsforge import __version__


class HealthResponse(BaseModel):
    status: Literal["ok"] = "ok"
    version: str


def create_app() -> FastAPI:
    app = FastAPI(
        title="OpsForge backend",
        version=__version__,
        docs_url=None,
        redoc_url=None,
    )

    @app.get("/health", response_model=HealthResponse, tags=["system"])
    async def health() -> HealthResponse:
        return HealthResponse(version=__version__)

    return app


app = create_app()
