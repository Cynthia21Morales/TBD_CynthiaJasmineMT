require('dotenv/config');
const express = require('express');
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();
const app = express();
app.use(express.json());

// Traduce los errores de Prisma a respuestas HTTP
const handle = (fn) => async (req, res) => {
  try {
    await fn(req, res);
  } catch (e) {
    if (e.code === 'P2002') return res.status(409).json({ error: 'El email ya existe' });
    if (e.code === 'P2025') return res.status(404).json({ error: 'Registro no encontrado' });
    console.error(e);
    res.status(500).json({ error: 'Error del servidor' });
  }
};

// INSERTAR
app.post('/users', handle(async (req, res) => {
  const { name, email } = req.body;
  if (!name || !email) return res.status(400).json({ error: 'name y email son obligatorios' });
  res.status(201).json(await prisma.user.create({ data: { name, email } }));
}));

// CONSULTAR TODOS
app.get('/users', handle(async (req, res) => {
  res.json(await prisma.user.findMany());
}));

// CONSULTAR UNO
app.get('/users/:id', handle(async (req, res) => {
  const user = await prisma.user.findUnique({ where: { id: Number(req.params.id) } });
  if (!user) return res.status(404).json({ error: 'Registro no encontrado' });
  res.json(user);
}));

// ACTUALIZAR
app.put('/users/:id', handle(async (req, res) => {
  const { name, email } = req.body;
  res.json(await prisma.user.update({ where: { id: Number(req.params.id) }, data: { name, email } }));
}));

// ELIMINAR
app.delete('/users/:id', handle(async (req, res) => {
  await prisma.user.delete({ where: { id: Number(req.params.id) } });
  res.json({ mensaje: 'Usuario eliminado' });
}));

app.listen(3000, () => console.log('API en http://localhost:3000'));