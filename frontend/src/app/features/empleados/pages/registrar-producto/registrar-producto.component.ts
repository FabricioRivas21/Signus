import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductoService } from '../../../../core/services/producto.service';
import { CategoriaService } from '../../../../core/services/categoria.service';
import { UploadService } from '../../../../core/services/upload.service';
import { Categoria } from '../../../../core/models/Categoria';
import { CrearProductoRequest } from '../../../../core/models/requests/CrearProductoRequest';
import { SelectModule } from 'primeng/select';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { TableModule } from 'primeng/table';
import { InputTextarea } from 'primeng/inputtextarea';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';

@Component({
  selector: 'app-registrar-producto',
  standalone: true,
  imports: [CommonModule,FormsModule,SelectModule,CardModule,ButtonModule,InputTextModule,TableModule,InputTextarea,ToastModule],
  templateUrl: './registrar-producto.component.html',
  styleUrl: './registrar-producto.component.css',
  providers: [MessageService]
})
export class RegistrarProductoComponent implements OnInit {

  private uploadService = inject(UploadService);
  private categoriaService = inject(CategoriaService);
  private productoService = inject(ProductoService);
  private messageService = inject(MessageService);

  nombre = '';
  descripcion = '';
  precio!: number;
  estado: boolean = true;
  categoria?: Categoria;

  file?: File;

  categorias: Categoria[] = [];
  categoriasDropdown: { label: string; value: number }[] = [];
  categoriaSeleccionadaId: number | null = null;

  ngOnInit() {
    this.cargarCategorias();
  }

  cargarCategorias(): void {
    this.categoriaService.getCategorias().subscribe({
      next: (data) => {
        this.categorias = data;

        this.categoriasDropdown = this.categorias.map((c) => ({
          label: c.nombre,
          value: c.idCategoria,
        }));
      },
      error: (e) => {
        console.error('Error al cargar categorías:', e);

        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No se pudieron cargar las categorías',
          life: 3000
        });
      },
    });
  }

  onFile(event: any) {
    this.file = event.target.files[0];
  }

  async crear(productoForm: any) {
    try {

      if (!this.categoriaSeleccionadaId) {
        this.messageService.add({
          severity: 'warn',
          summary: 'Advertencia',
          detail: 'Debe seleccionar una categoría',
          life: 3000
        });
        return;
      }

      let urlImagen = '';

      // Subir imagen
      if (this.file) {
        const signed = await this.uploadService
          .getSignedUrl(this.file.name, this.file.type)
          .toPromise();

        await this.uploadService.uploadToGcs(
          signed.uploadUrl,
          this.file
        );

        urlImagen = signed.publicUrl;
      }

      console.log('TIPO ESTADO:', typeof this.estado);
      console.log('VALOR ESTADO:', this.estado);

      const productoPayload: CrearProductoRequest = {
        nombre: this.nombre,
        descripcion: this.descripcion,
        precio: this.precio,
        imagen: urlImagen,
        estado: this.estado,
        categoria: {
          idCategoria: this.categoriaSeleccionadaId
        }
      };

      console.log(productoPayload);

      this.productoService.crearProducto(productoPayload).subscribe({
        next: () => {

          this.messageService.add({
            severity: 'success',
            summary: 'Éxito',
            detail: 'Producto creado correctamente',
            life: 3000
          });
          productoForm.resetForm();
          this.estado = true;

          // Limpiar formulario
          this.nombre = '';
          this.descripcion = '';
          this.precio = 0;
          this.estado = true;
          this.file = undefined;
          this.categoriaSeleccionadaId = null;
        },

        error: (err) => {
          console.error(err);

          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No se pudo crear el producto',
            life: 3000
          });
        }
      });

    } catch (error) {
      console.error(error);

      this.messageService.add({
        severity: 'error',
        summary: 'Error',
        detail: 'Error subiendo imagen o creando producto',
        life: 3000
      });
    }
  }
}