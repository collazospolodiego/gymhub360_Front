import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

import { AuthService } from '../../../core/auth/auth.service';
import { APP_ROUTES } from '../../../core/constants/routes.constant';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
  ],
  template: `
    <div class="forgot-page">
      <div class="forgot-card">
        <a [routerLink]="routes.LOGIN" class="forgot-card__back">
          <mat-icon>arrow_back</mat-icon>
          Volver al inicio de sesión
        </a>

        <div class="forgot-card__icon">
          <mat-icon>lock_reset</mat-icon>
        </div>

        @if (!sent()) {
          <h2 class="forgot-card__title">¿Olvidaste tu contraseña?</h2>
          <p class="forgot-card__subtitle">
            Ingresa tu correo electrónico y te enviaremos un enlace para restablecer tu contraseña.
          </p>

          @if (error()) {
            <div class="forgot-card__error">
              <mat-icon>error_outline</mat-icon>
              {{ error() }}
            </div>
          }

          <form [formGroup]="form" (ngSubmit)="onSubmit()">
            <mat-form-field appearance="outline" class="w-full">
              <mat-label>Correo electrónico</mat-label>
              <input matInput type="email" formControlName="email" placeholder="tu@email.com" autocomplete="email" />
              <mat-icon matPrefix>email</mat-icon>
              @if (form.get('email')?.errors?.['email'] && form.get('email')?.touched) {
                <mat-error>Correo inválido</mat-error>
              }
            </mat-form-field>

            <button
              mat-raised-button
              color="primary"
              type="submit"
              class="forgot-card__submit"
              [disabled]="form.invalid || loading()"
            >
              @if (loading()) {
                <ng-container><mat-spinner diameter="20" /> Enviando...</ng-container>
              } @else {
                <ng-container><mat-icon>send</mat-icon> Enviar enlace</ng-container>
              }
            </button>
          </form>
        } @else {
          <h2 class="forgot-card__title">¡Correo enviado!</h2>
          <p class="forgot-card__subtitle">
            Revisa tu bandeja de entrada. Te enviamos un enlace para restablecer tu contraseña.
          </p>
          <div class="forgot-card__success">
            <mat-icon>check_circle</mat-icon>
            <span>Si no ves el correo, revisa tu carpeta de spam.</span>
          </div>
          <button mat-raised-button color="primary" [routerLink]="routes.LOGIN" class="forgot-card__submit">
            <mat-icon>login</mat-icon>
            Ir al inicio de sesión
          </button>
        }
      </div>
    </div>
  `,
  styles: [`
    @use '../../../../styles/variables' as v;
    @use '../../../../styles/mixins' as m;

    .forgot-page {
      min-height: 100vh;
      background: var(--color-bg-base);
      @include m.flex-center;
      padding: v.$space-8 v.$space-4;
    }

    .forgot-card {
      width: 100%;
      max-width: 440px;

      &__back {
        display: inline-flex;
        align-items: center;
        gap: v.$space-2;
        font-size: v.$text-sm;
        color: var(--color-text-secondary);
        text-decoration: none;
        margin-bottom: v.$space-8;
        transition: color v.$transition-fast;
        &:hover { color: var(--color-primary); }
        mat-icon { font-size: 18px; width: 18px; height: 18px; }
      }

      &__icon {
        width: 64px;
        height: 64px;
        border-radius: v.$radius-xl;
        background: var(--color-primary-bg);
        @include m.flex-center;
        margin-bottom: v.$space-6;
        mat-icon { font-size: 32px; width: 32px; height: 32px; color: var(--color-primary); }
      }

      &__title {
        font-size: v.$text-3xl;
        font-weight: v.$font-bold;
        color: var(--color-text-primary);
        margin-bottom: v.$space-3;
      }

      &__subtitle {
        font-size: v.$text-sm;
        color: var(--color-text-secondary);
        line-height: 1.6;
        margin-bottom: v.$space-6;
      }

      &__error {
        display: flex;
        align-items: center;
        gap: v.$space-2;
        padding: v.$space-3 v.$space-4;
        background: var(--color-danger-bg);
        border-radius: v.$radius-lg;
        color: var(--color-danger);
        font-size: v.$text-sm;
        margin-bottom: v.$space-4;
        mat-icon { font-size: 18px; width: 18px; }
      }

      &__success {
        display: flex;
        align-items: center;
        gap: v.$space-2;
        padding: v.$space-3 v.$space-4;
        background: var(--color-accent-bg);
        border-radius: v.$radius-lg;
        color: var(--color-accent);
        font-size: v.$text-sm;
        margin-bottom: v.$space-6;
        mat-icon { font-size: 18px; width: 18px; }
      }

      &__submit {
        width: 100%;
        height: 48px !important;
        font-size: v.$text-base !important;
        display: flex !important;
        align-items: center;
        justify-content: center;
        gap: v.$space-2;
        margin-top: v.$space-4;
      }
    }
  `]
})
export class ForgotPasswordComponent {
  private readonly fb = inject(FormBuilder);
  readonly auth       = inject(AuthService);
  readonly routes     = APP_ROUTES;

  readonly sent    = signal(false);
  readonly loading = signal(false);
  readonly error   = signal('');

  readonly form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
  });

  onSubmit(): void {
    if (this.form.invalid) return;
    this.loading.set(true);
    this.error.set('');
    this.auth.forgotPassword({ email: this.form.value.email! }).subscribe({
      next:  () => { this.sent.set(true); this.loading.set(false); },
      error: (err) => {
        this.error.set(err.error?.message ?? 'Error al enviar el correo.');
        this.loading.set(false);
      }
    });
  }
}
