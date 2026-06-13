import { Component, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';

import { AuthService } from '../../core/auth/auth.service';
import { CardMetricComponent } from '../../shared/components/card-metric/card-metric.component';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import type { DashboardMetric } from '../../shared/models/api.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    MatButtonModule,
    MatIconModule,
    MatProgressBarModule,
    CardMetricComponent,
    PageHeaderComponent,
  ],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
})
export class DashboardComponent {
  readonly auth = inject(AuthService);

  // ---- Super Admin metrics ----
  readonly adminMetrics: DashboardMetric[] = [
    { label: 'Usuarios Totales',      value: '1,284',  change: 12,  trend: 'up',   icon: 'group',          color: 'primary', changeLabel: 'vs mes anterior' },
    { label: 'Entrenadores Activos',  value: '48',     change: 4,   trend: 'up',   icon: 'fitness_center', color: 'accent',  changeLabel: 'vs mes anterior' },
    { label: 'Alumnos Activos',       value: '936',    change: 8,   trend: 'up',   icon: 'people',         color: 'info',    changeLabel: 'vs mes anterior' },
    { label: 'Ingresos del Mes',      value: '$24,560', change: 18, trend: 'up',   icon: 'payments',       color: 'warning', changeLabel: 'vs mes anterior' },
    { label: 'Nuevos Registros',      value: '127',    change: -3,  trend: 'down', icon: 'person_add',     color: 'danger',  changeLabel: 'vs mes anterior' },
    { label: 'Suscripciones Activas', value: '892',    change: 6,   trend: 'up',   icon: 'card_membership',color: 'primary', changeLabel: 'vs mes anterior' },
  ];

  // ---- Trainer metrics ----
  readonly trainerMetrics: DashboardMetric[] = [
    { label: 'Alumnos Activos',    value: '24',     change: 2,  trend: 'up',   icon: 'people',          color: 'primary', changeLabel: 'este mes' },
    { label: 'Pagos Pendientes',   value: '$1,200', change: -5, trend: 'down', icon: 'pending_actions', color: 'warning', changeLabel: 'por cobrar' },
    { label: 'Rutinas Activas',    value: '18',     change: 3,  trend: 'up',   icon: 'fitness_center',  color: 'accent',  changeLabel: 'en curso' },
    { label: 'Clases Esta Semana', value: '12',     change: 0,  trend: 'neutral', icon: 'event',         color: 'info',    changeLabel: 'programadas' },
    { label: 'Ingresos del Mes',   value: '$3,840', change: 15, trend: 'up',   icon: 'payments',        color: 'accent',  changeLabel: 'vs mes anterior' },
    { label: 'Tasa Asistencia',    value: '94%',    change: 2,  trend: 'up',   icon: 'how_to_reg',      color: 'primary', changeLabel: 'promedio' },
  ];

  // ---- Student metrics ----
  readonly studentMetrics: DashboardMetric[] = [
    { label: 'Peso Actual',       value: '74 kg',  change: -3,  trend: 'down', icon: 'monitor_weight', color: 'primary', changeLabel: 'vs inicio' },
    { label: 'Sesiones Completadas', value: '38',  change: 8,   trend: 'up',   icon: 'fitness_center', color: 'accent',  changeLabel: 'este mes' },
    { label: 'Racha Actual',      value: '12 días',change: 12,  trend: 'up',   icon: 'local_fire_department', color: 'warning', changeLabel: 'consecutivos' },
    { label: 'Membresía',         value: '18 días',change: -18, trend: 'down', icon: 'card_membership', color: 'info',    changeLabel: 'restantes' },
  ];

  readonly metrics = computed(() => {
    switch (this.auth.userRole()) {
      case 'SUPER_ADMIN': return this.adminMetrics;
      case 'ENTRENADOR':  return this.trainerMetrics;
      case 'ALUMNO':      return this.studentMetrics;
      default:            return [];
    }
  });

  readonly greeting = computed(() => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Buenos días';
    if (hour < 18) return 'Buenas tardes';
    return 'Buenas noches';
  });

  readonly recentActivity = [
    { icon: 'person_add',   text: 'Carlos Mendoza se registró como alumno',      time: 'Hace 5 min',   type: 'success' },
    { icon: 'payments',     text: 'Pago recibido de Ana García — $120',           time: 'Hace 22 min',  type: 'primary' },
    { icon: 'fitness_center', text: 'Rutina "Hipertrofia Vol. 3" actualizada',   time: 'Hace 1 hora',  type: 'info' },
    { icon: 'event',        text: 'Clase de CrossFit mañana a las 7:00 AM',      time: 'Hace 2 horas', type: 'warning' },
    { icon: 'trending_up',  text: 'Lucas Torres alcanzó su objetivo de peso',    time: 'Hace 3 horas', type: 'success' },
  ];

  readonly upcomingClasses = [
    { name: 'CrossFit Avanzado',     time: 'Mañana 07:00',   enrolled: 12, max: 15 },
    { name: 'Yoga & Flexibilidad',   time: 'Mañana 09:30',   enrolled: 8,  max: 10 },
    { name: 'HIIT Circuit',          time: 'Jue 18:00',      enrolled: 14, max: 20 },
  ];

  readonly trainerQuickActions = [
    { icon: 'person_add',    label: 'Nuevo Alumno',   route: '/dashboard/students',  color: 'primary' },
    { icon: 'fitness_center',label: 'Nueva Rutina',   route: '/dashboard/routines',  color: 'accent' },
    { icon: 'restaurant',    label: 'Nueva Dieta',    route: '/dashboard/diets',     color: 'warning' },
    { icon: 'event',         label: 'Nueva Clase',    route: '/dashboard/classes',   color: 'info' },
  ];

  readonly adminQuickActions = [
    { icon: 'person_add',    label: 'Nuevo Usuario',      route: '/dashboard/users',    color: 'primary' },
    { icon: 'card_membership', label: 'Nuevo Plan',       route: '/dashboard/plans',    color: 'accent' },
    { icon: 'bar_chart',     label: 'Ver Reportes',       route: '/dashboard/reports',  color: 'info' },
    { icon: 'settings',      label: 'Configuración',      route: '/dashboard/settings', color: 'warning' },
  ];

  readonly studentQuickActions = [
    { icon: 'fitness_center', label: 'Ver Rutina',       route: '/dashboard/my-routines',     color: 'primary' },
    { icon: 'restaurant',     label: 'Ver Dieta',        route: '/dashboard/my-diets',        color: 'accent' },
    { icon: 'straighten',     label: 'Registrar Medida', route: '/dashboard/my-measurements', color: 'warning' },
    { icon: 'trending_up',    label: 'Mi Progreso',      route: '/dashboard/my-progress',     color: 'info' },
  ];

  getEnrollmentPercent(enrolled: number, max: number): number {
    return Math.round((enrolled / max) * 100);
  }
}
