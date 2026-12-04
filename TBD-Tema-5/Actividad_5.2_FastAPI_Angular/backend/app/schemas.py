from pydantic import BaseModel, ConfigDict
from typing import Optional
class Out(BaseModel):
    model_config=ConfigDict(from_attributes=True)
class DocenteIn(BaseModel):
    nombre:str
    correo:str
    telefono:Optional[str]=None
class DocenteOut(DocenteIn, Out): id:int
class MateriaIn(BaseModel):
    nombre:str
    clave:str
    creditos:int=1
class MateriaOut(MateriaIn, Out): id:int
class HorarioIn(BaseModel):
    materia_id:int
    docente_id:int
    dia:str
    hora_inicio:str
    hora_fin:str
    aula:Optional[str]=None
class HorarioOut(HorarioIn, Out): id:int
class AsistenciaIn(BaseModel):
    alumno:str
    materia_id:int
    fecha:str
    estado:str="Presente"
class AsistenciaOut(AsistenciaIn, Out): id:int
