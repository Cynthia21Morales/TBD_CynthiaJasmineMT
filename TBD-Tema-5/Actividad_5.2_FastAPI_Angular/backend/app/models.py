from sqlalchemy import Column, Integer, String, ForeignKey
from .database import Base
class Docente(Base):
    __tablename__="docentes"
    id=Column(Integer, primary_key=True, index=True)
    nombre=Column(String(120), nullable=False)
    correo=Column(String(150), nullable=False, unique=True)
    telefono=Column(String(30))
class Materia(Base):
    __tablename__="materias"
    id=Column(Integer, primary_key=True, index=True)
    nombre=Column(String(120), nullable=False)
    clave=Column(String(30), nullable=False, unique=True)
    creditos=Column(Integer, nullable=False, default=1)
class Horario(Base):
    __tablename__="horarios"
    id=Column(Integer, primary_key=True, index=True)
    materia_id=Column(Integer, ForeignKey("materias.id"), nullable=False)
    docente_id=Column(Integer, ForeignKey("docentes.id"), nullable=False)
    dia=Column(String(20), nullable=False)
    hora_inicio=Column(String(10), nullable=False)
    hora_fin=Column(String(10), nullable=False)
    aula=Column(String(30))
class Asistencia(Base):
    __tablename__="asistencias"
    id=Column(Integer, primary_key=True, index=True)
    alumno=Column(String(120), nullable=False)
    materia_id=Column(Integer, ForeignKey("materias.id"), nullable=False)
    fecha=Column(String(20), nullable=False)
    estado=Column(String(20), nullable=False, default="Presente")
