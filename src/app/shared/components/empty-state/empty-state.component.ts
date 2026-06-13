import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-empty-state',
  standalone: true,
  imports: [CommonModule, MatIconModule, MatButtonModule],
  template: `
    <div class="empty-state">
      <div class="empty-state__icon">
        <mat-icon>{{ icon }}</mat-icon>
      </div>
      <h3 class="empty-state__title">{{ title }}</h3>
      <p class="empty-state__description">{{ description }}</p>
      @if (actionLabel) {
        <button mat-raised-button color="primary" (click)="action.emit()">
          <mat-icon>{{ actionIcon }}</mat-icon>
          {{ actionLabel }}
        </button>
      }
    </div>
  `,
  styles: [`
    @use '../../../../styles/variables' as v;
    @use '../../../../styles/mixins' as m;

    .empty-state {
      @include m.flex-center;
      flex-direction: column;
      gap: v.$space-4;
      padding: v.$space-16 v.$space-8;
      text-align: center;

      &__icon {
        width: 80px;
        height: 80px;
        border-radius: v.$radius-full;
        background: var(--color-bg-sunken);
        @include m.flex-center;

        mat-icon {
          font-size: 36px;
          width: 36px;
          height: 36px;
          color: var(--color-text-muted);
        }
      }

      &__title {
        font-size: v.$text-xl;
        font-weight: v.$font-semibold;
        color: var(--color-text-primary);
        margin: 0;
      }

      &__description {
        font-size: v.$text-sm;
        color: var(--color-text-secondary);
        max-width: 400px;
        margin: 0;
        line-height: 1.6;
      }
    }
  `]
})
export class EmptyStateComponent {
  @Input() icon        = 'inbox';
  @Input() title       = 'Sin datos';
  @Input() description = 'No hay información disponible en este momento.';
  @Input() actionLabel = '';
  @Input() actionIcon  = 'add';
  @Output() action     = new EventEmitter<void>();
}
