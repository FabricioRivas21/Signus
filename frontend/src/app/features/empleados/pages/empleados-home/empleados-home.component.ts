import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MessageService } from 'primeng/api';
import { Empleado } from '../../../../core/models/Empleado';
import { AuthService } from '../../../../core/services/auth.service';
import { EmpleadoService } from '../../../../core/services/empleado.service';
import { CardModule } from 'primeng/card';
import { ChartModule } from 'primeng/chart';

@Component({
  selector: 'app-empleados-home',
  standalone: true,
  imports: [CommonModule, CardModule, ChartModule],
  templateUrl: './empleados-home.component.html',
  styleUrl: './empleados-home.component.css',
  providers: [MessageService],
})
export class EmpleadosHomeComponent {
  empleadoActual: Empleado | null = null;
  chartData: any;
  chartOptions: any;
  

  constructor(
    private empleadoService: EmpleadoService,
    private authService: AuthService,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
  this.cargarEmpleadoActual();
  this.initChart();
 }

  cargarEmpleadoActual(): void {
    const decodedToken = this.authService.getDecoded();
    if (!decodedToken || !decodedToken.sub) {
      this.messageService.add({
        severity: 'error',
        summary: 'Error',
        detail: 'No se pudo obtener el email del usuario.',
        life: 3000,
      });
      return;
    }

    const email = decodedToken.sub; 
    this.empleadoService.obtenerEmpleadoPorUsuarioEmail(email).subscribe({
      next: (empleado) => {
        this.empleadoActual = empleado; 
      },
      error: (err) => {
        console.error('Error al obtener el empleado:', err);
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No se pudo cargar la información del empleado.',
          life: 3000,
        });
      },
    });
  }
  initChart() {

  this.chartData = {
    labels: [
      'Lun',
      'Mar',
      'Mié',
      'Jue',
      'Vie',
      'Sáb',
      'Dom'
    ],

    datasets: [
      {
        label: 'Ventas Semanales (S/.)',

        data: [
          1200,
          1900,
          800,
          2100,
          2600,
          3200,
          2800
        ],

        borderColor: '#EE3124',

        backgroundColor: 'rgba(238,49,36,0.15)',

        fill: true,

        tension: 0.4,

        pointRadius: 6,

        pointHoverRadius: 8,

        pointBackgroundColor: '#EE3124',

        pointBorderColor: '#ffffff',

        pointBorderWidth: 2
      }
    ]
  };

  this.chartOptions = {

    responsive: true,

    maintainAspectRatio: false,

    plugins: {

      legend: {

        display: true,

        position: 'top',

        labels: {

          color: '#333',

          font: {
            size: 14,
            weight: 'bold'
          },

          usePointStyle: true
        }
      },

      tooltip: {

        backgroundColor: '#1f1f1f',

        titleColor: '#ffffff',

        bodyColor: '#ffffff'
      }
    },

    scales: {

      x: {

        ticks: {
          color: '#555'
        },

        grid: {
          display: false
        }
      },

      y: {

        beginAtZero: true,

        ticks: {
          color: '#555'
        },

        grid: {
          color: '#e5e5e5'
        }
      }
    }
  };

}
}
