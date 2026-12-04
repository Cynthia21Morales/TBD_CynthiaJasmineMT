# Actividad 4.2 – AsisControl con Node.js, Express, Prisma, PostgreSQL y Vue.js

Proyecto de práctica independiente que implementa una API REST con Node.js + Express, Prisma ORM y PostgreSQL, consumida desde una interfaz Vue 3.

## Requisitos
- Node.js 20 o superior (recomendado Node.js 22 LTS).
- PostgreSQL 14 o superior.
- Un editor como Visual Studio Code.
- Navegador web.

## Estructura
- `backend/`: API REST y acceso a PostgreSQL mediante Prisma.
- `frontend/`: aplicación Vue 3 que consume la API.
- No se incluyen `node_modules` ni archivos generados: se descargan automáticamente con `npm install`.

## 1. Crear la base de datos
En PostgreSQL (por ejemplo, desde DBeaver), crea una base de datos llamada:

`asiscontrol_node`

## 2. Configurar y ejecutar el backend
Abre una terminal en la carpeta `backend`:

```bash
npm install
```

Copia `.env.example` y crea un archivo `.env`. Ajusta usuario, contraseña, host y puerto de PostgreSQL:

```env
DATABASE_URL="postgresql://postgres:TU_PASSWORD@localhost:5432/asiscontrol_node?schema=public"
PORT=3000
```

En Windows puedes copiarlo con:
```powershell
copy .env.example .env
```

Crea las tablas y genera el cliente Prisma:
```bash
npx prisma migrate dev --name init
npx prisma generate
```

Carga los registros de ejemplo:
```bash
npm run db:seed
```

Inicia la API:
```bash
npm run dev
```

La API quedará disponible en `http://localhost:3000`.
Prueba `http://localhost:3000/api/health` para verificar que responde.

## 3. Ejecutar el frontend Vue
Abre otra terminal en la carpeta `frontend`:

```bash
npm install
```

Crea `.env` copiando `.env.example` (si cambiaste la URL de la API, actualízala):
```powershell
copy .env.example .env
```

Inicia Vue:
```bash
npm run dev
```

Abre la dirección que muestre Vite, normalmente `http://localhost:5173`.

## 4. Endpoints principales

| Método | Ruta | Acción |
|---|---|---|
| GET | `/api/docentes` | Listar docentes |
| POST | `/api/docentes` | Registrar docente |
| GET | `/api/docentes/:id` | Consultar docente |
| PUT | `/api/docentes/:id` | Actualizar docente |
| DELETE | `/api/docentes/:id` | Eliminar docente |
| GET/POST | `/api/materias` | Listar / registrar materias |
| GET/PUT/DELETE | `/api/materias/:id` | Consultar / actualizar / eliminar materia |
| GET/POST | `/api/horarios` | Listar / registrar horarios |
| GET/PUT/DELETE | `/api/horarios/:id` | Consultar / actualizar / eliminar horario |
| GET/POST | `/api/asistencias` | Listar / registrar asistencias |
| GET/PUT/DELETE | `/api/asistencias/:id` | Consultar / actualizar / eliminar asistencia |

## 5. Ejemplo de datos JSON

Registrar docente:
```json
{
  "nombre": "Laura Méndez",
  "correo": "laura@escuela.edu"
}
```

Registrar materia:
```json
{
  "nombre": "Bases de Datos",
  "clave": "BD-101"
}
```

Registrar horario:
```json
{
  "docenteId": 1,
  "materiaId": 1,
  "dia": "Lunes",
  "horaEntrada": "08:00",
  "horaSalida": "10:00"
}
```

Registrar asistencia:
```json
{
  "docenteId": 1,
  "estado": "PRESENTE"
}
```

## Notas
- El backend y el frontend deben permanecer ejecutándose en terminales separadas.
- La primera ejecución requiere conexión a internet para descargar dependencias.
- No subas el archivo `.env` a GitHub: contiene las credenciales de tu base de datos.
- Si cambias el esquema de Prisma, crea una nueva migración con `npx prisma migrate dev --name nombre_cambio`.
