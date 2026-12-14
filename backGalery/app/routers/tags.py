from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.db import get_db
from app.repositories.tag_repository import listar_tags
from app.services.tag_service import registrar_tag, TagDuplicadoError

from app.schemas import TagResponse, TagCreate

router = APIRouter(tags=["tags"])


@router.get("/tags", response_model=list[TagResponse])
def get_tags(db: Annotated[Session, Depends(get_db)]):
    return listar_tags(db)


@router.post("/tag", response_model=TagResponse, status_code=201)
def post_tag(datos: TagCreate, db: Annotated[Session, Depends(get_db)]):
    try:
        return registrar_tag(db, datos.name)
    except TagDuplicadoError as error:
        raise HTTPException(
            status_code=409, detail="Ya existe una etiqueta con ese nombre."
        ) from error
