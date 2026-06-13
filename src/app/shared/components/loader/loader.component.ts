import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-loader',
  standalone: true,
  imports: [CommonModule, MatProgressSpinnerModule],
  template: `
    @if (overlay) {
      <div class="loader-overlay">
        <div class="loader-overlay__content">
          <mat-spinner [diameter]="48" color="primary" />
          @if (message) {
            <p class="loader-overlay__message">{{ message }}</p>
          }
        </div>
      </div>
    } @else {
      <div class="loader-inline" [class]="'loader-inline--' + size">
        <mat-spinner [diameter]="spinnerSize()" color="primary" />
        @if (message) {
          <span class="loader-inline__message">{{ message }}</span>
        }
      </div>
    }
  `,
  styles: [`
    @use '../../../../styles/variables' as v;
    @use '../../../../styles/mixins' as m;

    .loader-overlay {
      position: fixed;
      inset: 0;
      background: var(--color-bg-overlay);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 9999;
      backdrop-filter: blur(4px);

      &__content {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: v.$space-4;
        background: var(--color-bg-surface);
        border-radius: var(--radius-card);
        padding: v.$space-8;
        box-shadow: var(--shadow-dropdown);
      }

      &__message {
        font-size: v.$text-sm;
        color: var(--color-text-secondary);
        font-weight: v.$font-medium;
      }
    }

    .loader-inline {
      display: flex;
      align-items: center;
      gap: v.$space-3;
      padding: v.$space-4;

      &--full {
        justify-content: center;
        width: 100%;
        padding: v.$space-12;
      }

      &__message {
        font-size: v.$text-sm;
        color: var(--color-text-secondary);
      }
    }
  `]
})
export class LoaderComponent {
  @Input() overlay = false;
  @Input() message = '';
  @Input() size: 'sm' | 'md' | 'full' = 'md';

  spinnerSize(): number {
    return this.size === 'sm' ? 20 : this.size === 'full' ? 40 : 28;
  }
}
