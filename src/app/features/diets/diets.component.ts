import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { StatusBadgeComponent } from '../../shared/components/status-badge/status-badge.component';
import type { DietPlan } from '../../shared/models/diet.model';

@Component({
  selector: 'app-diets',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatIconModule, PageHeaderComponent, StatusBadgeComponent],
  template: `
    <div class="page-container">
      <app-page-header title="Planes de Dieta" subtitle="Gestiona los planes nutricionales de tus alumnos.">
        <button mat-raised-button color="primary"><mat-icon>add</mat-icon> Nuevo Plan</button>
      </app-page-header>
      <div class="diets-grid">
        @for (d of diets(); track d.id) {
          <div class="diet-card card">
            <div class="diet-card__icon"><mat-icon>restaurant</mat-icon></div>
            <h3 class="diet-card__name">{{ d.name }}</h3>
            <p class="diet-card__desc">{{ d.description }}</p>
            <div class="diet-card__macros">
              <div class="macro"><span class="macro__val">{{ d.dailyCaloriesTarget }}</span><span class="macro__label">kcal</span></div>
              <div class="macro"><span class="macro__val">{{ d.proteinTarget }}g</span><span class="macro__label">Proteína</span></div>
              <div class="macro"><span class="macro__val">{{ d.carbsTarget }}g</span><span class="macro__label">Carbos</span></div>
              <div class="macro"><span class="macro__val">{{ d.fatTarget }}g</span><span class="macro__label">Grasa</span></div>
            </div>
            <div class="diet-card__footer">
              @if (d.isActive) {
                <app-status-badge label="Activo" variant="success" />
              } @else {
                <app-status-badge label="Inactivo" variant="neutral" />
              }
              <button mat-button color="primary"><mat-icon>edit</mat-icon> Editar</button>
            </div>
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    @use '../../../styles/variables' as v;
    @use '../../../styles/mixins' as m;
    .diets-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 20px; }
    .diet-card__icon { width: 44px; height: 44px; border-radius: 12px; background: var(--color-accent-bg); @include m.flex-center; margin-bottom: 12px; mat-icon { color: var(--color-accent); font-size: 22px; width: 22px; height: 22px; } }
    .diet-card__name { font-size: 16px; font-weight: 600; color: var(--color-text-primary); margin: 0 0 6px; }
    .diet-card__desc { font-size: 13px; color: var(--color-text-secondary); margin-bottom: 16px; }
    .diet-card__macros { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin-bottom: 16px; padding: 12px; background: var(--color-bg-sunken); border-radius: 8px; }
    .macro { text-align: center; }
    .macro__val { display: block; font-size: 15px; font-weight: 700; color: var(--color-text-primary); }
    .macro__label { display: block; font-size: 11px; color: var(--color-text-muted); }
    .diet-card__footer { display: flex; justify-content: space-between; align-items: center; padding-top: 12px; border-top: 1px solid var(--color-border); }
  `]
})
export class DietsComponent {
  readonly diets = signal<DietPlan[]>([
    { id: 'd1', trainerId: 't1', studentId: 'u3', name: 'Déficit Calórico — Pérdida de Peso', description: 'Plan hipocalórico con alto contenido proteico', objective: 'Perder 4kg en 8 semanas', dailyCaloriesTarget: 1800, proteinTarget: 180, carbsTarget: 140, fatTarget: 60, meals: [], isActive: true, startDate: '2024-01-15', createdAt: '', updatedAt: '' },
    { id: 'd2', trainerId: 't1', studentId: 'u1', name: 'Volumen Muscular',                   description: 'Superávit calórico para ganancia de masa', objective: 'Ganar músculo limpio', dailyCaloriesTarget: 3200, proteinTarget: 200, carbsTarget: 380, fatTarget: 80, meals: [], isActive: true, startDate: '2024-01-08', createdAt: '', updatedAt: '' },
    { id: 'd3', trainerId: 't1', studentId: 'u5', name: 'Mantenimiento',                      description: 'Dieta equilibrada sin déficit ni superávit', objective: 'Mantenimiento y salud general', dailyCaloriesTarget: 2400, proteinTarget: 160, carbsTarget: 280, fatTarget: 70, meals: [], isActive: false, startDate: '2024-01-01', createdAt: '', updatedAt: '' },
  ]);
}
