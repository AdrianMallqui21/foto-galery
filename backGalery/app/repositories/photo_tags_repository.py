from sqlalchemy.dialects.postgresql import insert
from sqlalchemy.orm import Session

from app.modelos import Photo, PhotoTag, Tag


def existe_foto(db: Session, photo_id: int) -> bool:
    return db.get(Photo, photo_id) is not None


def existe_tag(db: Session, tag_id: int) -> bool:
    return db.get(Tag, tag_id) is not None


def insertar_relacion(db: Session, photo_id: int, tag_id: int) -> bool:
    tabla = PhotoTag.__table__
    consulta = (
        insert(tabla)
        .values(photo_id=photo_id, tag_id=tag_id)
        .on_conflict_do_nothing(index_elements=["photo_id", "tag_id"])
        .returning(tabla.c.photo_id)
    )
    return db.scalar(consulta) is not None
