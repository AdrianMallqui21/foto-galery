from sqlalchemy import select, delete
from sqlalchemy.orm import Session

from app.modelos import Tag, PhotoTag


def listar_tags(db: Session) -> list[Tag]:
    consulta = select(Tag).order_by(Tag.name)
    return list(db.scalars(consulta))


def crear_tag(db: Session, nombre: str) -> Tag:
    tag = Tag(name=nombre)
    db.add(tag)
    return tag


def eliminar_tag(db: Session, tag_id: int) -> bool:
    tag = db.get(Tag, tag_id, with_for_update=True)
    if tag is None:
        return False

    db.execute(delete(PhotoTag).where(PhotoTag.tag_id == tag_id))
    db.delete(tag)
    return True
