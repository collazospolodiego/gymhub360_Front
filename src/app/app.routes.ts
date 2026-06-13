import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { publicGuard } from './core/guards/public.guard';
import { roleGuard } from './core/guards/role.guard';
import { PublicLayoutComponent } from './core/layouts/public-layout/public-layout.component';
import { DashboardLayoutComponent } from './core/layouts/dashboard-layout/dashboard-layout.component';

export const routes: Routes = [
  // ===== Public Routes =====
  {
    path: 'auth',
    component: PublicLayoutComponent,
    canActivate: [publicGuard],
    children: [
      { path: '', redirectTo: 'login', pathMatch: 'full' },
      {
        path: 'login',
        loadComponent: () =>
          import('./features/auth/login/login.component').then(m => m.LoginComponent),
        title: 'Iniciar Sesión — GymHub360',
      },
      {
        path: 'register',
        loadComponent: () =>
          import('./features/auth/register/register.component').then(m => m.RegisterComponent),
        title: 'Crear Cuenta — GymHub360',
      },
      {
        path: 'forgot-password',
        loadComponent: () =>
          import('./features/auth/forgot-password/forgot-password.component').then(m => m.ForgotPasswordComponent),
        title: 'Recuperar Contraseña — GymHub360',
      },
    ],
  },

  // ===== Dashboard Routes (Protected) =====
  {
    path: 'dashboard',
    component: DashboardLayoutComponent,
    canActivate: [authGuard],
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./features/dashboard/dashboard.component').then(m => m.DashboardComponent),
        title: 'Dashboard — GymHub360',
      },
      // SUPER_ADMIN
      {
        path: 'users',
        loadComponent: () =>
          import('./features/users/users.component').then(m => m.UsersComponent),
        canActivate: [roleGuard],
        data: { roles: ['SUPER_ADMIN'] },
        title: 'Usuarios — GymHub360',
      },
      {
        path: 'trainers',
        loadComponent: () =>
          import('./features/trainers/trainers.component').then(m => m.TrainersComponent),
        canActivate: [roleGuard],
        data: { roles: ['SUPER_ADMIN'] },
        title: 'Entrenadores — GymHub360',
      },
      {
        path: 'reports',
        loadComponent: () =>
          import('./features/reports/reports.component').then(m => m.ReportsComponent),
        canActivate: [roleGuard],
        data: { roles: ['SUPER_ADMIN', 'ENTRENADOR'] },
        title: 'Reportes — GymHub360',
      },
      // ENTRENADOR
      {
        path: 'students',
        loadComponent: () =>
          import('./features/students/students.component').then(m => m.StudentsComponent),
        canActivate: [roleGuard],
        data: { roles: ['ENTRENADOR'] },
        title: 'Alumnos — GymHub360',
      },
      {
        path: 'exercises',
        loadComponent: () =>
          import('./features/exercises/exercises.component').then(m => m.ExercisesComponent),
        canActivate: [roleGuard],
        data: { roles: ['ENTRENADOR'] },
        title: 'Ejercicios — GymHub360',
      },
      {
        path: 'routines',
        loadComponent: () =>
          import('./features/routines/routines.component').then(m => m.RoutinesComponent),
        canActivate: [roleGuard],
        data: { roles: ['ENTRENADOR', 'ALUMNO'] },
        title: 'Rutinas — GymHub360',
      },
      {
        path: 'diets',
        loadComponent: () =>
          import('./features/diets/diets.component').then(m => m.DietsComponent),
        canActivate: [roleGuard],
        data: { roles: ['ENTRENADOR', 'ALUMNO'] },
        title: 'Dietas — GymHub360',
      },
      {
        path: 'classes',
        loadComponent: () =>
          import('./features/classes/classes.component').then(m => m.ClassesComponent),
        canActivate: [roleGuard],
        data: { roles: ['ENTRENADOR'] },
        title: 'Clases — GymHub360',
      },
      {
        path: 'attendance',
        loadComponent: () =>
          import('./features/attendance/attendance.component').then(m => m.AttendanceComponent),
        canActivate: [roleGuard],
        data: { roles: ['ENTRENADOR'] },
        title: 'Asistencias — GymHub360',
      },
      // Shared
      {
        path: 'plans',
        loadComponent: () =>
          import('./features/plans/plans.component').then(m => m.PlansComponent),
        canActivate: [roleGuard],
        data: { roles: ['SUPER_ADMIN', 'ENTRENADOR'] },
        title: 'Planes — GymHub360',
      },
      {
        path: 'payments',
        loadComponent: () =>
          import('./features/payments/payments.component').then(m => m.PaymentsComponent),
        canActivate: [roleGuard],
        data: { roles: ['SUPER_ADMIN', 'ENTRENADOR', 'ALUMNO'] },
        title: 'Pagos — GymHub360',
      },
      // ALUMNO
      {
        path: 'my-routines',
        loadComponent: () =>
          import('./features/routines/routines.component').then(m => m.RoutinesComponent),
        canActivate: [roleGuard],
        data: { roles: ['ALUMNO'] },
        title: 'Mis Rutinas — GymHub360',
      },
      {
        path: 'my-diets',
        loadComponent: () =>
          import('./features/diets/diets.component').then(m => m.DietsComponent),
        canActivate: [roleGuard],
        data: { roles: ['ALUMNO'] },
        title: 'Mi Dieta — GymHub360',
      },
      {
        path: 'my-progress',
        loadComponent: () =>
          import('./features/progress/progress.component').then(m => m.ProgressComponent),
        canActivate: [roleGuard],
        data: { roles: ['ALUMNO'] },
        title: 'Mi Progreso — GymHub360',
      },
      {
        path: 'my-measurements',
        loadComponent: () =>
          import('./features/measurements/measurements.component').then(m => m.MeasurementsComponent),
        canActivate: [roleGuard],
        data: { roles: ['ALUMNO'] },
        title: 'Mis Medidas — GymHub360',
      },
      {
        path: 'my-payments',
        loadComponent: () =>
          import('./features/payments/payments.component').then(m => m.PaymentsComponent),
        canActivate: [roleGuard],
        data: { roles: ['ALUMNO'] },
        title: 'Mis Pagos — GymHub360',
      },
      // Global
      {
        path: 'notifications',
        loadComponent: () =>
          import('./features/notifications/notifications.component').then(m => m.NotificationsComponent),
        title: 'Notificaciones — GymHub360',
      },
      {
        path: 'profile',
        loadComponent: () =>
          import('./features/profile/profile.component').then(m => m.ProfileComponent),
        title: 'Mi Perfil — GymHub360',
      },
    ],
  },

  { path: '',   redirectTo: 'auth/login', pathMatch: 'full' },
  { path: '**', redirectTo: 'auth/login' },
];
