from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from app.modelos import Tag
from app.repositories.tag_repository import crear_tag


class TagDuplicadoError(Exception):
    pass


def registrar_tag(db: Session, nombre: str) -> Tag:
    try:
        with db.begin():
            tag = crear_tag(db, nombre)
    except IntegrityError as error:
        if getattr(error.orig, "sqlstate", None) == "23505":
            raise TagDuplicadoError(nombre) from error
        raise

    db.refresh(tag)
    return tag
