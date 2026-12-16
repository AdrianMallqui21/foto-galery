from fastapi import APIRouter, FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers.photos import router as photos_router
from app.routers.tags import router as tags_router
from app.routers.photo_tags import router as pho_tag_router

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:4200"],
    allow_methods=["GET", "POST", "PUT", "DELETE"],
)
api_router = APIRouter(prefix="/api")


@api_router.get("/health")
def health():
    return {"status": "ok"}


api_router.include_router(photos_router)
api_router.include_router(tags_router)
api_router.include_router(pho_tag_router)
app.include_router(api_router)
