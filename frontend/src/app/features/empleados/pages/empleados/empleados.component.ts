import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { MessageService } from 'primeng/api';
import { CardModule } from 'primeng/card';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { ToastModule } from 'primeng/toast';

import { EmpleadoService } from '../../../../core/services/empleado.service';
import { Empleado } from '../../../../core/models/Empleado';
import { EmpleadoRegisterRequest } from '../../../../core/models/EmpleadoRegisterRequest';

@Component({
  selector: 'app-empleados',
  standalone: true,
  imports: [CommonModule, CardModule, TableModule, ButtonModule, FormsModule, DialogModule, InputTextModule, ToastModule],
  templateUrl: './empleados.component.html',
  styleUrl: './empleados.component.css',
  providers: [MessageService],
})
export class EmpleadosComponent {
  private empleadoService = inject(EmpleadoService);
  private messageService = inject(MessageService);

  empleados: Empleado[] = [];
  loading = false;

  ngOnInit(): void {
    this.cargarEmpleados();
  }

  cargarEmpleados(): void {
    this.loading = true; 
    this.empleadoService.listarEmpleados().subscribe({
      next: (data) => {
        this.empleados = data; 
        this.loading = false; 
      },
      error: (err) => {
        console.error('Error al cargar los empleados:', err);
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No se pudieron cargar los empleados.',
          life: 3000,
        });
        this.loading = false; 
      },
    });
  }
  mostrarModal = false;
  nuevoEmpleado: EmpleadoRegisterRequest = {
  email: '',
  password: '',
  nombres: '',
  apellidos: '',
  dni: '',
  telefono: '',
  rol: 'VENTAS'
};

abrirModal() {
  this.mostrarModal = true;
}

cerrarModal() {
  this.mostrarModal = false;

  this.nuevoEmpleado = {
    email: '',
    password: '',
    nombres: '',
    apellidos: '',
    dni: '',
    telefono: '',
    rol: 'VENTAS'
  };
}

crearEmpleado(): void {

  console.log('INICIO');

  this.empleadoService
    .registrarEmpleadoSistema(this.nuevoEmpleado)
    .subscribe({

      next: (resp) => {

        console.log('RESPUESTA OK', resp);

        this.messageService.add({
          severity: 'success',
          summary: 'Éxito',
          detail: 'Nuevo empleado registrado',
          life: 3000
        });

        console.log('ANTES DE CERRAR');

        this.cerrarModal();

        console.log('ANTES DE RECARGAR');

        this.cargarEmpleados();

        console.log('FIN');

      },

      error: (err) => {

        console.log('ERROR COMPLETO:', err);
        console.log('ERROR BODY:', err.error);

        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Error al registrar empleado',
          life: 3000
        });

      }

    });

  }
}
