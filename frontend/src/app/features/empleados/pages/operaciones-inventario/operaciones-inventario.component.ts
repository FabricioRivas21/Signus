import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { TableModule } from 'primeng/table';
import { OperacionInventarioService } from '../../../../core/services/operacion-inventario.service';
import { OperacionInventario } from '../../../../core/models/OperacionInventario';
import { DetalleOperacionInventario } from '../../../../core/models/DetalleOperacionInventario';
import { DialogModule } from 'primeng/dialog';

@Component({
  selector: 'app-operaciones-inventario',
  imports: [CommonModule, CardModule, TableModule, ButtonModule, DialogModule],
  templateUrl: './operaciones-inventario.component.html',
  styleUrl: './operaciones-inventario.component.css',
  standalone: true,
  providers: [MessageService]
})
export class OperacionesInventarioComponent implements OnInit {
  messageService = inject(MessageService);
  operacionService = inject(OperacionInventarioService);

  operaciones: OperacionInventario[] = []; 
  loading = false; 

  detalles: DetalleOperacionInventario[] = []; 
  operacionSeleccionada: OperacionInventario | null = null; 
  mostrarDetalles = false; 

  ngOnInit(): void {
    this.cargarOperaciones();
  }

  cargarOperaciones(): void {
    this.loading = true; 
    this.operacionService.listarOperaciones().subscribe({
      next: (res) => {
        this.operaciones = res; 
        this.loading = false; 
        console.log('Operaciones de inventario cargadas:', res);
      },
      error: (err) => {
        console.error('Error al cargar las operaciones de inventario:', err);
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No se pudieron cargar las operaciones de inventario.',
          life: 3000,
        });
        this.loading = false; 
      },
    });
  }

  verDetalles(idOperacion: number): void {
    this.loading = true; 

    this.operacionService.obtenerOperacionPorId(idOperacion).subscribe({
      next: (operacion) => {
        this.operacionSeleccionada = operacion; 
        this.operacionService.obtenerDetallesPorOperacion(idOperacion).subscribe({
          next: (detalles) => {
            this.detalles = detalles; 
            this.mostrarDetalles = true; 
            this.loading = false; 
          },
          error: (err) => {
            console.error('Error al cargar los detalles de la operación:', err);
            this.messageService.add({
              severity: 'error',
              summary: 'Error',
              detail: 'No se pudieron cargar los detalles de la operación.',
              life: 3000,
            });
            this.loading = false; 
          },
        });
      },
      error: (err) => {
        console.error('Error al cargar la operación:', err);
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No se pudo cargar la operación seleccionada.',
          life: 3000,
        });
        this.loading = false; 
      },
    });
  }
}
