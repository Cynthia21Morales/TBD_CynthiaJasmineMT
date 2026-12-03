
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  AsistenciaService,
  Asistencia
} from '../../services/asistencia.service';

import {
  DocenteService,
  Docente
} from '../../services/docente.service';

@Component({
  selector: 'app-asistencias',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './asistencias.html',
  styleUrl: './asistencias.css'
})
export class Asistencias implements OnInit {

  asistencias: Asistencia[] = [];
  docentes: Docente[] = [];

  mostrarFormulario = false;
  idDocente = 0;
  guardando = false;
  cargando = false;

  constructor(
    private asistenciaService: AsistenciaService,
    private docenteService: DocenteService,
    private changeDetector: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.cargarDocentes();
    this.cargarAsistencias();
  }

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

  cargarAsistencias(): void {
    this.cargando = true;

    this.asistenciaService.listarAsistencias().subscribe({
      next: (datos) => {
        this.asistencias = datos;
        this.cargando = false;
        this.changeDetector.detectChanges();
      },
      error: (error) => {
        console.error('Error al cargar asistencias:', error);
        this.cargando = false;
        this.changeDetector.detectChanges();
      }
    });
  }

  obtenerNombreDocente(idDocente: number): string {
    const docente = this.docentes.find(
      d => d.id_docente === idDocente
    );

    return docente ? docente.nombre : 'Docente no encontrado';
  }

  abrirFormulario(): void {
    this.idDocente = 0;
    this.mostrarFormulario = true;
  }

  cerrarFormulario(): void {
    this.mostrarFormulario = false;
    this.idDocente = 0;
  }

  guardarAsistencia(): void {
    if (!this.idDocente) {
      alert('Selecciona un docente.');
      return;
    }

    this.guardando = true;

    this.asistenciaService.registrarAsistencia(this.idDocente).subscribe({
      next: () => {
        alert('Asistencia registrada correctamente.');
        this.cerrarFormulario();
        this.cargarAsistencias();
        this.guardando = false;
        this.changeDetector.detectChanges();
      },
      error: (error) => {
        console.error('Error al registrar asistencia:', error);
        alert('No se pudo registrar la asistencia.');
        this.guardando = false;
        this.changeDetector.detectChanges();
      }
    });
  }

  eliminarAsistencia(asistencia: Asistencia): void {
    const confirmar = confirm(
      '¿Estás seguro de que deseas eliminar esta asistencia?'
    );

    if (!confirmar) {
      return;
    }

    this.asistenciaService.eliminarAsistencia(
      asistencia.id_asistencia
    ).subscribe({
      next: () => {
        alert('Asistencia eliminada correctamente.');
        this.cargarAsistencias();
      },
      error: (error) => {
        console.error('Error al eliminar asistencia:', error);
        alert('No se pudo eliminar la asistencia.');
      }
    });
  }
}
