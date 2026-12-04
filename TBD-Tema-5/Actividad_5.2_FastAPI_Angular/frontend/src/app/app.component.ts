import {Component,OnInit} from '@angular/core'; import {CommonModule} from '@angular/common'; import {FormsModule} from '@angular/forms'; import {ApiService} from './api.service';
type Campo={key:string;label:string;type?:string;placeholder?:string};
@Component({selector:'app-root',standalone:true,imports:[CommonModule,FormsModule],templateUrl:'./app.component.html'})
export class AppComponent implements OnInit{
modulos=[{key:'docentes',title:'Docentes',desc:'Administración del personal docente',campos:[{key:'nombre',label:'Nombre completo'},{key:'correo',label:'Correo',type:'email'},{key:'telefono',label:'Teléfono'}]},{key:'materias',title:'Materias',desc:'Catálogo de materias',campos:[{key:'nombre',label:'Nombre'},{key:'clave',label:'Clave'},{key:'creditos',label:'Créditos',type:'number'}]},{key:'horarios',title:'Horarios',desc:'Asignación de horarios',campos:[{key:'materia_id',label:'ID materia',type:'number'},{key:'docente_id',label:'ID docente',type:'number'},{key:'dia',label:'Día'},{key:'hora_inicio',label:'Hora inicio'},{key:'hora_fin',label:'Hora fin'},{key:'aula',label:'Aula'}]},{key:'asistencias',title:'Asistencias',desc:'Control de asistencia',campos:[{key:'alumno',label:'Alumno'},{key:'materia_id',label:'ID materia',type:'number'},{key:'fecha',label:'Fecha',type:'date'},{key:'estado',label:'Estado (Presente/Ausente/Retardo)'}]}] as {key:string;title:string;desc:string;campos:Campo[]}[];
actual=this.modulos[0]; registros:any[]=[]; form:any={}; editId:number|null=null; mensaje=''; error=''; cargando=false;
constructor(private api:ApiService){} ngOnInit(){this.cargar()}
seleccionar(m:any){this.actual=m;this.cancelar();this.cargar()}
cargar(){this.cargando=true;this.error='';this.api.listar(this.actual.key).subscribe({next:d=>{this.registros=d;this.cargando=false},error:()=>{this.error='No se pudo conectar. Comprueba que FastAPI esté activo en localhost:8000.';this.cargando=false}})}
guardar(){this.mensaje='';this.error='';const d={...this.form};this.actual.campos.filter((c:Campo)=>c.type==='number').forEach((c:Campo)=>d[c.key]=Number(d[c.key]));const req=this.editId===null?this.api.crear(this.actual.key,d):this.api.actualizar(this.actual.key,this.editId,d);req.subscribe({next:()=>{this.mensaje='Operación guardada correctamente.';this.cancelar();this.cargar()},error:e=>this.error=e?.error?.detail||'No se pudo guardar. Revisa los datos.'})}
editar(r:any){this.editId=r.id;this.form={...r};this.mensaje='';this.error=''}
eliminar(r:any){if(confirm('¿Eliminar el registro #'+r.id+'?'))this.api.eliminar(this.actual.key,r.id).subscribe({next:()=>{this.mensaje='Registro eliminado.';this.cargar()},error:e=>this.error=e?.error?.detail||'No se pudo eliminar.'})}
cancelar(){this.editId=null;this.form={}}
}
