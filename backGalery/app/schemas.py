from pydantic import BaseModel, ConfigDict
from pydantic import Field  # Agrégalo a tus imports existentes.


class TagResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    name: str


class TagCreate(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)

    name: str = Field(min_length=1)


class PhotoResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    secure_url: str
    tags: list[TagResponse]
