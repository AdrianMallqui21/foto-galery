from sqlalchemy import select
from sqlalchemy.orm import Session

from app.modelos import Photo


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
