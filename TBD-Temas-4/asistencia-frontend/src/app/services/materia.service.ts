
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Materia {
  id_materia: number;
  nombre: string;
}

@Injectable({
  providedIn: 'root'
})
export class MateriaService {

  private apiUrl = 'http://localhost:8081/api';

  constructor(private http: HttpClient) {}

  // CONSULTAR TODAS LAS MATERIAS
  listarMaterias(): Observable<Materia[]> {
    return this.http.get<Materia[]>(`${this.apiUrl}/materias`);
  }

  // BUSCAR MATERIA POR ID
  buscarMateria(id: number): Observable<Materia> {
    return this.http.get<Materia>(`${this.apiUrl}/materia/${id}`);
  }

  // REGISTRAR MATERIA
  registrarMateria(materia: Partial<Materia>): Observable<Materia> {
    return this.http.post<Materia>(
      `${this.apiUrl}/materia`,
      materia
    );
  }

  // ACTUALIZAR MATERIA
  actualizarMateria(
    id: number,
    materia: Partial<Materia>
  ): Observable<Materia> {
    return this.http.put<Materia>(
      `${this.apiUrl}/materia/${id}`,
      materia
    );
  }

  // ELIMINAR MATERIA
  eliminarMateria(id: number): Observable<void> {
    return this.http.delete<void>(
      `${this.apiUrl}/materia/${id}`
    );
  }
}
