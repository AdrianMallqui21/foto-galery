from sqlalchemy import select, delete
from sqlalchemy.orm import Session

from app.modelos import Photo, PhotoTag


def listar_fotos(db: Session) -> list[Photo]:
    query = select(Photo).order_by(Photo.id)
    return list(db.scalars(query))


def crear_foto(db: Session, public_id: str, secure_url: str) -> Photo:
    foto = Photo(
        cloudinary_public_id=public_id,
        secure_url=secure_url,
    )
    db.add(foto)
    return foto


def eliminar_foto(db: Session, foto_id: int) -> bool:
    foto = db.get(Photo, foto_id, with_for_update=True)
    if foto is None:
        return False

    db.execute(delete(PhotoTag).where(PhotoTag.photo_id == foto_id))
    db.delete(foto)
    return True
