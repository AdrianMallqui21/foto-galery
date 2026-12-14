from sqlalchemy.orm import Session

from app.repositories.photo_tags_repository import (
    existe_foto,
    existe_tag,
    insertar_relacion,
)


class FotoOTagNoExisteError(Exception):
    pass


def asignar_tag(db: Session, photo_id: int, tag_id: int) -> bool:
    with db.begin():
        if not existe_foto(db, photo_id):
            raise FotoOTagNoExisteError("La foto no existe.")

        if not existe_tag(db, tag_id):
            raise FotoOTagNoExisteError("La etiqueta no existe.")

        return insertar_relacion(db, photo_id, tag_id)
