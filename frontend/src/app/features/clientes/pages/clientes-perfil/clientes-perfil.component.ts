import { Component, inject, signal } from '@angular/core';
import { ClienteService } from '../../../../core/services/cliente.service';
import { AuthService } from '../../../../core/services/auth.service';
import { Cliente } from '../../../../core/models/Cliente';
import { CommonModule } from '@angular/common';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { MessageService } from 'primeng/api';
import { FormsModule } from '@angular/forms';
import { ToastModule } from 'primeng/toast';
import { ProgressSpinnerModule } from 'primeng/progressspinner';

@Component({
  selector: 'app-clientes-perfil',
  standalone: true,
  imports: [CommonModule, InputTextModule, ButtonModule, CardModule, FormsModule, ToastModule, ProgressSpinnerModule],
  templateUrl: './clientes-perfil.component.html',
  styleUrl: './clientes-perfil.component.css',
  providers: [MessageService],
})
export class ClientesPerfilComponent {
  private clienteService = inject(ClienteService);
  private auth = inject(AuthService);
  private messageService = inject(MessageService);

  cliente: Cliente = {
    idCliente: 0,
    nombres: '',
    apellidos: '',
    dni: '',
    telefono: '',
    direccion: '',
    departamento: '',
    provincia: '',
    distrito: ''
  }; 
  loading = true;

  editMode = true; 
  originalCliente: Cliente | null = null; 

  ngOnInit() {
    this.cargarCliente();
  }

  cargarCliente() {
    const email = this.auth.getDecoded()?.sub;

    if (!email) {
      this.loading = false; 
      return;
    }

    this.clienteService.obtenerClientePorEmail(email).subscribe({
      next: (c) => {
        this.cliente = c; 
        this.originalCliente = { ...c }; 
        this.loading = false; 
      },
      error: (err) => {
        console.error('Error cargando cliente:', err);
        this.loading = false; 
      }
    });
  }

  habilitarEdicion() {
    this.editMode = true; 
  }

  cancelarEdicion() {
    if (this.originalCliente) {
      this.cliente = { ...this.originalCliente };
    }
    this.editMode = false; 
  }

  async actualizarCliente() {
    console.log('Cliente antes de actualizar:', this.cliente);

    if (!this.cliente) return;

    this.loading = true;

    try {
      const clienteActualizado = await this.clienteService.actualizarCliente(this.cliente).toPromise();
      console.log('Cliente actualizado:', clienteActualizado); 

      this.messageService.add({
        severity: 'success',
        summary: 'Perfil Actualizado',
        detail: 'Tu información ha sido actualizada exitosamente.',
        life: 3000
      });


      await this.sleep(1200); 
      window.location.reload(); 
    } catch (err) {
      console.error('Error al actualizar cliente:', err);

      this.messageService.add({
        severity: 'error',
        summary: 'Error',
        detail: 'Hubo un problema al actualizar tu información.',
        life: 3000
      });
    } finally {
      this.loading = false;
      this.editMode = false; 
    }
  }

  private sleep(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}
