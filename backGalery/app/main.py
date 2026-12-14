from fastapi import APIRouter, FastAPI

from app.routers.photos import router as photos_router

app = FastAPI()
api_router = APIRouter(prefix="/api")


@api_router.get("/health")
def health():
    return {"status": "ok"}


api_router.include_router(photos_router)
app.include_router(api_router)
