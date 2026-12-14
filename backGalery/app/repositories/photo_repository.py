from sqlalchemy import select
from sqlalchemy.orm import Session

from app.modelos import Photo


def listar_fotos(db: Session) -> list[Photo]:
    query = select(Photo).order_by(Photo.id)
    return list(db.scalars(query))
