import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductoService } from '../../../../core/services/producto.service';
import { Producto } from '../../../../core/models/Producto';
import { CommonModule } from '@angular/common';
import { Button } from 'primeng/button';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { Inventario } from '../../../../core/models/Inventario';
import { InventarioService } from '../../../../core/services/inventario.service';
import { CarritoService } from '../../../../core/services/carrito.service';

@Component({
  selector: 'app-producto-detalle',
  standalone: true,
  imports: [CommonModule, Button, ToastModule],
  providers: [MessageService],
  templateUrl: './producto-detalle.component.html',
  styleUrl: './producto-detalle.component.css',
})
export class ProductoDetalleComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private productoService = inject(ProductoService);
  private inventarioService = inject(InventarioService);
  private carritoService = inject(CarritoService);
  private messageService = inject(MessageService);

  producto?: Producto;
  inventario?: Inventario;
  agregando = false;

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.productoService.getProductoById(id).subscribe({
      next: (p) => {
        this.producto = p;
        this.inventarioService.getInventarioByProducto(p.idProducto).subscribe({
          next: (inv) => (this.inventario = inv),
          error: (err) => console.error(err),
        });
      },
      error: (err) => console.error(err),
    });
  }

  async agregarAlCarrito(): Promise<void> {
    if (!this.producto) return;

    this.agregando = true;

    try {
      await this.carritoService.addProducto(this.producto.idProducto, 1);
      this.messageService.add({
        severity: 'success',
        summary: 'Agregado',
        detail: `${this.producto.nombre} se agregó al carrito`,
      });
    } catch (err) {
      console.error(err);
      this.messageService.add({
        severity: 'error',
        summary: 'Error',
        detail: 'No se pudo agregar el producto al carrito',
      });
    } finally {
      this.agregando = false;
    }
  }
}