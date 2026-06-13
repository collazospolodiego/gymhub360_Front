import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';

import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { StatusBadgeComponent } from '../../shared/components/status-badge/status-badge.component';
import type { GymClass } from '../../shared/models/class.model';

@Component({
  selector: 'app-classes',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatIconModule, MatProgressBarModule, PageHeaderComponent, StatusBadgeComponent],
  template: `
    <div class="page-container">
      <app-page-header title="Clases" subtitle="Gestiona las clases programadas.">
        <button mat-raised-button color="primary"><mat-icon>add</mat-icon> Nueva Clase</button>
      </app-page-header>
      <div class="classes-grid">
        @for (c of classes(); track c.id) {
          <div class="class-card card">
            <div class="class-card__header">
              <div class="class-card__icon">
                <mat-icon>{{ c.type === 'online' ? 'video_call' : 'fitness_center' }}</mat-icon>
              </div>
              <app-status-badge [label]="getStatusLabel(c.status)" [variant]="getStatusVariant(c.status)" />
            </div>
            <h3 class="class-card__name">{{ c.name }}</h3>
            <div class="class-card__meta">
              <span><mat-icon>schedule</mat-icon> {{ c.startTime | date:'dd/MM HH:mm' }}</span>
              <span><mat-icon>place</mat-icon> {{ c.location ?? 'Online' }}</span>
            </div>
            <div class="class-card__enrollment">
              <div class="class-card__enrollment-text">
                <span>Alumnos</span>
                <span>{{ c.currentEnrollment }} / {{ c.maxCapacity }}</span>
              </div>
              <mat-progress-bar mode="determinate" [value]="(c.currentEnrollment / c.maxCapacity) * 100" color="primary" />
            </div>
            <div class="class-card__actions">
              <button mat-button><mat-icon>people</mat-icon> Ver asistencia</button>
              <button mat-icon-button><mat-icon>edit</mat-icon></button>
            </div>
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    @use '../../../styles/variables' as v;
    @use '../../../styles/mixins' as m;
    .classes-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 20px; }
    .class-card__header { @include m.flex-between; margin-bottom: 12px; }
    .class-card__icon { width: 44px; height: 44px; border-radius: 12px; background: var(--color-primary-bg); @include m.flex-center; mat-icon { color: var(--color-primary); font-size: 22px; } }
    .class-card__name { font-size: 16px; font-weight: 600; color: var(--color-text-primary); margin: 0 0 8px; }
    .class-card__meta { display: flex; flex-direction: column; gap: 4px; font-size: 12px; color: var(--color-text-muted); margin-bottom: 12px; }
    .class-card__meta span { display: flex; align-items: center; gap: 4px; mat-icon { font-size: 14px; } }
    .class-card__enrollment { margin-bottom: 12px; }
    .class-card__enrollment-text { @include m.flex-between; font-size: 12px; color: var(--color-text-secondary); margin-bottom: 4px; }
    .class-card__actions { @include m.flex-between; padding-top: 8px; border-top: 1px solid var(--color-border); }
  `]
})
export class ClassesComponent {
  readonly classes = signal<GymClass[]>([
    { id: 'c1', trainerId: 't1', name: 'CrossFit Avanzado',    description: '', type: 'group',    status: 'scheduled',   maxCapacity: 15, currentEnrollment: 12, startTime: '2024-01-21T07:00:00Z', endTime: '2024-01-21T08:00:00Z', location: 'Sala Principal', recurrent: true, createdAt: '', updatedAt: '' },
    { id: 'c2', trainerId: 't1', name: 'Yoga & Mindfulness',   description: '', type: 'group',    status: 'scheduled',   maxCapacity: 10, currentEnrollment: 8,  startTime: '2024-01-21T09:30:00Z', endTime: '2024-01-21T10:30:00Z', location: 'Sala Yoga',      recurrent: true, createdAt: '', updatedAt: '' },
    { id: 'c3', trainerId: 't1', name: 'Sesión Individual',    description: '', type: 'individual',status: 'scheduled',   maxCapacity: 1,  currentEnrollment: 1,  startTime: '2024-01-21T11:00:00Z', endTime: '2024-01-21T12:00:00Z', location: 'Sala VIP',       recurrent: false, createdAt: '', updatedAt: '' },
    { id: 'c4', trainerId: 't1', name: 'HIIT Online',          description: '', type: 'online',   status: 'scheduled',   maxCapacity: 20, currentEnrollment: 16, startTime: '2024-01-22T18:00:00Z', endTime: '2024-01-22T19:00:00Z', meetingUrl: 'https://meet.example.com', recurrent: true, createdAt: '', updatedAt: '' },
  ]);

  getStatusVariant(s: string) {
    return ({ scheduled: 'info', in_progress: 'warning', completed: 'success', cancelled: 'danger' } as Record<string, 'info' | 'warning' | 'success' | 'danger'>)[s] ?? 'neutral';
  }
  getStatusLabel(s: string): string {
    return ({ scheduled: 'Programada', in_progress: 'En curso', completed: 'Completada', cancelled: 'Cancelada' })[s] ?? s;
  }
}
