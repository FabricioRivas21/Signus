import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';
import { Pedido } from '../models/Pedido';
import { DetalleVenta } from '../models/DetalleVenta';

@Injectable({
  providedIn: 'root'
})
export class PedidoService {

  constructor() { }

  private http = inject(HttpClient);

  private baseUrl = environment.apiUrl + '/pedidos';

  obtenerPedido(idPedido: number): Observable<Pedido> {
    return this.http.get<Pedido>(`${this.baseUrl}/${idPedido}`);
  }

  actualizarPedido(idPedido: number, pedido: Pedido): Observable<Pedido> {
    return this.http.put<Pedido>(`${this.baseUrl}/${idPedido}`, pedido);
  }

  eliminarPedido(idPedido: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${idPedido}`);
  }

  crearPedidoDesdeVenta(data: any): Observable<Pedido> {
    return this.http.post<Pedido>(`${this.baseUrl}/crear-desde-venta`, data);
  }

  actualizarEstado(idPedido: number, estado: string): Observable<void> {
    return this.http.patch<void>(
      `${this.baseUrl}/${idPedido}/estado?estado=${estado}`,
      {} // El cuerpo de la solicitud está vacío
    );
  }

  listarPedidos(): Observable<Pedido[]> {
    return this.http.get<Pedido[]>(`${this.baseUrl}`);
  }

  listarPorEstado(estado: string): Observable<Pedido[]> {
    return this.http.get<Pedido[]>(`${this.baseUrl}/estado/${estado}`);
  }

  listarPorEmail(email: string): Observable<Pedido[]> {
    return this.http.get<Pedido[]>(`${this.baseUrl}/cliente/email/${email}`);
  }

  listarDetallesPedido(idPedido: number): Observable<DetalleVenta[]> {
    return this.http.get<DetalleVenta[]>(`${this.baseUrl}/${idPedido}/venta/detalles`);
  }
}
