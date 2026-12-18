import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { MetodoPago } from '../models/MetodoPago';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MetodoPagoService {

  constructor() { }

  private http = inject(HttpClient);

  private baseUrl = environment.apiUrl + '/metodos-pago';

  listarMetodosPago(): Observable<MetodoPago[]> {
    return this.http.get<MetodoPago[]>(this.baseUrl);
  }

  obtenerMetodoPagoPorId(idMetodo: string): Observable<MetodoPago> {
    return this.http.get<MetodoPago>(`${this.baseUrl}/${idMetodo}`);
  }

  crearMetodoPago(metodoPago: MetodoPago): Observable<MetodoPago> {
    return this.http.post<MetodoPago>(this.baseUrl, metodoPago);
  }

  actualizarMetodoPago(idMetodo: string, metodoPago: Partial<MetodoPago>): Observable<MetodoPago> {
    return this.http.put<MetodoPago>(`${this.baseUrl}/${idMetodo}`, metodoPago);
  }

  eliminarMetodoPago(idMetodo: string): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${idMetodo}`);
  }

  obtenerMetodoPagoPorNombre(nombre: string): Observable<MetodoPago> {
    return this.http.get<MetodoPago>(`${this.baseUrl}/nombre/${nombre}`);
  }
}
