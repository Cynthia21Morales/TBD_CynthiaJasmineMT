import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Producto {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
  stock: number;
}

export type ProductoEntrada = Omit<Producto, 'id'>;

@Injectable({ providedIn: 'root' })
export class ProductoService {
  private http = inject(HttpClient);
  private api = 'http://localhost:8000/api/productos';

  listar(): Observable<Producto[]> {
    return this.http.get<Producto[]>(this.api);
  }

  crear(producto: ProductoEntrada): Observable<Producto> {
    return this.http.post<Producto>(this.api, producto);
  }

  actualizar(id: number, producto: ProductoEntrada): Observable<Producto> {
    return this.http.put<Producto>(`${this.api}/${id}`, producto);
  }

  eliminar(id: number): Observable<{ mensaje: string }> {
    return this.http.delete<{ mensaje: string }>(`${this.api}/${id}`);
  }
}
