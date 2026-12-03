
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Horario {
  id_horario: number;
  id_docente: number;
  id_materia: number;
  dia: string;
  hora_entrada: string;
  hora_salida: string;
}

@Injectable({
  providedIn: 'root'
})
export class HorarioService {

  private apiUrl = 'http://localhost:8081/api';

  constructor(private http: HttpClient) {}

  // Consultar todos los horarios
  listarHorarios(): Observable<Horario[]> {
    return this.http.get<Horario[]>(`${this.apiUrl}/horarios`);
  }

  // Buscar un horario por ID
  buscarHorario(id: number): Observable<Horario> {
    return this.http.get<Horario>(`${this.apiUrl}/horario/${id}`);
  }

  // Registrar un nuevo horario
  registrarHorario(horario: Partial<Horario>): Observable<Horario> {
    return this.http.post<Horario>(`${this.apiUrl}/horario`, horario);
  }

  // Actualizar un horario
  actualizarHorario(id: number, horario: Partial<Horario>): Observable<Horario> {
    return this.http.put<Horario>(`${this.apiUrl}/horario/${id}`, horario);
  }

  // Eliminar un horario
  eliminarHorario(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/horario/${id}`);
  }
}
