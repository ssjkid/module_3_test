from fastapi import APIRouter
from app.api.v1.endpoints import health

api_router = APIRouter()

# Include health check endpoint
api_router.include_router(health.router, tags=["health"])

# Additional routers will be added in Phase 2
# api_router.include_router(logs.router, prefix="/logs", tags=["logs"])
