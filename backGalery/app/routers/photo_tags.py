from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException, Response
from sqlalchemy.orm import Session

from app.db import get_db
from app.services.photo_tags_service import FotoOTagNoExisteError, asignar_tag

router = APIRouter(tags=["photo-tags"])


@router.put(
    "/photo/{photo_id}/tags/{tag_id}",
    status_code=201,
    response_class=Response,
    responses={
        204: {"description": "La etiqueta ya estaba asignada"},
        404: {"description": "La foto o la etiqueta no existe"},
    },
)
def put_photo_tag(
    photo_id: int,
    tag_id: int,
    db: Annotated[Session, Depends(get_db)],
) -> Response:
    try:
        creada = asignar_tag(db, photo_id, tag_id)
    except FotoOTagNoExisteError as error:
        raise HTTPException(status_code=404, detail=str(error)) from error

    return Response(status_code=201 if creada else 204)
