from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException, UploadFile, Response
from sqlalchemy.orm import Session

from app.db import get_db
from app.repositories.photo_repository import listar_fotos
from app.schemas import PhotoResponse
from app.services.photo_service import (
    es_imagen_admitida,
    subir_y_guardar_foto,
    borrar_foto,
    FotoOTagNoEncontradoError,
)

router = APIRouter(tags=["photos"])
MAX_BYTES = 5_000_000


@router.get("/photos", response_model=list[PhotoResponse])
def get_photos(
    db: Annotated[Session, Depends(get_db)],
    tag_id: int | None = None,
):
    return listar_fotos(db, tag_id=tag_id)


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


@router.delete("/photo/{photo_id}", status_code=204, response_class=Response)
def delete_photo(
    photo_id: int,
    db: Annotated[Session, Depends(get_db)],
) -> Response:
    try:
        borrar_foto(db, photo_id)
    except FotoOTagNoEncontradoError as error:
        raise HTTPException(status_code=404, detail="La foto no existe.") from error

    return Response(status_code=204)
