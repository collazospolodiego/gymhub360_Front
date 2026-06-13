import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';

export interface ConfirmDialogData {
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  type?: 'danger' | 'warning' | 'info';
  icon?: string;
}

@Component({
  selector: 'app-confirm-dialog',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatIconModule, MatDialogModule],
  template: `
    <div class="confirm-dialog">
      <div class="confirm-dialog__header">
        <div class="confirm-dialog__icon" [class]="'confirm-dialog__icon--' + (data.type ?? 'danger')">
          <mat-icon>{{ data.icon ?? iconMap[data.type ?? 'danger'] }}</mat-icon>
        </div>
        <h2 class="confirm-dialog__title" mat-dialog-title>{{ data.title }}</h2>
      </div>

      <mat-dialog-content>
        <p class="confirm-dialog__message">{{ data.message }}</p>
      </mat-dialog-content>

      <mat-dialog-actions align="end">
        <button mat-button (click)="onCancel()">
          {{ data.cancelLabel ?? 'Cancelar' }}
        </button>
        <button
          mat-raised-button
          [color]="data.type === 'info' ? 'primary' : 'warn'"
          (click)="onConfirm()"
        >
          {{ data.confirmLabel ?? 'Confirmar' }}
        </button>
      </mat-dialog-actions>
    </div>
  `,
  styles: [`
    @use '../../../../styles/variables' as v;
    @use '../../../../styles/mixins' as m;

    .confirm-dialog {
      padding: v.$space-2;
      min-width: 360px;
      max-width: 480px;

      &__header {
        display: flex;
        align-items: center;
        gap: v.$space-4;
        margin-bottom: v.$space-2;
      }

      &__icon {
        width: 48px;
        height: 48px;
        border-radius: v.$radius-lg;
        @include m.flex-center;
        flex-shrink: 0;

        mat-icon { font-size: 22px; width: 22px; height: 22px; }

        &--danger  { background: var(--color-danger-bg);  color: var(--color-danger);  }
        &--warning { background: var(--color-warning-bg); color: var(--color-warning); }
        &--info    { background: var(--color-info-bg);    color: var(--color-info);    }
      }

      &__title {
        font-size: v.$text-lg !important;
        font-weight: v.$font-semibold !important;
        padding: 0 !important;
        margin: 0 !important;
      }

      &__message {
        font-size: v.$text-sm;
        color: var(--color-text-secondary);
        line-height: 1.6;
        margin: 0;
      }
    }
  `]
})
export class ConfirmDialogComponent {
  readonly dialogRef = inject(MatDialogRef<ConfirmDialogComponent>);
  readonly data: ConfirmDialogData = inject(MAT_DIALOG_DATA);

  readonly iconMap: Record<string, string> = {
    danger:  'delete_forever',
    warning: 'warning',
    info:    'info',
  };

  onConfirm(): void { this.dialogRef.close(true); }
  onCancel(): void  { this.dialogRef.close(false); }
}
