# Actividad 6.1 — API Python FastAPI consumida desde Angular

Proyecto académico listo para ejecutar localmente. Incluye:
- Backend REST con Python, FastAPI y SQLite.
- Operaciones CRUD de productos: listar, consultar por ID, registrar, actualizar y eliminar.
- Documentación automática de la API con Swagger.
- Frontend Angular que consume los endpoints mediante HttpClient.
- Configuración CORS para permitir la comunicación entre Angular y FastAPI.

## Requisitos

- Python 3.10 o superior.
- Node.js 20.19+ o 22.12+.
- npm (se instala junto con Node.js).

## 1. Ejecutar el backend FastAPI

Abre una terminal en la carpeta `backend`:

### Windows PowerShell

```powershell
py -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
pip install -r requirements.txt
python -m uvicorn app.main:app --reload
```

Si PowerShell bloquea la activación del entorno, puedes ejecutar sin activarlo:

```powershell
py -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe -m uvicorn app.main:app --reload
```

La API queda disponible en:
- API: http://127.0.0.1:8000
- Swagger: http://127.0.0.1:8000/docs

La base de datos `inventario.db` se crea automáticamente al iniciar FastAPI.

## 2. Ejecutar el frontend Angular

Abre otra terminal en la carpeta `frontend`:

```powershell
npm install
npm start
```

Abre en el navegador:
- http://localhost:4200

**Importante:** mantén abiertas las dos terminales: una para FastAPI y otra para Angular.

## 3. Probar la aplicación

Desde la interfaz Angular puedes:
1. Registrar un producto con nombre, descripción, precio y stock.
2. Consultar el listado de productos.
3. Editar un producto existente.
4. Eliminar un producto con confirmación.
5. Actualizar el listado manualmente.

También puedes probar los endpoints desde Swagger (`/docs`).

## 4. Subir el proyecto a GitHub

Desde la carpeta raíz `Actividad_6.1_FastAPI_Angular`:

```powershell
git init
git add .
git commit -m "Actividad 6.1 FastAPI y Angular"
git branch -M main
git remote add origin https://github.com/USUARIO/REPOSITORIO.git
git push -u origin main
```

Cambia la URL de ejemplo por la dirección real de tu repositorio. El archivo `.gitignore` excluye el entorno virtual, `node_modules`, la base de datos local y archivos temporales.

## Estructura

```text
Actividad_6.1_FastAPI_Angular/
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── database.py
│   │   ├── main.py
│   │   └── models.py
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── app.component.html
│   │   │   ├── app.component.ts
│   │   │   └── producto.service.ts
│   │   ├── index.html
│   │   ├── main.ts
│   │   └── styles.css
│   ├── angular.json
│   ├── package.json
│   ├── tsconfig.app.json
│   └── tsconfig.json
├── .gitignore
└── README.md
```
