import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import {
  ReactiveFormsModule, FormBuilder, Validators, type AbstractControl
} from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

import { AuthService } from '../../../core/auth/auth.service';
import { APP_ROUTES } from '../../../core/constants/routes.constant';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatCheckboxModule,
    MatProgressSpinnerModule,
  ],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent {
  private readonly fb   = inject(FormBuilder);
  readonly auth         = inject(AuthService);
  readonly routes       = APP_ROUTES;

  readonly showPassword = signal(false);
  readonly error        = signal('');

  readonly features = [
    { icon: 'fitness_center',   title: 'Rutinas Personalizadas', desc: 'Planes de entrenamiento adaptados a cada alumno' },
    { icon: 'restaurant',       title: 'Planes Nutricionales',   desc: 'Dietas y seguimiento de macronutrientes' },
    { icon: 'trending_up',      title: 'Seguimiento de Progreso',desc: 'Mediciones y fotos de evolución en tiempo real' },
    { icon: 'payments',         title: 'Gestión de Pagos',       desc: 'Control de suscripciones y pagos automatizado' },
  ];

  readonly form = this.fb.group({
    email:    ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    remember: [false],
  });

  get emailCtrl():    AbstractControl { return this.form.get('email')!; }
  get passwordCtrl(): AbstractControl { return this.form.get('password')!; }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.error.set('');
    const { email, password } = this.form.value as { email: string; password: string };

    this.auth.login({ email, password }).subscribe({
      error: (err) => {
        this.error.set(err.error?.message ?? 'Credenciales incorrectas. Intenta de nuevo.');
      }
    });
  }
}
