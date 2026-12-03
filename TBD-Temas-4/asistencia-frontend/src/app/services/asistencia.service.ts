import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Asistencia {
  id_asistencia: number;
  idDocente: number;
  fecha: string;
  hora_detectada: string;
  estado: string;
}

@Injectable({
  providedIn: 'root'
})
export class AsistenciaService {

  private apiUrl = 'http://localhost:8081/api/asistencias';

  constructor(private http: HttpClient) {}

  // CONSULTAR TODAS LAS ASISTENCIAS
  listarAsistencias(): Observable<Asistencia[]> {
    return this.http.get<Asistencia[]>(this.apiUrl);
  }

  // BUSCAR ASISTENCIA POR ID
  buscarAsistencia(id: number): Observable<Asistencia> {
    return this.http.get<Asistencia>(
      `http://localhost:8081/api/asistencia/${id}`
    );
  }

  // REGISTRAR ASISTENCIA
  registrarAsistencia(idDocente: number): Observable<Asistencia> {
    return this.http.post<Asistencia>(
      'http://localhost:8081/api/registrar-asistencia',
      { idDocente }
    );
  }

  // ACTUALIZAR ASISTENCIA
  actualizarAsistencia(
    id: number,
    asistencia: Partial<Asistencia>
  ): Observable<Asistencia> {
    return this.http.put<Asistencia>(
      `http://localhost:8081/api/asistencia/${id}`,
      asistencia
    );
  }

  // ELIMINAR ASISTENCIA
  eliminarAsistencia(id: number): Observable<void> {
    return this.http.delete<void>(
      `http://localhost:8081/api/asistencia/${id}`
    );
  }
}