require('dotenv').config();
const prisma = require('../src/prisma');

async function main() {
  await prisma.asistencia.deleteMany();
  await prisma.horario.deleteMany();
  await prisma.materia.deleteMany();
  await prisma.docente.deleteMany();

  const d1 = await prisma.docente.create({ data: { nombre: 'Carlos Hernández', correo: 'carlos@asiscontrol.mx' } });
  const d2 = await prisma.docente.create({ data: { nombre: 'María Fernanda López', correo: 'maria@asiscontrol.mx' } });
  const d3 = await prisma.docente.create({ data: { nombre: 'José Antonio Ramírez', correo: 'jose@asiscontrol.mx' } });

  const m1 = await prisma.materia.create({ data: { nombre: 'Bases de Datos', clave: 'BD-101' } });
  const m2 = await prisma.materia.create({ data: { nombre: 'Programación', clave: 'PR-102' } });
  const m3 = await prisma.materia.create({ data: { nombre: 'Redes de Computadoras', clave: 'RC-103' } });

  await prisma.horario.createMany({ data: [
    { docenteId: d1.id, materiaId: m1.id, dia: 'Lunes', horaEntrada: '08:00', horaSalida: '10:00' },
    { docenteId: d2.id, materiaId: m2.id, dia: 'Martes', horaEntrada: '10:00', horaSalida: '12:00' },
    { docenteId: d3.id, materiaId: m3.id, dia: 'Miércoles', horaEntrada: '08:00', horaSalida: '10:00' }
  ]});
  await prisma.asistencia.createMany({ data: [
    { docenteId: d1.id, estado: 'PRESENTE' },
    { docenteId: d2.id, estado: 'RETARDO' }
  ]});
  console.log('Datos de ejemplo insertados.');
}
main().catch(e => { console.error(e); process.exit(1); }).finally(async () => prisma.$disconnect());
