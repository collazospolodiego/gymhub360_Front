import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { StatusBadgeComponent } from '../../shared/components/status-badge/status-badge.component';

import type { Routine } from '../../shared/models/routine.model';

@Component({
  selector: 'app-routines',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatIconModule, PageHeaderComponent, StatusBadgeComponent],
  template: `
    <div class="page-container">
      <app-page-header title="Rutinas" subtitle="Gestiona los planes de entrenamiento de tus alumnos.">
        <button mat-raised-button color="primary"><mat-icon>add</mat-icon> Nueva Rutina</button>
      </app-page-header>
      <div class="routines-grid">
        @for (r of routines(); track r.id) {
          <div class="routine-card card">
            <div class="routine-card__header">
              <h3 class="routine-card__name">{{ r.name }}</h3>
              <app-status-badge [label]="getStatusLabel(r.status)" [variant]="getStatusVariant(r.status)" />
            </div>
            <p class="routine-card__desc">{{ r.description }}</p>
            <div class="routine-card__meta">
              <span><mat-icon>calendar_month</mat-icon> {{ r.durationWeeks }} semanas</span>
              <span><mat-icon>event_repeat</mat-icon> {{ r.daysPerWeek }} días/semana</span>
            </div>
            <div class="routine-card__actions">
              <button mat-button color="primary"><mat-icon>edit</mat-icon> Editar</button>
              <button mat-button><mat-icon>content_copy</mat-icon> Duplicar</button>
            </div>
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    @use '../../../styles/variables' as v;
    .routines-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 20px; }
    .routine-card__header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 8px; }
    .routine-card__name { font-size: 16px; font-weight: 600; color: var(--color-text-primary); margin: 0; }
    .routine-card__desc { font-size: 13px; color: var(--color-text-secondary); margin-bottom: 12px; }
    .routine-card__meta { display: flex; gap: 16px; font-size: 12px; color: var(--color-text-muted); margin-bottom: 12px; }
    .routine-card__meta span { display: flex; align-items: center; gap: 4px; }
    .routine-card__meta mat-icon { font-size: 14px; width: 14px; height: 14px; }
    .routine-card__actions { display: flex; justify-content: space-between; padding-top: 8px; border-top: 1px solid var(--color-border); }
  `]
})
export class RoutinesComponent {
  readonly routines = signal<Routine[]>([
    { id: 'r1', trainerId: 't1', studentId: 'u3', name: 'Hipertrofia Vol. 1', description: 'Programa de ganancia muscular para principiantes', objective: 'muscle_gain', durationWeeks: 8, daysPerWeek: 4, days: [], status: 'active', startDate: '2024-01-15', createdAt: '', updatedAt: '' },
    { id: 'r2', trainerId: 't1', studentId: 'u1', name: 'Pérdida de Peso 12 Semanas', description: 'Circuito metabólico y cardio', objective: 'weight_loss', durationWeeks: 12, daysPerWeek: 5, days: [], status: 'active', startDate: '2024-01-08', createdAt: '', updatedAt: '' },
    { id: 'r3', trainerId: 't1', studentId: 'u4', name: 'Fuerza Máxima', description: 'Periodización lineal para aumento de fuerza', objective: 'strength', durationWeeks: 16, daysPerWeek: 4, days: [], status: 'paused', createdAt: '', updatedAt: '' },
    { id: 'r4', trainerId: 't1', studentId: 'u5', name: 'Resistencia Cardiovascular', description: 'Mejora del VO2 max y resistencia', objective: 'endurance', durationWeeks: 10, daysPerWeek: 6, days: [], status: 'draft', createdAt: '', updatedAt: '' },
  ]);

  getStatusVariant(s: string) {
    return ({ active: 'success', paused: 'warning', completed: 'info', draft: 'neutral' } as Record<string, 'success' | 'warning' | 'info' | 'neutral'>)[s] ?? 'neutral';
  }
  getStatusLabel(s: string): string {
    return ({ active: 'Activa', paused: 'Pausada', completed: 'Completada', draft: 'Borrador' })[s] ?? s;
  }
}
