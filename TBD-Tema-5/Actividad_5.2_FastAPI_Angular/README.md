# Actividad 5.2 - AsisControl FastAPI + Angular

Requisitos: Python 3.10+, Node.js 20.11+ y npm.

## Backend
En una terminal:
```powershell
cd backend
py -m venv .venv
.\.venv\Scripts\Activate.ps1
py -m pip install -r requirements.txt
py -m uvicorn app.main:app --reload
```
API: http://127.0.0.1:8000 | Swagger: http://127.0.0.1:8000/docs

Si PowerShell no permite activar el entorno, ejecuta `py -m pip install -r requirements.txt` y luego `py -m uvicorn app.main:app --reload`.

## Frontend
En otra terminal:
```powershell
cd frontend
npm.cmd install
npm.cmd start
```
Angular: http://localhost:4200

La base SQLite se crea automáticamente. No se incluyen node_modules, entornos virtuales ni bases de datos generadas.
