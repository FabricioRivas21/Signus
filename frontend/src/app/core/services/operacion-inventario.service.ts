import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { OperacionInventario } from '../models/OperacionInventario';
import { DetalleOperacionInventario } from '../models/DetalleOperacionInventario';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class OperacionInventarioService {

  constructor() { }

  private http = inject(HttpClient);

  private baseUrl = environment.apiUrl + '/operaciones-inventario';

  listarOperaciones(): Observable<OperacionInventario[]> {
    return this.http.get<OperacionInventario[]>(this.baseUrl);
  }

  obtenerOperacionPorId(idOperacion: number): Observable<OperacionInventario> {
    return this.http.get<OperacionInventario>(`${this.baseUrl}/${idOperacion}`);
  }

  actualizarOperacion(idOperacion: number, operacion: Partial<OperacionInventario>): Observable<OperacionInventario> {
    return this.http.put<OperacionInventario>(`${this.baseUrl}/${idOperacion}`, operacion);
  }

  eliminarOperacion(idOperacion: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${idOperacion}`);
  }

  registrarOperacionConDetalles(dto: Omit<OperacionInventario, 'idOperacion' | 'encargado'> & { detalles: DetalleOperacionInventario[] }): Observable<OperacionInventario> {
    return this.http.post<OperacionInventario>(`${this.baseUrl}/registrar`, dto);
  }

  obtenerDetallesPorOperacion(idOperacion: number): Observable<DetalleOperacionInventario[]> {
    return this.http.get<DetalleOperacionInventario[]>(`${this.baseUrl}/operacion/${idOperacion}`);
  }

  listarDetalles(): Observable<DetalleOperacionInventario[]> {
    return this.http.get<DetalleOperacionInventario[]>(`${this.baseUrl}/detalles`);
  }

  obtenerDetallePorId(idDetalle: number): Observable<DetalleOperacionInventario> {
    return this.http.get<DetalleOperacionInventario>(`${this.baseUrl}/detalles/${idDetalle}`);
  }

  actualizarDetalle(idDetalle: number, detalle: Partial<DetalleOperacionInventario>): Observable<DetalleOperacionInventario> {
    return this.http.put<DetalleOperacionInventario>(`${this.baseUrl}/detalles/${idDetalle}`, detalle);
  }

  eliminarDetalle(idDetalle: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/detalles/${idDetalle}`);
  }

  crearDetalle(idOperacion: number, detalle: DetalleOperacionInventario): Observable<DetalleOperacionInventario> {
    return this.http.post<DetalleOperacionInventario>(`${this.baseUrl}/${idOperacion}/detalles`, detalle);
  }
}
