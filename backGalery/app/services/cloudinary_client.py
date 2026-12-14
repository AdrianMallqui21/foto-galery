from io import BytesIO
from pathlib import Path

from dotenv import load_dotenv

load_dotenv(Path(__file__).resolve().parents[2] / ".env")


def subir_imagen(contenido: bytes) -> dict[str, str]:
    from cloudinary.uploader import upload

    with BytesIO(contenido) as archivo:
        archivo.name = "foto"
        resultado = upload(
            archivo,
            resource_type="image",
            asset_folder="fotogaleria-cloud",
        )

    return {
        "public_id": resultado["public_id"],
        "secure_url": resultado["secure_url"],
    }
