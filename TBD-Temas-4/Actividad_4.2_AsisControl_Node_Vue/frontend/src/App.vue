<script setup>
import { computed, onMounted, reactive, ref, watch } from 'vue'

const API = import.meta.env.VITE_API_URL || 'http://localhost:3000/api'
const secciones = [
  { key: 'docentes', label: 'Docentes', icon: '♙' },
  { key: 'materias', label: 'Materias', icon: '▤' },
  { key: 'horarios', label: 'Horarios', icon: '◷' },
  { key: 'asistencias', label: 'Asistencias', icon: '✓' }
]
const actual = ref('docentes')
const registros = ref([])
const docentes = ref([])
const materias = ref([])
const cargando = ref(false)
const modal = ref(false)
const editando = ref(false)
const guardando = ref(false)
const mensaje = ref('')
const error = ref('')
const busqueda = ref('')
const formulario = reactive({})
const titulo = computed(() => secciones.find(s => s.key === actual.value)?.label || '')
const columnas = computed(() => ({
  docentes: [{ key: 'id', label: 'ID' }, { key: 'nombre', label: 'Nombre' }, { key: 'correo', label: 'Correo' }],
  materias: [{ key: 'id', label: 'ID' }, { key: 'nombre', label: 'Materia' }, { key: 'clave', label: 'Clave' }],
  horarios: [{ key: 'id', label: 'ID' }, { key: 'docente', label: 'Docente', nested: 'nombre' }, { key: 'materia', label: 'Materia', nested: 'nombre' }, { key: 'dia', label: 'Día' }, { key: 'horaEntrada', label: 'Entrada' }, { key: 'horaSalida', label: 'Salida' }],
  asistencias: [{ key: 'id', label: 'ID' }, { key: 'docente', label: 'Docente', nested: 'nombre' }, { key: 'fecha', label: 'Fecha', date: true }, { key: 'estado', label: 'Estado' }]
})[actual.value])
const filtrados = computed(() => registros.value.filter(r => JSON.stringify(r).toLowerCase().includes(busqueda.value.toLowerCase())))

function limpiarAvisos() { mensaje.value = ''; error.value = '' }
async function peticion(ruta, opciones = {}) {
  const respuesta = await fetch(`${API}${ruta}`, {
    headers: { 'Content-Type': 'application/json' },
    ...opciones
  })
  const data = respuesta.status === 204 ? null : await respuesta.json()
  if (!respuesta.ok) throw new Error(data?.message || 'Ocurrió un error al comunicarse con la API.')
  return data
}
async function cargarAuxiliares() {
  const [d, m] = await Promise.all([peticion('/docentes'), peticion('/materias')])
  docentes.value = d
  materias.value = m
}
async function cargar() {
  cargando.value = true
  limpiarAvisos()
  try {
    const [data, d, m] = await Promise.all([
      peticion(`/${actual.value}`),
      peticion('/docentes'),
      peticion('/materias')
    ])
    registros.value = data
    docentes.value = d
    materias.value = m
  } catch (e) { error.value = e.message }
  finally { cargando.value = false }
}
watch(actual, () => { busqueda.value = ''; cargar() })
onMounted(cargar)

function abrirNuevo() {
  limpiarAvisos()
  editando.value = false
  Object.keys(formulario).forEach(k => delete formulario[k])
  if (actual.value === 'docentes') Object.assign(formulario, { nombre: '', correo: '' })
  if (actual.value === 'materias') Object.assign(formulario, { nombre: '', clave: '' })
  if (actual.value === 'horarios') Object.assign(formulario, { docenteId: docentes.value[0]?.id || '', materiaId: materias.value[0]?.id || '', dia: 'Lunes', horaEntrada: '08:00', horaSalida: '10:00' })
  if (actual.value === 'asistencias') Object.assign(formulario, { docenteId: docentes.value[0]?.id || '', estado: 'PRESENTE' })
  modal.value = true
}
function abrirEditar(item) {
  limpiarAvisos()
  editando.value = true
  Object.keys(formulario).forEach(k => delete formulario[k])
  if (actual.value === 'docentes') Object.assign(formulario, { id: item.id, nombre: item.nombre, correo: item.correo || '' })
  if (actual.value === 'materias') Object.assign(formulario, { id: item.id, nombre: item.nombre, clave: item.clave })
  if (actual.value === 'horarios') Object.assign(formulario, { id: item.id, docenteId: item.docenteId, materiaId: item.materiaId, dia: item.dia, horaEntrada: item.horaEntrada, horaSalida: item.horaSalida })
  if (actual.value === 'asistencias') Object.assign(formulario, { id: item.id, docenteId: item.docenteId, estado: item.estado })
  modal.value = true
}
async function guardar() {
  guardando.value = true
  limpiarAvisos()
  try {
    const datos = { ...formulario }
    delete datos.id
    if (actual.value === 'horarios' || actual.value === 'asistencias') {
      datos.docenteId = Number(datos.docenteId)
      if (actual.value === 'horarios') datos.materiaId = Number(datos.materiaId)
    }
    const ruta = `/${actual.value}${editando.value ? `/${formulario.id}` : ''}`
    await peticion(ruta, { method: editando.value ? 'PUT' : 'POST', body: JSON.stringify(datos) })
    modal.value = false
    mensaje.value = editando.value ? 'Registro actualizado correctamente.' : 'Registro agregado correctamente.'
    await cargar()
  } catch (e) { error.value = e.message }
  finally { guardando.value = false }
}
async function eliminar(item) {
  if (!confirm(`¿Deseas eliminar este registro de ${titulo.value.toLowerCase()}?`)) return
  limpiarAvisos()
  try {
    await peticion(`/${actual.value}/${item.id}`, { method: 'DELETE' })
    mensaje.value = 'Registro eliminado correctamente.'
    await cargar()
  } catch (e) { error.value = e.message }
}
function valorCelda(item, col) {
  let value = col.nested ? item[col.key]?.[col.nested] : item[col.key]
  if (col.date && value) return new Date(value).toLocaleString('es-MX')
  return value ?? '—'
}
</script>

<template>
  <div class="layout">
    <aside class="sidebar">
      <div class="brand"><div class="brand-icon">A</div><div><strong>AsisControl</strong><small>Gestión académica</small></div></div>
      <p class="menu-title">MENÚ PRINCIPAL</p>
      <button v-for="s in secciones" :key="s.key" class="nav-item" :class="{ active: actual === s.key }" @click="actual = s.key">
        <span>{{ s.icon }}</span>{{ s.label }}
      </button>
      <div class="side-note">API REST · Node.js + Express<br>Prisma ORM · PostgreSQL · Vue 3</div>
    </aside>

    <main class="contenido">
      <header class="encabezado">
        <div><h1>{{ titulo }}</h1><p>Administra la información académica mediante la API REST</p></div>
        <button class="btn-primary" @click="abrirNuevo">＋ Nuevo {{ actual === 'docentes' ? 'docente' : actual === 'materias' ? 'materia' : actual === 'horarios' ? 'horario' : 'registro' }}</button>
      </header>

      <div class="resumen">
        <div class="resumen-icon">{{ secciones.find(s => s.key === actual)?.icon }}</div>
        <div><span>{{ titulo }} registrados</span><strong>{{ registros.length }}</strong></div>
      </div>

      <div v-if="mensaje" class="alert success">{{ mensaje }}</div>
      <div v-if="error" class="alert danger">{{ error }}</div>

      <section class="panel">
        <div class="panel-head"><h2>Lista de {{ titulo.toLowerCase() }}</h2><input v-model="busqueda" class="search" placeholder="Buscar registro..." /></div>
        <div v-if="cargando" class="empty">Cargando información...</div>
        <div v-else class="table-wrap">
          <table>
            <thead><tr><th v-for="c in columnas" :key="c.key">{{ c.label }}</th><th>Acciones</th></tr></thead>
            <tbody>
              <tr v-for="item in filtrados" :key="item.id">
                <td v-for="c in columnas" :key="c.key">{{ valorCelda(item, c) }}</td>
                <td class="actions"><button class="btn-edit" @click="abrirEditar(item)">Editar</button><button class="btn-delete" @click="eliminar(item)">Eliminar</button></td>
              </tr>
              <tr v-if="!filtrados.length"><td :colspan="columnas.length + 1" class="empty">No hay registros para mostrar.</td></tr>
            </tbody>
          </table>
        </div>
      </section>
      <footer>AsisControl · Actividad 4.2 · Consumo de API con Vue.js</footer>
    </main>
  </div>

  <div v-if="modal" class="overlay" @click.self="modal = false">
    <section class="modal">
      <div class="modal-head"><div><h2>{{ editando ? 'Editar registro' : 'Nuevo registro' }}</h2><p>Los datos se guardan en PostgreSQL a través de la API.</p></div><button class="close" @click="modal = false">×</button></div>
      <form @submit.prevent="guardar">
        <template v-if="actual === 'docentes'">
          <label>Nombre completo<input v-model.trim="formulario.nombre" required placeholder="Nombre del docente" /></label>
          <label>Correo electrónico<input v-model.trim="formulario.correo" type="email" placeholder="correo@escuela.edu" /></label>
        </template>
        <template v-else-if="actual === 'materias'">
          <label>Nombre de la materia<input v-model.trim="formulario.nombre" required placeholder="Nombre de la materia" /></label>
          <label>Clave<input v-model.trim="formulario.clave" required placeholder="Ej. BD-101" /></label>
        </template>
        <template v-else-if="actual === 'horarios'">
          <label>Docente<select v-model="formulario.docenteId" required><option v-for="d in docentes" :key="d.id" :value="d.id">{{ d.nombre }}</option></select></label>
          <label>Materia<select v-model="formulario.materiaId" required><option v-for="m in materias" :key="m.id" :value="m.id">{{ m.nombre }}</option></select></label>
          <label>Día<select v-model="formulario.dia"><option v-for="dia in ['Lunes','Martes','Miércoles','Jueves','Viernes','Sábado']" :key="dia">{{ dia }}</option></select></label>
          <div class="two"><label>Hora de entrada<input v-model="formulario.horaEntrada" type="time" required /></label><label>Hora de salida<input v-model="formulario.horaSalida" type="time" required /></label></div>
        </template>
        <template v-else>
          <label>Docente<select v-model="formulario.docenteId" required><option v-for="d in docentes" :key="d.id" :value="d.id">{{ d.nombre }}</option></select></label>
          <label>Estado<select v-model="formulario.estado"><option>PRESENTE</option><option>RETARDO</option><option>FALTA</option></select></label>
        </template>
        <div class="modal-actions"><button type="button" class="btn-light" @click="modal = false">Cancelar</button><button class="btn-primary" type="submit" :disabled="guardando">{{ guardando ? 'Guardando...' : editando ? 'Actualizar' : 'Guardar' }}</button></div>
      </form>
    </section>
  </div>
</template>
