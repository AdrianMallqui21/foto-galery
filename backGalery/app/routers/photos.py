from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException, UploadFile
from sqlalchemy.orm import Session

from app.db import get_db
from app.repositories.photo_repository import listar_fotos
from app.schemas import PhotoResponse
from app.services.photo_service import es_imagen_admitida, subir_y_guardar_foto

router = APIRouter(tags=["photos"])
MAX_BYTES = 5_000_000


@router.get("/photos", response_model=list[PhotoResponse])
def get_photos(db: Annotated[Session, Depends(get_db)]):
    return listar_fotos(db)


@router.post("/photo", response_model=PhotoResponse, status_code=201)
def upload_photo(file: UploadFile, db: Annotated[Session, Depends(get_db)]):
    contenido = file.file.read(MAX_BYTES + 1)
    if len(contenido) > MAX_BYTES:
        raise HTTPException(status_code=413, detail="La foto supera el límite de 5 MB.")

    if not es_imagen_admitida(contenido):
        raise HTTPException(
            status_code=415, detail="El archivo debe ser un JPG o PNG válido."
        )

    return subir_y_guardar_foto(db, contenido)
