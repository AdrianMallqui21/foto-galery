from typing import Annotated

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.db import get_db
from app.repositories.photo_repository import listar_fotos
from app.schemas import PhotoResponse

router = APIRouter(tags=["photos"])


@router.get("/photos", response_model=list[PhotoResponse])
def get_photos(db: Annotated[Session, Depends(get_db)]):
    return listar_fotos(db)
