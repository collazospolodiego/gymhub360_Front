import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { CardMetricComponent } from '../../shared/components/card-metric/card-metric.component';
import type { DashboardMetric } from '../../shared/models/api.model';

@Component({
  selector: 'app-progress',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatIconModule, PageHeaderComponent, CardMetricComponent],
  template: `
    <div class="page-container">
      <app-page-header title="Mi Progreso" subtitle="Evolución de tus métricas de entrenamiento." />
      <div class="grid grid--cols-4" style="margin-bottom: 24px">
        @for (m of metrics; track m.label) {
          <app-card-metric [metric]="m" />
        }
      </div>
      <div class="card" style="min-height: 300px; display: flex; align-items: center; justify-content: center; flex-direction: column; gap: 16px; color: var(--color-text-muted)">
        <mat-icon style="font-size: 64px; width: 64px; height: 64px; color: var(--color-primary)">show_chart</mat-icon>
        <p style="font-size: 16px; font-weight: 600; color: var(--color-text-primary)">Gráficas de Evolución</p>
        <p style="font-size: 14px; color: var(--color-text-secondary); max-width: 400px; text-align: center">
          Aquí se mostrarán las gráficas interactivas de tu progreso en peso, medidas y rendimiento.
        </p>
      </div>
    </div>
  `
})
export class ProgressComponent {
  readonly metrics: DashboardMetric[] = [
    { label: 'Peso Actual',         value: '74.5 kg',  change: -3.7, trend: 'down', icon: 'monitor_weight',        color: 'primary', changeLabel: 'desde inicio' },
    { label: 'Sesiones Totales',    value: '38',       change: 8,    trend: 'up',   icon: 'fitness_center',        color: 'accent',  changeLabel: 'este mes' },
    { label: 'Racha',               value: '12 días',  change: 12,   trend: 'up',   icon: 'local_fire_department', color: 'warning', changeLabel: 'consecutivos' },
    { label: 'Grasa Corporal',      value: '18.2%',    change: -2.1, trend: 'down', icon: 'percent',               color: 'info',    changeLabel: 'vs inicio' },
  ];
}
