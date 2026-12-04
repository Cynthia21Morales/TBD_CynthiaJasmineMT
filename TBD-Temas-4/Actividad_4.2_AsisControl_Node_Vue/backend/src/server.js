require('dotenv').config();
const express = require('express');
const cors = require('cors');
const prisma = require('./prisma');

const app = express();
app.use(cors({ origin: ['http://localhost:5173', 'http://127.0.0.1:5173'] }));
app.use(express.json());

app.get('/api/health', async (_req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    res.json({ ok: true, message: 'API AsisControl funcionando y conectada a PostgreSQL' });
  } catch (error) {
    res.status(500).json({ ok: false, message: 'No se pudo conectar con PostgreSQL' });
  }
});

const asyncRoute = (handler) => (req, res, next) =>
  Promise.resolve(handler(req, res, next)).catch(next);

function requiredText(value, field) {
  if (typeof value !== 'string' || !value.trim()) {
    const error = new Error(`El campo ${field} es obligatorio.`);
    error.status = 400;
    throw error;
  }
  return value.trim();
}
function positiveId(value, field) {
  const id = Number(value);
  if (!Number.isInteger(id) || id <= 0) {
    const error = new Error(`${field} debe ser un identificador válido.`);
    error.status = 400;
    throw error;
  }
  return id;
}

// DOCENTES
app.get('/api/docentes', asyncRoute(async (_req, res) => {
  res.json(await prisma.docente.findMany({ orderBy: { id: 'asc' } }));
}));
app.get('/api/docentes/:id', asyncRoute(async (req, res) => {
  const item = await prisma.docente.findUnique({ where: { id: positiveId(req.params.id, 'id') } });
  if (!item) return res.status(404).json({ message: 'Docente no encontrado.' });
  res.json(item);
}));
app.post('/api/docentes', asyncRoute(async (req, res) => {
  const nombre = requiredText(req.body.nombre, 'nombre');
  const correo = req.body.correo ? String(req.body.correo).trim() : null;
  res.status(201).json(await prisma.docente.create({ data: { nombre, correo } }));
}));
app.put('/api/docentes/:id', asyncRoute(async (req, res) => {
  const id = positiveId(req.params.id, 'id');
  const data = {};
  if (req.body.nombre !== undefined) data.nombre = requiredText(req.body.nombre, 'nombre');
  if (req.body.correo !== undefined) data.correo = req.body.correo ? String(req.body.correo).trim() : null;
  res.json(await prisma.docente.update({ where: { id }, data }));
}));
app.delete('/api/docentes/:id', asyncRoute(async (req, res) => {
  await prisma.docente.delete({ where: { id: positiveId(req.params.id, 'id') } });
  res.json({ message: 'Docente eliminado correctamente.' });
}));

// MATERIAS
app.get('/api/materias', asyncRoute(async (_req, res) => {
  res.json(await prisma.materia.findMany({ orderBy: { id: 'asc' } }));
}));
app.get('/api/materias/:id', asyncRoute(async (req, res) => {
  const item = await prisma.materia.findUnique({ where: { id: positiveId(req.params.id, 'id') } });
  if (!item) return res.status(404).json({ message: 'Materia no encontrada.' });
  res.json(item);
}));
app.post('/api/materias', asyncRoute(async (req, res) => {
  const nombre = requiredText(req.body.nombre, 'nombre');
  const clave = requiredText(req.body.clave, 'clave').toUpperCase();
  res.status(201).json(await prisma.materia.create({ data: { nombre, clave } }));
}));
app.put('/api/materias/:id', asyncRoute(async (req, res) => {
  const id = positiveId(req.params.id, 'id');
  const data = {};
  if (req.body.nombre !== undefined) data.nombre = requiredText(req.body.nombre, 'nombre');
  if (req.body.clave !== undefined) data.clave = requiredText(req.body.clave, 'clave').toUpperCase();
  res.json(await prisma.materia.update({ where: { id }, data }));
}));
app.delete('/api/materias/:id', asyncRoute(async (req, res) => {
  await prisma.materia.delete({ where: { id: positiveId(req.params.id, 'id') } });
  res.json({ message: 'Materia eliminada correctamente.' });
}));

// HORARIOS
app.get('/api/horarios', asyncRoute(async (_req, res) => {
  res.json(await prisma.horario.findMany({
    include: { docente: true, materia: true }, orderBy: { id: 'asc' }
  }));
}));
app.get('/api/horarios/:id', asyncRoute(async (req, res) => {
  const item = await prisma.horario.findUnique({
    where: { id: positiveId(req.params.id, 'id') }, include: { docente: true, materia: true }
  });
  if (!item) return res.status(404).json({ message: 'Horario no encontrado.' });
  res.json(item);
}));
app.post('/api/horarios', asyncRoute(async (req, res) => {
  const data = {
    docenteId: positiveId(req.body.docenteId, 'docenteId'),
    materiaId: positiveId(req.body.materiaId, 'materiaId'),
    dia: requiredText(req.body.dia, 'dia'),
    horaEntrada: requiredText(req.body.horaEntrada, 'horaEntrada'),
    horaSalida: requiredText(req.body.horaSalida, 'horaSalida')
  };
  if (data.horaSalida <= data.horaEntrada) {
    return res.status(400).json({ message: 'La hora de salida debe ser posterior a la entrada.' });
  }
  res.status(201).json(await prisma.horario.create({ data, include: { docente: true, materia: true } }));
}));
app.put('/api/horarios/:id', asyncRoute(async (req, res) => {
  const id = positiveId(req.params.id, 'id');
  const data = {};
  for (const key of ['docenteId', 'materiaId']) if (req.body[key] !== undefined) data[key] = positiveId(req.body[key], key);
  for (const key of ['dia', 'horaEntrada', 'horaSalida']) if (req.body[key] !== undefined) data[key] = requiredText(req.body[key], key);
  res.json(await prisma.horario.update({ where: { id }, data, include: { docente: true, materia: true } }));
}));
app.delete('/api/horarios/:id', asyncRoute(async (req, res) => {
  await prisma.horario.delete({ where: { id: positiveId(req.params.id, 'id') } });
  res.json({ message: 'Horario eliminado correctamente.' });
}));

// ASISTENCIAS
app.get('/api/asistencias', asyncRoute(async (_req, res) => {
  res.json(await prisma.asistencia.findMany({
    include: { docente: true }, orderBy: { fecha: 'desc' }
  }));
}));
app.get('/api/asistencias/:id', asyncRoute(async (req, res) => {
  const item = await prisma.asistencia.findUnique({
    where: { id: positiveId(req.params.id, 'id') }, include: { docente: true }
  });
  if (!item) return res.status(404).json({ message: 'Asistencia no encontrada.' });
  res.json(item);
}));
app.post('/api/asistencias', asyncRoute(async (req, res) => {
  const docenteId = positiveId(req.body.docenteId, 'docenteId');
  const estado = req.body.estado ? requiredText(req.body.estado, 'estado').toUpperCase() : 'PRESENTE';
  res.status(201).json(await prisma.asistencia.create({
    data: { docenteId, estado }, include: { docente: true }
  }));
}));
app.put('/api/asistencias/:id', asyncRoute(async (req, res) => {
  const id = positiveId(req.params.id, 'id');
  const data = {};
  if (req.body.docenteId !== undefined) data.docenteId = positiveId(req.body.docenteId, 'docenteId');
  if (req.body.estado !== undefined) data.estado = requiredText(req.body.estado, 'estado').toUpperCase();
  res.json(await prisma.asistencia.update({ where: { id }, data, include: { docente: true } }));
}));
app.delete('/api/asistencias/:id', asyncRoute(async (req, res) => {
  await prisma.asistencia.delete({ where: { id: positiveId(req.params.id, 'id') } });
  res.json({ message: 'Asistencia eliminada correctamente.' });
}));

app.use((req, res) => res.status(404).json({ message: 'Ruta no encontrada.' }));
app.use((error, _req, res, _next) => {
  console.error(error);
  if (error.code === 'P2002') return res.status(409).json({ message: 'Ya existe un registro con ese correo o clave.' });
  if (error.code === 'P2003' || error.code === 'P2014') return res.status(409).json({ message: 'No se puede eliminar o modificar porque existen registros relacionados.' });
  if (error.code === 'P2025') return res.status(404).json({ message: 'Registro no encontrado.' });
  res.status(error.status || 500).json({ message: error.message || 'Error interno del servidor.' });
});

const PORT = process.env.PORT || 3000;
const server = app.listen(PORT, () => console.log(`API AsisControl escuchando en http://localhost:${PORT}`));
process.on('SIGINT', async () => { await prisma.$disconnect(); server.close(() => process.exit(0)); });
