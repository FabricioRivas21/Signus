import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { Inventario } from '../models/Inventario';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class InventarioService {

  constructor() { }

  private http = inject(HttpClient);

  private baseUrl = environment.apiUrl + '/inventario';

  getInventarios(): Observable<Inventario[]> {
    return this.http.get<Inventario[]>(this.baseUrl);
  }

  getInventarioById(idInventario: number): Observable<Inventario> {
    return this.http.get<Inventario>(`${this.baseUrl}/${idInventario}`);
  }

  crearInventario(data: Inventario): Observable<Inventario> {
    return this.http.post<Inventario>(this.baseUrl, data);
  }

  actualizarInventario(idInventario: number, data: Inventario): Observable<Inventario> {
    return this.http.put<Inventario>(`${this.baseUrl}/${idInventario}`, data);
  }

  eliminarInventario(idInventario: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${idInventario}`);
  }

  getInventarioByProducto(idProducto: number): Observable<Inventario> {
    return this.http.get<Inventario>(`${this.baseUrl}/producto/${idProducto}`);
  }
}
