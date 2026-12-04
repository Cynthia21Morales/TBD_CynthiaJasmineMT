from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from .database import Base, engine, get_db
from . import models as m, schemas as s
Base.metadata.create_all(bind=engine)
app=FastAPI(title="AsisControl API - FastAPI", description="API REST de docentes, materias, horarios y asistencias", version="1.0.0")
app.add_middleware(CORSMiddleware, allow_origins=["http://localhost:4200","http://127.0.0.1:4200"], allow_credentials=True, allow_methods=["*"], allow_headers=["*"])
@app.get("/")
def inicio(): return {"mensaje":"API AsisControl con FastAPI funcionando","documentacion":"/docs"}
@app.get("/api/health")
def health(): return {"estado":"activo"}
def registrar(ruta, modelo, entrada, salida):
    def listar(db:Session=Depends(get_db)): return db.query(modelo).order_by(modelo.id.desc()).all()
    def obtener(id:int, db:Session=Depends(get_db)):
        obj=db.query(modelo).filter(modelo.id==id).first()
        if not obj: raise HTTPException(404,"Registro no encontrado")
        return obj
    def crear(datos:entrada, db:Session=Depends(get_db)):
        obj=modelo(**datos.model_dump()); db.add(obj)
        try: db.commit(); db.refresh(obj); return obj
        except Exception:
            db.rollback(); raise HTTPException(400,"No se pudo guardar. Verifica duplicados y relaciones.")
    def editar(id:int, datos:entrada, db:Session=Depends(get_db)):
        obj=db.query(modelo).filter(modelo.id==id).first()
        if not obj: raise HTTPException(404,"Registro no encontrado")
        for k,v in datos.model_dump().items(): setattr(obj,k,v)
        try: db.commit(); db.refresh(obj); return obj
        except Exception:
            db.rollback(); raise HTTPException(400,"No se pudo actualizar. Verifica los datos.")
    def borrar(id:int, db:Session=Depends(get_db)):
        obj=db.query(modelo).filter(modelo.id==id).first()
        if not obj: raise HTTPException(404,"Registro no encontrado")
        db.delete(obj)
        try: db.commit(); return {"mensaje":"Registro eliminado correctamente"}
        except Exception:
            db.rollback(); raise HTTPException(400,"No se puede eliminar: existen registros relacionados.")
    for f,n in [(listar,"listar_"+ruta),(obtener,"obtener_"+ruta),(crear,"crear_"+ruta),(editar,"editar_"+ruta),(borrar,"borrar_"+ruta)]: f.__name__=n
    app.add_api_route("/api/"+ruta,listar,methods=["GET"],response_model=list[salida],tags=[ruta])
    app.add_api_route("/api/"+ruta+"/{id}",obtener,methods=["GET"],response_model=salida,tags=[ruta])
    app.add_api_route("/api/"+ruta,crear,methods=["POST"],response_model=salida,tags=[ruta])
    app.add_api_route("/api/"+ruta+"/{id}",editar,methods=["PUT"],response_model=salida,tags=[ruta])
    app.add_api_route("/api/"+ruta+"/{id}",borrar,methods=["DELETE"],tags=[ruta])
registrar("docentes",m.Docente,s.DocenteIn,s.DocenteOut)
registrar("materias",m.Materia,s.MateriaIn,s.MateriaOut)
registrar("horarios",m.Horario,s.HorarioIn,s.HorarioOut)
registrar("asistencias",m.Asistencia,s.AsistenciaIn,s.AsistenciaOut)
