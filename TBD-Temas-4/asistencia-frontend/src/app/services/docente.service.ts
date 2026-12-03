
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Docente {
  id_docente: number;
  nombre: string;
}

@Injectable({
  providedIn: 'root'
})
export class DocenteService {

  private apiUrl = 'http://localhost:8081/api/docentes';

  constructor(private http: HttpClient) {}

  // CONSULTAR TODOS LOS DOCENTES
  listarDocentes(): Observable<Docente[]> {
    return this.http.get<Docente[]>(this.apiUrl);
  }

  // CONSULTAR UN DOCENTE POR ID
  buscarDocente(id: number): Observable<Docente> {
    return this.http.get<Docente>(`${this.apiUrl}/${id}`);
  }

  // REGISTRAR UN NUEVO DOCENTE
  registrarDocente(docente: Partial<Docente>): Observable<Docente> {
    return this.http.post<Docente>(this.apiUrl, docente);
  }

  // ACTUALIZAR UN DOCENTE
  actualizarDocente(id: number, docente: Partial<Docente>): Observable<Docente> {
    return this.http.put<Docente>(`${this.apiUrl}/${id}`, docente);
  }

  // ELIMINAR UN DOCENTE
  eliminarDocente(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

}
