
<script setup>
import { onMounted, reactive, ref } from 'vue'

const url = 'http://localhost:5080/api/productos'

const productos = ref([])
const mensaje = ref('')
const error = ref('')
const editId = ref(null)

const f = reactive({
  nombre: '',
  descripcion: '',
  precio: '',
  stock: ''
})

async function cargar() {
  try {
    const r = await fetch(url)

    if (!r.ok) {
      throw Error('No se pudo consultar la API')
    }

    productos.value = await r.json()
  } catch (e) {
    error.value = e.message + '; inicia el backend.'
  }
}

function limpiar() {
  Object.assign(f, {
    nombre: '',
    descripcion: '',
    precio: '',
    stock: ''
  })

  editId.value = null
}

async function guardar() {
  error.value = ''
  mensaje.value = ''

  const body = {
    nombre: f.nombre.trim(),
    descripcion: f.descripcion.trim(),
    precio: Number(f.precio),
    stock: Number(f.stock)
  }

  if (!body.nombre || f.precio === '' || f.stock === '') {
    error.value = 'Completa nombre, precio y stock.'
    return
  }

  const editing = editId.value !== null

  try {
    const r = await fetch(
      editing ? `${url}/${editId.value}` : url,
      {
        method: editing ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(body)
      }
    )

    const d = await r.json()

    if (!r.ok) {
      throw Error(d.mensaje)
    }

    mensaje.value = editing
      ? 'Producto actualizado'
      : 'Producto registrado'

    limpiar()
    await cargar()

  } catch (e) {
    error.value = e.message || 'Error al guardar'
  }
}

function editar(p) {
  editId.value = p.id

  Object.assign(f, {
    nombre: p.nombre,
    descripcion: p.descripcion,
    precio: p.precio,
    stock: p.stock
  })

  window.scrollTo(0, 0)
}

async function borrar(id) {
  if (!confirm('¿Eliminar este producto?')) return

  try {
    const r = await fetch(`${url}/${id}`, {
      method: 'DELETE'
    })

    const d = await r.json()

    if (!r.ok) {
      throw Error(d.mensaje)
    }

    mensaje.value = d.mensaje
    await cargar()

  } catch (e) {
    error.value = e.message
  }
}

onMounted(cargar)
</script>

<template>
  <main class="wrap">

    <header>
      <div>
        <small>ACTIVIDAD 5.3 · MINIMAL API + DAPPER + VUE</small>
        <h1>Control de productos</h1>
        <p>Administración de productos conectada a una API REST.</p>
      </div>

      <b>API REST</b>
    </header>

    <section class="panel">
      <h2>
        {{ editId ? 'Editar producto' : 'Registrar producto' }}
      </h2>

      <form @submit.prevent="guardar">
        <div class="grid">

          <label>
            Nombre
            <input
              v-model="f.nombre"
              required
              placeholder="Nombre"
            >
          </label>

          <label>
            Descripción
            <input
              v-model="f.descripcion"
              placeholder="Descripción"
            >
          </label>

          <label>
            Precio
            <input
              v-model="f.precio"
              type="number"
              min="0"
              step=".01"
              required
            >
          </label>

          <label>
            Stock
            <input
              v-model="f.stock"
              type="number"
              min="0"
              step="1"
              required
            >
          </label>

        </div>

        <button class="primary">
          {{ editId ? 'Guardar cambios' : 'Registrar' }}
        </button>

        <button
          type="button"
          class="secondary"
          @click="limpiar"
        >
          Limpiar
        </button>
      </form>

      <p v-if="mensaje" class="ok">
        {{ mensaje }}
      </p>

      <p v-if="error" class="err">
        {{ error }}
      </p>
    </section>

    <section class="panel">
      <div class="bar">
        <h2>Productos registrados</h2>

        <button
          class="secondary"
          @click="cargar"
        >
          Actualizar
        </button>
      </div>

      <div class="scroll">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Descripción</th>
              <th>Precio</th>
              <th>Stock</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            <tr
              v-for="p in productos"
              :key="p.id"
            >
              <td>{{ p.id }}</td>
              <td>{{ p.nombre }}</td>
              <td>{{ p.descripcion }}</td>

              <td>
                {{ Number(p.precio).toLocaleString('es-MX', {
                  style: 'currency',
                  currency: 'MXN'
                }) }}
              </td>

              <td>{{ p.stock }}</td>

              <td>
                <button
                  class="secondary"
                  @click="editar(p)"
                >
                  Editar
                </button>

                <button
                  class="danger"
                  @click="borrar(p.id)"
                >
                  Eliminar
                </button>
              </td>
            </tr>

            <tr v-if="!productos.length">
              <td colspan="6">Sin registros</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <footer>
      Proyecto académico · Vue.js consumiendo Minimal API
    </footer>

  </main>
</template>
