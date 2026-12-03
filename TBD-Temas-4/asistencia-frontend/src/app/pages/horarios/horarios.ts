
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { HorarioService, Horario } from '../../services/horario.service';
import { DocenteService, Docente } from '../../services/docente.service';
import { MateriaService, Materia } from '../../services/materia.service';

@Component({
  selector: 'app-horarios',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './horarios.html',
  styleUrl: './horarios.css'
})
export class Horarios implements OnInit {

  horarios: Horario[] = [];
  docentes: Docente[] = [];
  materias: Materia[] = [];

  mostrarFormulario = false;
  editando = false;
  guardando = false;

  idHorario = 0;
  idDocente = 0;
  idMateria = 0;
  dia = '';
  horaEntrada = '';
  horaSalida = '';

  constructor(
    private horarioService: HorarioService,
    private docenteService: DocenteService,
    private materiaService: MateriaService,
    private changeDetector: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.cargarHorarios();
    this.cargarDocentes();
    this.cargarMaterias();
  }

  // Cargar horarios
  cargarHorarios(): void {
    this.horarioService.listarHorarios().subscribe({
      next: datos => {
        this.horarios = datos;
        this.changeDetector.detectChanges();
      },
      error: error => {
        console.error('Error al cargar horarios:', error);
      }
    });
  }

  // Cargar docentes
  cargarDocentes(): void {
    this.docenteService.listarDocentes().subscribe({
      next: datos => {
        this.docentes = datos;
        this.changeDetector.detectChanges();
      },
      error: error => {
        console.error('Error al cargar docentes:', error);
      }
    });
  }

  // Cargar materias
  cargarMaterias(): void {
    this.materiaService.listarMaterias().subscribe({
      next: datos => {
        this.materias = datos;
        this.changeDetector.detectChanges();
      },
      error: error => {
        console.error('Error al cargar materias:', error);
      }
    });
  }

  // Obtener nombre del docente
  obtenerNombreDocente(id: number): string {
    return this.docentes.find(d => d.id_docente === id)?.nombre
      ?? 'Docente no encontrado';
  }

  // Obtener nombre de la materia
  obtenerNombreMateria(id: number): string {
    return this.materias.find(m => m.id_materia === id)?.nombre
      ?? 'Materia no encontrada';
  }

  // Convertir hora de 24 horas a formato de 12 horas
  formatearHora(hora: string): string {
    if (!hora) {
      return '';
    }

    const partes = hora.split(':');
    const horas = Number(partes[0]);
    const minutos = partes[1];

    const periodo = horas >= 12 ? 'p. m.' : 'a. m.';
    const hora12 = horas % 12 || 12;

    return `${String(hora12).padStart(2, '0')}:${minutos} ${periodo}`;
  }

  // Abrir formulario para registrar
  abrirFormulario(): void {
    this.limpiarFormulario();
    this.editando = false;
    this.mostrarFormulario = true;
  }

  // Abrir formulario para editar
  editarHorario(horario: Horario): void {
    this.idHorario = horario.id_horario;
    this.idDocente = horario.id_docente;
    this.idMateria = horario.id_materia;
    this.dia = horario.dia;

    this.horaEntrada = horario.hora_entrada.substring(0, 5);
    this.horaSalida = horario.hora_salida.substring(0, 5);

    this.editando = true;
    this.mostrarFormulario = true;
  }

  // Cerrar formulario
  cerrarFormulario(): void {
    this.mostrarFormulario = false;
    this.limpiarFormulario();
  }

  // Limpiar campos
  limpiarFormulario(): void {
    this.idHorario = 0;
    this.idDocente = 0;
    this.idMateria = 0;
    this.dia = '';
    this.horaEntrada = '';
    this.horaSalida = '';
  }

  // Registrar o actualizar horario
  guardarHorario(): void {

    if (
      !this.idDocente ||
      !this.idMateria ||
      !this.dia ||
      !this.horaEntrada ||
      !this.horaSalida
    ) {
      alert('Completa todos los campos del horario.');
      return;
    }

    if (this.horaEntrada >= this.horaSalida) {
      alert('La hora de salida debe ser posterior a la hora de entrada.');
      return;
    }

    const horario: Partial<Horario> = {
      id_docente: Number(this.idDocente),
      id_materia: Number(this.idMateria),
      dia: this.dia,
      hora_entrada: this.horaEntrada,
      hora_salida: this.horaSalida
    };

    this.guardando = true;

    // Guardar el estado de edición antes de cerrar el formulario
    const esEdicion = this.editando;
    const idActual = this.idHorario;

    const operacion = esEdicion
      ? this.horarioService.actualizarHorario(idActual, horario)
      : this.horarioService.registrarHorario(horario);

    operacion.subscribe({

      next: () => {

        // Cerrar el formulario y limpiar los campos
        this.cerrarFormulario();

        this.guardando = false;

        this.changeDetector.detectChanges();

        // Volver a consultar los horarios
        this.cargarHorarios();

        alert(
          esEdicion
            ? 'Horario actualizado correctamente.'
            : 'Horario registrado correctamente.'
        );
      },

      error: error => {

        console.error('Error al guardar horario:', error);

        this.guardando = false;
        this.changeDetector.detectChanges();

        alert(
          'No se pudo guardar el horario. Revisa los datos e inténtalo nuevamente.'
        );
      }
    });
  }

  // Eliminar horario
  eliminarHorario(horario: Horario): void {

    const confirmar = confirm(
      '¿Estás seguro de que deseas eliminar este horario?'
    );

    if (!confirmar) {
      return;
    }

    this.horarioService.eliminarHorario(horario.id_horario).subscribe({

      next: () => {

        this.horarios = this.horarios.filter(
          h => h.id_horario !== horario.id_horario
        );

        this.changeDetector.detectChanges();

        alert('Horario eliminado correctamente.');

      },

      error: error => {

        console.error('Error al eliminar horario:', error);

        alert('No se pudo eliminar el horario.');
      }
    });
  }
}
