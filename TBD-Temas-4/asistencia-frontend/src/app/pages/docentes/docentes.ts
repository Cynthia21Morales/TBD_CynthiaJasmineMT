
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DocenteService, Docente } from '../../services/docente.service';

@Component({
  selector: 'app-docentes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './docentes.html',
  styleUrl: './docentes.css'
})
export class Docentes implements OnInit {

  docentes: Docente[] = [];

  mostrarFormulario = false;
  nombre = '';
  guardando = false;

  idSeleccionado: number | null = null;
  modoEdicion = false;

  constructor(
    private docenteService: DocenteService,
    private changeDetector: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.cargarDocentes();
  }

  // CONSULTAR DOCENTES
  cargarDocentes(): void {
    this.docenteService.listarDocentes().subscribe({
      next: (datos) => {
        this.docentes = datos;
        this.changeDetector.detectChanges();
      },
      error: (error) => {
        console.error('Error al cargar docentes:', error);
      }
    });
  }

  // ABRIR FORMULARIO PARA REGISTRAR
  abrirFormulario(): void {
    this.nombre = '';
    this.idSeleccionado = null;
    this.modoEdicion = false;
    this.mostrarFormulario = true;
  }

  // ABRIR FORMULARIO PARA EDITAR
  editarDocente(docente: Docente): void {
    this.idSeleccionado = docente.id_docente;
    this.nombre = docente.nombre;
    this.modoEdicion = true;
    this.mostrarFormulario = true;
  }

  // CERRAR FORMULARIO
  cerrarFormulario(): void {
    this.mostrarFormulario = false;
    this.nombre = '';
    this.idSeleccionado = null;
    this.modoEdicion = false;
  }

  // REGISTRAR O ACTUALIZAR DOCENTE
  guardarDocente(): void {

    if (!this.nombre.trim()) {
      alert('Escribe el nombre del docente.');
      return;
    }

    this.guardando = true;

    if (this.modoEdicion && this.idSeleccionado !== null) {

      this.docenteService.actualizarDocente(
        this.idSeleccionado,
        { nombre: this.nombre.trim() }
      ).subscribe({
        next: () => {
          alert('Docente actualizado correctamente.');
          this.cerrarFormulario();
          this.cargarDocentes();
          this.guardando = false;
        },
        error: (error) => {
          console.error('Error al actualizar docente:', error);
          alert('No se pudo actualizar el docente.');
          this.guardando = false;
        }
      });

    } else {

      this.docenteService.registrarDocente({
        nombre: this.nombre.trim()
      }).subscribe({
        next: () => {
          alert('Docente registrado correctamente.');
          this.cerrarFormulario();
          this.cargarDocentes();
          this.guardando = false;
        },
        error: (error) => {
          console.error('Error al registrar docente:', error);
          alert('No se pudo registrar el docente.');
          this.guardando = false;
        }
      });

    }
  }

  // ELIMINAR DOCENTE
  eliminarDocente(docente: Docente): void {

    const confirmar = confirm(
      `¿Estás seguro de que deseas eliminar al docente ${docente.nombre}?`
    );

    if (!confirmar) {
      return;
    }

    this.docenteService.eliminarDocente(docente.id_docente).subscribe({
      next: () => {

        // Actualizar la tabla inmediatamente
        this.docentes = this.docentes.filter(
          d => d.id_docente !== docente.id_docente
        );

        this.changeDetector.detectChanges();

        alert('Docente eliminado correctamente.');
      },
      error: (error) => {
        console.error('Error al eliminar docente:', error);
        alert(
          'No se pudo eliminar el docente. Verifica si tiene horarios o asistencias asociados.'
        );
      }
    });
  }
}
