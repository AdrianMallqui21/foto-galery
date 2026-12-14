from sqlalchemy import select
from sqlalchemy.orm import Session

from app.modelos import Tag


def listar_tags(db: Session) -> list[Tag]:
    consulta = select(Tag).order_by(Tag.name)
    return list(db.scalars(consulta))


def crear_tag(db: Session, nombre: str) -> Tag:
    tag = Tag(name=nombre)
    db.add(tag)
    return tag
