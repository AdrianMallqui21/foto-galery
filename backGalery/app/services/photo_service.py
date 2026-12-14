from io import BytesIO
from PIL import Image

from sqlalchemy.orm import Session

from app.modelos import Photo
from app.repositories.photo_repository import crear_foto, eliminar_foto
from app.services.cloudinary_client import subir_imagen


def es_imagen_admitida(contenido: bytes) -> bool:
    try:
        with Image.open(BytesIO(contenido), formats=("JPEG", "PNG")) as imagen:
            imagen.verify()
    except (OSError, SyntaxError, Image.DecompressionBombError):
        return False

    return True


def subir_y_guardar_foto(db: Session, contenido: bytes) -> Photo:
    resultado = subir_imagen(contenido)

    with db.begin():
        foto = crear_foto(db, resultado["public_id"], resultado["secure_url"])

    db.refresh(foto)
    return foto


def FotoOTagNoEncontradoError(Exception):
    pass


def borrar_foto(db: Session, photo_id: int) -> None:
    with db.begin():
        if not eliminar_foto(db, photo_id):
            raise FotoOTagNoEncontradoError(photo_id)
