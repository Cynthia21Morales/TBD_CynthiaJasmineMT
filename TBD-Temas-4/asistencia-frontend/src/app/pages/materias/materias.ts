
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MateriaService, Materia } from '../../services/materia.service';

@Component({
  selector: 'app-materias',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './materias.html',
  styleUrl: './materias.css'
})
export class Materias implements OnInit {

  materias: Materia[] = [];

  mostrarFormulario = false;
  nombre = '';
  guardando = false;

  idSeleccionado: number | null = null;
  modoEdicion = false;

  constructor(
    private materiaService: MateriaService,
    private changeDetector: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.cargarMaterias();
  }

  // CONSULTAR MATERIAS
  cargarMaterias(): void {
    this.materiaService.listarMaterias().subscribe({
      next: (datos) => {
        this.materias = datos;
        this.changeDetector.detectChanges();
      },
      error: (error) => {
        console.error('Error al cargar materias:', error);
        alert('No se pudieron cargar las materias.');
      }
    });
  }

  // ABRIR FORMULARIO
  abrirFormulario(): void {
    this.nombre = '';
    this.idSeleccionado = null;
    this.modoEdicion = false;
    this.mostrarFormulario = true;
  }

  // EDITAR MATERIA
  editarMateria(materia: Materia): void {
    this.idSeleccionado = materia.id_materia;
    this.nombre = materia.nombre;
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

  // REGISTRAR O ACTUALIZAR
  guardarMateria(): void {

    if (!this.nombre.trim()) {
      alert('Escribe el nombre de la materia.');
      return;
    }

    this.guardando = true;

    if (this.modoEdicion && this.idSeleccionado !== null) {

      this.materiaService.actualizarMateria(
        this.idSeleccionado,
        { nombre: this.nombre.trim() }
      ).subscribe({
        next: () => {
          alert('Materia actualizada correctamente.');
          this.cerrarFormulario();
          this.cargarMaterias();
          this.guardando = false;
        },
        error: (error) => {
          console.error('Error al actualizar materia:', error);
          alert('No se pudo actualizar la materia.');
          this.guardando = false;
        }
      });

    } else {

      this.materiaService.registrarMateria({
        nombre: this.nombre.trim()
      }).subscribe({
        next: () => {
          alert('Materia registrada correctamente.');
          this.cerrarFormulario();
          this.cargarMaterias();
          this.guardando = false;
        },
        error: (error) => {
          console.error('Error al registrar materia:', error);
          alert('No se pudo registrar la materia.');
          this.guardando = false;
        }
      });

    }
  }

  // ELIMINAR MATERIA
  eliminarMateria(materia: Materia): void {

    const confirmar = confirm(
      `¿Estás seguro de que deseas eliminar la materia ${materia.nombre}?`
    );

    if (!confirmar) {
      return;
    }

    this.materiaService.eliminarMateria(materia.id_materia).subscribe({
      next: () => {
        this.materias = this.materias.filter(
          m => m.id_materia !== materia.id_materia
        );

        this.changeDetector.detectChanges();

        alert('Materia eliminada correctamente.');
      },
      error: (error) => {
        console.error('Error al eliminar materia:', error);
        alert(
          'No se pudo eliminar la materia. Verifica si tiene horarios asociados.'
        );
      }
    });
  }
}
