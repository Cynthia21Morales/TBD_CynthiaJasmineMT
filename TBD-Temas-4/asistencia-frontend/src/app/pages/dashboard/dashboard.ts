
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';

import { DocenteService, Docente } from '../../services/docente.service';
import { MateriaService, Materia } from '../../services/materia.service';
import { HorarioService, Horario } from '../../services/horario.service';
import { AsistenciaService, Asistencia } from '../../services/asistencia.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {

  docentes: Docente[] = [];
  materias: Materia[] = [];
  horarios: Horario[] = [];
  asistencias: Asistencia[] = [];

  constructor(
    private docenteService: DocenteService,
    private materiaService: MateriaService,
    private horarioService: HorarioService,
    private asistenciaService: AsistenciaService,
    private changeDetector: ChangeDetectorRef
  ) {}

  ngOnInit(): void {

    this.docenteService.listarDocentes().subscribe({
      next: (datos) => {
        this.docentes = datos;
        this.changeDetector.detectChanges();
      },
      error: (error) => console.error('Error al consultar docentes:', error)
    });

    this.materiaService.listarMaterias().subscribe({
      next: (datos) => {
        this.materias = datos;
        this.changeDetector.detectChanges();
      },
      error: (error) => console.error('Error al consultar materias:', error)
    });

    this.horarioService.listarHorarios().subscribe({
      next: (datos) => {
        this.horarios = datos;
        this.changeDetector.detectChanges();
      },
      error: (error) => console.error('Error al consultar horarios:', error)
    });

    this.asistenciaService.listarAsistencias().subscribe({
      next: (datos) => {
        this.asistencias = datos;
        this.changeDetector.detectChanges();
      },
      error: (error) => console.error('Error al consultar asistencias:', error)
    });

  }
}
