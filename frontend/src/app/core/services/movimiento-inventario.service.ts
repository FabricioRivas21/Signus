import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { MovimientoInventario } from '../models/MovimientoInventario';

@Injectable({
  providedIn: 'root'
})
export class MovimientoInventarioService {

  constructor() { }

  private http = inject(HttpClient);

  private baseUrl = environment.apiUrl + '/movimientos-inventario';

  listarMovimientos(): Observable<MovimientoInventario[]> {
    return this.http.get<MovimientoInventario[]>(this.baseUrl);
  }

  obtenerMovimientoPorId(idMovimiento: number): Observable<MovimientoInventario> {
    return this.http.get<MovimientoInventario>(`${this.baseUrl}/${idMovimiento}`);
  }

  crearMovimiento(movimiento: MovimientoInventario): Observable<MovimientoInventario> {
    return this.http.post<MovimientoInventario>(this.baseUrl, movimiento);
  }

  actualizarMovimiento(idMovimiento: number, movimiento: Partial<MovimientoInventario>): Observable<MovimientoInventario> {
    return this.http.put<MovimientoInventario>(`${this.baseUrl}/${idMovimiento}`, movimiento);
  }

  eliminarMovimiento(idMovimiento: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${idMovimiento}`);
  }

  listarMovimientosPorProducto(idProducto: number): Observable<MovimientoInventario[]> {
    return this.http.get<MovimientoInventario[]>(`${this.baseUrl}/producto/${idProducto}`);
  }

  listarMovimientosPorOperacion(idOperacion: number): Observable<MovimientoInventario[]> {
    return this.http.get<MovimientoInventario[]>(`${this.baseUrl}/operacion/${idOperacion}`);
  }

  listarMovimientosPorEncargado(idEmpleado: number): Observable<MovimientoInventario[]> {
    return this.http.get<MovimientoInventario[]>(`${this.baseUrl}/encargado/${idEmpleado}`);
  }
}
