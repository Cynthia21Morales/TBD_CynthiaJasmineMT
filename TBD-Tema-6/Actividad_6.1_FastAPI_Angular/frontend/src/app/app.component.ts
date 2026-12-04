import { Component, OnInit, inject } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { Producto, ProductoEntrada, ProductoService } from './producto.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, CurrencyPipe],
  templateUrl: './app.component.html'
})
export class AppComponent implements OnInit {
  private servicio = inject(ProductoService);
  productos: Producto[] = [];
  mensaje = '';
  error = '';
  editandoId: number | null = null;
  cargando = false;

  formulario: ProductoEntrada = this.formularioVacio();

  ngOnInit(): void {
    this.cargarProductos();
  }

  formularioVacio(): ProductoEntrada {
    return { nombre: '', descripcion: '', precio: 0, stock: 0 };
  }

  cargarProductos(): void {
    this.cargando = true;
    this.error = '';
    this.servicio.listar().subscribe({
      next: datos => {
        this.productos = datos;
        this.cargando = false;
      },
      error: err => {
        this.manejarError(err, 'No se pudo consultar la API. Verifica que FastAPI esté iniciado.');
        this.cargando = false;
      }
    });
  }

  guardar(): void {
    this.mensaje = '';
    this.error = '';
    const datos: ProductoEntrada = {
      nombre: this.formulario.nombre.trim(),
      descripcion: this.formulario.descripcion.trim(),
      precio: Number(this.formulario.precio),
      stock: Number(this.formulario.stock)
    };

    if (!datos.nombre || datos.precio < 0 || datos.stock < 0) {
      this.error = 'Completa el nombre y utiliza precio y stock iguales o mayores que cero.';
      return;
    }

    const peticion = this.editandoId === null
      ? this.servicio.crear(datos)
      : this.servicio.actualizar(this.editandoId, datos);

    peticion.subscribe({
      next: () => {
        this.mensaje = this.editandoId === null
          ? 'Producto registrado correctamente.'
          : 'Producto actualizado correctamente.';
        this.limpiar();
        this.cargarProductos();
      },
      error: err => this.manejarError(err, 'No fue posible guardar el producto.')
    });
  }

  editar(producto: Producto): void {
    this.editandoId = producto.id;
    this.formulario = {
      nombre: producto.nombre,
      descripcion: producto.descripcion,
      precio: producto.precio,
      stock: producto.stock
    };
    this.mensaje = '';
    this.error = '';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  eliminar(producto: Producto): void {
    if (!confirm(`¿Deseas eliminar el producto ${producto.nombre}?`)) return;
    this.servicio.eliminar(producto.id).subscribe({
      next: respuesta => {
        this.mensaje = respuesta.mensaje;
        this.cargarProductos();
      },
      error: err => this.manejarError(err, 'No fue posible eliminar el producto.')
    });
  }

  limpiar(): void {
    this.formulario = this.formularioVacio();
    this.editandoId = null;
  }

  private manejarError(err: HttpErrorResponse, alternativo: string): void {
    this.error = err.error?.detail || err.error?.mensaje || alternativo;
  }
}
