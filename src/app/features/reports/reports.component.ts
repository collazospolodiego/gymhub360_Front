import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { CardMetricComponent } from '../../shared/components/card-metric/card-metric.component';
import type { DashboardMetric } from '../../shared/models/api.model';

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatIconModule, PageHeaderComponent, CardMetricComponent],
  template: `
    <div class="page-container">
      <app-page-header title="Reportes" subtitle="Análisis y métricas de la plataforma.">
        <button mat-stroked-button><mat-icon>download</mat-icon> Exportar PDF</button>
        <button mat-raised-button color="primary"><mat-icon>bar_chart</mat-icon> Generar Reporte</button>
      </app-page-header>
      <div class="grid grid--cols-4" style="margin-bottom: 24px">
        @for (m of metrics; track m.label) {
          <app-card-metric [metric]="m" />
        }
      </div>
      <div class="reports-grid">
        @for (r of reportCards; track r.title) {
          <div class="card report-card">
            <div class="report-card__icon report-card__icon--{{ r.color }}">
              <mat-icon>{{ r.icon }}</mat-icon>
            </div>
            <h3 class="report-card__title">{{ r.title }}</h3>
            <p class="report-card__desc">{{ r.desc }}</p>
            <button mat-button color="primary">Ver reporte <mat-icon>arrow_forward</mat-icon></button>
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    @use '../../../styles/variables' as v;
    @use '../../../styles/mixins' as m;
    .reports-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 20px; }
    .report-card__icon { width: 48px; height: 48px; border-radius: 12px; @include m.flex-center; margin-bottom: 16px; mat-icon { font-size: 24px; } }
    .report-card__icon--primary { background: var(--color-primary-bg); color: var(--color-primary); }
    .report-card__icon--accent  { background: var(--color-accent-bg);  color: var(--color-accent);  }
    .report-card__icon--warning { background: var(--color-warning-bg); color: var(--color-warning); }
    .report-card__icon--info    { background: var(--color-info-bg);    color: var(--color-info);    }
    .report-card__title { font-size: 15px; font-weight: 600; color: var(--color-text-primary); margin: 0 0 8px; }
    .report-card__desc  { font-size: 13px; color: var(--color-text-secondary); margin-bottom: 16px; line-height: 1.5; }
  `]
})
export class ReportsComponent {
  readonly metrics: DashboardMetric[] = [
    { label: 'Ingresos Totales',  value: '$24,560', change: 18, trend: 'up',      icon: 'payments',     color: 'primary' },
    { label: 'Nuevos Alumnos',    value: '127',      change: 5,  trend: 'up',      icon: 'person_add',   color: 'accent'  },
    { label: 'Retención',         value: '94%',      change: 2,  trend: 'up',      icon: 'trending_up',  color: 'info'    },
    { label: 'Pagos Pendientes',  value: '$1,840',   change: -3, trend: 'down',    icon: 'pending',      color: 'warning' },
  ];

  readonly reportCards = [
    { icon: 'payments',      title: 'Reporte Financiero',   desc: 'Ingresos, pagos y proyecciones del mes.',         color: 'primary' },
    { icon: 'people',        title: 'Reporte de Alumnos',   desc: 'Actividad, retención y churn rate.',              color: 'accent'  },
    { icon: 'fitness_center',title: 'Reporte de Rutinas',   desc: 'Adherencia y completitud de entrenamientos.',     color: 'warning' },
    { icon: 'how_to_reg',    title: 'Reporte de Asistencia',desc: 'Estadísticas de asistencia a clases.',            color: 'info'    },
  ];
}
