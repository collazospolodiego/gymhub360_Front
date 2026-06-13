import { Injectable, inject, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { tap, catchError, throwError } from 'rxjs';
import type { Observable } from 'rxjs';

import { TokenService } from './token.service';
import type {
  LoginRequest, RegisterRequest, AuthResponse,
  ForgotPasswordRequest, ResetPasswordRequest
} from '../../shared/models/auth.model';
import type { User } from '../../shared/models/user.model';
import { APP_ROUTES } from '../constants/routes.constant';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http         = inject(HttpClient);
  private readonly router       = inject(Router);
  private readonly tokenService = inject(TokenService);

  private readonly _currentUser = signal<User | null>(
    this.tokenService.getUser<User>()
  );
  private readonly _isLoading   = signal(false);

  readonly currentUser  = this._currentUser.asReadonly();
  readonly isLoading    = this._isLoading.asReadonly();
  readonly isLoggedIn   = computed(() => !!this._currentUser());
  readonly userRole     = computed(() => this._currentUser()?.role ?? null);
  readonly isSuperAdmin = computed(() => this._currentUser()?.role === 'SUPER_ADMIN');
  readonly isTrainer    = computed(() => this._currentUser()?.role === 'ENTRENADOR');
  readonly isStudent    = computed(() => this._currentUser()?.role === 'ALUMNO');

  private readonly baseUrl = `${environment.apiUrl}/auth`;

  login(credentials: LoginRequest): Observable<AuthResponse> {
    this._isLoading.set(true);
    return this.http.post<AuthResponse>(`${this.baseUrl}/login`, credentials).pipe(
      tap(response => this.handleAuthSuccess(response)),
      catchError(err => {
        this._isLoading.set(false);
        return throwError(() => err);
      })
    );
  }

  register(data: RegisterRequest): Observable<AuthResponse> {
    this._isLoading.set(true);
    return this.http.post<AuthResponse>(`${this.baseUrl}/register`, data).pipe(
      tap(response => this.handleAuthSuccess(response)),
      catchError(err => {
        this._isLoading.set(false);
        return throwError(() => err);
      })
    );
  }

  forgotPassword(data: ForgotPasswordRequest): Observable<{ message: string }> {
    return this.http.post<{ message: string }>(`${this.baseUrl}/forgot-password`, data);
  }

  resetPassword(data: ResetPasswordRequest): Observable<{ message: string }> {
    return this.http.post<{ message: string }>(`${this.baseUrl}/reset-password`, data);
  }

  refreshToken(): Observable<AuthResponse> {
    const refreshToken = this.tokenService.getRefreshToken();
    return this.http.post<AuthResponse>(`${this.baseUrl}/refresh`, { refreshToken }).pipe(
      tap(response => {
        this.tokenService.setAccessToken(response.accessToken);
        this.tokenService.setRefreshToken(response.refreshToken);
      })
    );
  }

  logout(): void {
    const refreshToken = this.tokenService.getRefreshToken();
    if (refreshToken) {
      this.http.post(`${this.baseUrl}/logout`, { refreshToken })
        .subscribe({ error: () => {} });
    }
    this.clearSession();
  }

  updateCurrentUser(user: Partial<User>): void {
    const current = this._currentUser();
    if (current) {
      const updated = { ...current, ...user };
      this._currentUser.set(updated);
      this.tokenService.setUser(updated);
    }
  }

  private handleAuthSuccess(response: AuthResponse): void {
    this.tokenService.setAccessToken(response.accessToken);
    this.tokenService.setRefreshToken(response.refreshToken);
    this.tokenService.setUser(response.user);
    this._currentUser.set(response.user);
    this._isLoading.set(false);
    this.redirectByRole(response.user);
  }

  private redirectByRole(user: User): void {
    this.router.navigateByUrl(APP_ROUTES.DASHBOARD);
  }

  private clearSession(): void {
    this.tokenService.clearAll();
    this._currentUser.set(null);
    this.router.navigateByUrl(APP_ROUTES.LOGIN);
  }
}
