import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../../core/services/auth.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CardModule } from 'primeng/card';
import { InputText, InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-admin-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, CardModule, InputTextModule, ButtonModule],
  templateUrl: './admin-login.component.html',
  styleUrl: './admin-login.component.css'
})
export class AdminLoginComponent {
  private auth = inject(AuthService);
  private router = inject(Router);

  email = '';
  password = '';
  loading = false;
  errorMsg = '';

  async login() {
    if (!this.email.trim() || !this.password.trim()) {
      this.errorMsg = 'Por favor, complete todos los campos.';
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(this.email)) {
      this.errorMsg = 'Por favor, ingrese un correo válido.';
      return;
    }

    this.loading = true;
    this.errorMsg = '';

    try {
      await this.auth.login('admin', {
        email: this.email,
        password: this.password,
      });

      console.log('TOKEN:', this.auth.getToken());
      console.log('ROLE:', this.auth.getRole());

      this.router.navigateByUrl('/sistema');
    } catch (err) {
      this.errorMsg = 'Credenciales incorrectas';
      console.error(err);
    }

    this.loading = false;
  }
}
