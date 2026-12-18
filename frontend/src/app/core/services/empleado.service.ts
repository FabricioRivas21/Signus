import { EmpleadoRegisterRequest } from '../models/EmpleadoRegisterRequest';
import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { Empleado } from '../models/Empleado';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EmpleadoService {

  constructor() { }

  private http = inject(HttpClient);

  private baseUrl = environment.apiUrl + '/empleados';

  listarEmpleados(): Observable<Empleado[]> {
    return this.http.get<Empleado[]>(this.baseUrl);
  }

  registrarEmpleado(empleado: Empleado): Observable<Empleado> {
    return this.http.post<Empleado>(this.baseUrl, empleado);
  }

  actualizarEmpleado(idEmpleado: number, empleado: Partial<Empleado>): Observable<Empleado> {
    return this.http.put<Empleado>(`${this.baseUrl}/${idEmpleado}`, empleado);
  }

  eliminarEmpleado(idEmpleado: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${idEmpleado}`);
  }

  obtenerEmpleadoPorUsuario(idUsuario: number): Observable<Empleado> {
    return this.http.get<Empleado>(`${this.baseUrl}/usuario/${idUsuario}`);
  }

  obtenerEmpleadoPorUsuarioEmail(email: string): Observable<Empleado> {
    return this.http.get<Empleado>(`${this.baseUrl}/email/${email}`);
  }
  registrarEmpleadoSistema(data: EmpleadoRegisterRequest): Observable<any> {
  return this.http.post(
    `${environment.apiUrl}/auth/register/empleado`,
    data,
    { responseType: 'text' }
   );
  }
}
