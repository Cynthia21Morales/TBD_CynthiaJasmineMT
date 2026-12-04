from typing import Optional
from sqlmodel import SQLModel, Field

class ProductoBase(SQLModel):
    nombre: str = Field(min_length=2, max_length=100)
    descripcion: str = Field(default="", max_length=250)
    precio: float = Field(ge=0)
    stock: int = Field(ge=0)

class Producto(ProductoBase, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)

class ProductoCreate(ProductoBase):
    pass

class ProductoUpdate(ProductoBase):
    pass

class ProductoRead(ProductoBase):
    id: int
