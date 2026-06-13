import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export type BadgeVariant = 'success' | 'danger' | 'warning' | 'info' | 'primary' | 'neutral' | 'accent';

@Component({
  selector: 'app-status-badge',
  standalone: true,
  imports: [CommonModule],
  template: `
    <span class="badge" [class]="'badge--' + variant">
      @if (dot) { <span class="badge__dot"></span> }
      {{ label }}
    </span>
  `,
  styles: [`
    @use '../../../../styles/variables' as v;

    .badge {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 2px v.$space-2;
      border-radius: v.$radius-full;
      font-size: v.$text-xs;
      font-weight: v.$font-semibold;
      white-space: nowrap;

      &__dot {
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: currentColor;
      }

      &--success { background: var(--color-accent-bg);  color: var(--color-accent);  }
      &--danger  { background: var(--color-danger-bg);  color: var(--color-danger);  }
      &--warning { background: var(--color-warning-bg); color: var(--color-warning); }
      &--info    { background: var(--color-info-bg);    color: var(--color-info);    }
      &--primary { background: var(--color-primary-bg); color: var(--color-primary); }
      &--neutral { background: var(--color-bg-sunken);  color: var(--color-text-secondary); }
      &--accent  { background: var(--color-accent-bg);  color: var(--color-accent);  }
    }
  `]
})
export class StatusBadgeComponent {
  @Input({ required: true }) label!: string;
  @Input() variant: BadgeVariant = 'neutral';
  @Input() dot = true;
}
