import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import type { BodyMeasurement } from '../../shared/models/measurement.model';

@Component({
  selector: 'app-measurements',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatIconModule, PageHeaderComponent],
  template: `
    <div class="page-container">
      <app-page-header title="Mis Medidas" subtitle="Registro de medidas corporales y evolución.">
        <button mat-raised-button color="primary"><mat-icon>add</mat-icon> Nueva Medición</button>
      </app-page-header>
      <div class="measurements-grid">
        @for (m of measurements(); track m.id) {
          <div class="card measurement-card">
            <p class="measurement-card__date">{{ m.date | date:'dd MMMM yyyy' }}</p>
            <div class="measurement-grid">
              @if (m.weight) {
                <div class="measurement-item">
                  <mat-icon>monitor_weight</mat-icon>
                  <div>
                    <span class="measurement-item__val">{{ m.weight }} kg</span>
                    <span class="measurement-item__label">Peso</span>
                  </div>
                </div>
              }
              @if (m.bodyFatPercentage) {
                <div class="measurement-item">
                  <mat-icon>percent</mat-icon>
                  <div>
                    <span class="measurement-item__val">{{ m.bodyFatPercentage }}%</span>
                    <span class="measurement-item__label">% Grasa</span>
                  </div>
                </div>
              }
              @if (m.chest) {
                <div class="measurement-item">
                  <mat-icon>straighten</mat-icon>
                  <div>
                    <span class="measurement-item__val">{{ m.chest }} cm</span>
                    <span class="measurement-item__label">Pecho</span>
                  </div>
                </div>
              }
              @if (m.waist) {
                <div class="measurement-item">
                  <mat-icon>straighten</mat-icon>
                  <div>
                    <span class="measurement-item__val">{{ m.waist }} cm</span>
                    <span class="measurement-item__label">Cintura</span>
                  </div>
                </div>
              }
            </div>
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    @use '../../../styles/variables' as v;
    @use '../../../styles/mixins' as m;
    .measurements-grid { display: flex; flex-direction: column; gap: 16px; }
    .measurement-card__date { font-size: 14px; font-weight: 600; color: var(--color-text-primary); margin-bottom: 12px; }
    .measurement-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 12px; }
    .measurement-item { display: flex; align-items: center; gap: 8px; padding: 10px; background: var(--color-bg-sunken); border-radius: 8px; mat-icon { color: var(--color-primary); font-size: 20px; } }
    .measurement-item__val { display: block; font-size: 15px; font-weight: 700; color: var(--color-text-primary); }
    .measurement-item__label { display: block; font-size: 11px; color: var(--color-text-muted); }
  `]
})
export class MeasurementsComponent {
  readonly measurements = signal<BodyMeasurement[]>([
    { id: 'm1', studentId: 'u3', date: '2024-01-20', weight: 74.5, height: 175, bodyFatPercentage: 18.2, chest: 98, waist: 84, hips: 96, createdAt: '', updatedAt: '' },
    { id: 'm2', studentId: 'u3', date: '2024-01-06', weight: 76.0, height: 175, bodyFatPercentage: 19.1, chest: 99, waist: 86, hips: 97, createdAt: '', updatedAt: '' },
    { id: 'm3', studentId: 'u3', date: '2023-12-23', weight: 77.2, height: 175, bodyFatPercentage: 20.0, chest: 100, waist: 88, hips: 98, createdAt: '', updatedAt: '' },
  ]);
}
