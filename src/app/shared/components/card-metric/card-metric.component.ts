import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import type { DashboardMetric } from '../../models/api.model';

@Component({
  selector: 'app-card-metric',
  standalone: true,
  imports: [CommonModule, MatIconModule],
  template: `
    <div class="metric-card" [class]="'metric-card--' + (metric.color ?? 'primary')">
      <div class="metric-card__icon">
        <mat-icon>{{ metric.icon }}</mat-icon>
      </div>
      <div class="metric-card__body">
        <p class="metric-card__label">{{ metric.label }}</p>
        <p class="metric-card__value">{{ metric.value }}</p>
        @if (metric.change !== undefined) {
          <p class="metric-card__change" [class.positive]="metric.trend === 'up'" [class.negative]="metric.trend === 'down'">
            <mat-icon class="metric-card__trend-icon">
              {{ metric.trend === 'up' ? 'trending_up' : metric.trend === 'down' ? 'trending_down' : 'trending_flat' }}
            </mat-icon>
            {{ metric.change > 0 ? '+' : '' }}{{ metric.change }}%
            @if (metric.changeLabel) {
              <span class="metric-card__change-label">{{ metric.changeLabel }}</span>
            }
          </p>
        }
      </div>
    </div>
  `,
  styleUrls: ['./card-metric.component.scss'],
})
export class CardMetricComponent {
  @Input({ required: true }) metric!: DashboardMetric;
}
