import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-page-header',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="page-header">
      <div class="page-header__info">
        <h1 class="page-header__title">{{ title }}</h1>
        @if (subtitle) {
          <p class="page-header__subtitle">{{ subtitle }}</p>
        }
      </div>
      <div class="page-header__actions">
        <ng-content />
      </div>
    </div>
  `,
  styles: [`
    @use '../../../../styles/variables' as v;

    .page-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: v.$space-6;
      gap: v.$space-4;
      flex-wrap: wrap;

      @media (max-width: v.$bp-sm) {
        flex-direction: column;
        align-items: flex-start;
      }

      &__info {}

      &__title {
        font-size: v.$text-2xl;
        font-weight: v.$font-bold;
        color: var(--color-text-primary);
        line-height: 1.2;
      }

      &__subtitle {
        font-size: v.$text-sm;
        color: var(--color-text-secondary);
        margin-top: v.$space-1;
      }

      &__actions {
        display: flex;
        align-items: center;
        gap: v.$space-3;
        flex-shrink: 0;
        flex-wrap: wrap;
      }
    }
  `]
})
export class PageHeaderComponent {
  @Input({ required: true }) title!: string;
  @Input() subtitle = '';
}
