import {Injectable} from '@angular/core'; import {HttpClient} from '@angular/common/http'; import {Observable} from 'rxjs';
@Injectable({providedIn:'root'}) export class ApiService { private base='http://127.0.0.1:8000/api'; constructor(private http:HttpClient){}
listar(m:string):Observable<any[]>{return this.http.get<any[]>(`${this.base}/${m}`)}
crear(m:string,d:any):Observable<any>{return this.http.post<any>(`${this.base}/${m}`,d)}
actualizar(m:string,id:number,d:any):Observable<any>{return this.http.put<any>(`${this.base}/${m}/${id}`,d)}
eliminar(m:string,id:number):Observable<any>{return this.http.delete<any>(`${this.base}/${m}/${id}`)}}
