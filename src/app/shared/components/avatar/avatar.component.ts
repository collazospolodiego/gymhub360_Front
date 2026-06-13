import { Component, Input, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

@Component({
  selector: 'app-avatar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div
      class="avatar"
      [class]="'avatar--' + size"
      [class.avatar--online]="online"
      [title]="name"
    >
      @if (src && !imgError()) {
        <img
          [src]="src"
          [alt]="name"
          (error)="imgError.set(true)"
          class="avatar__img"
        />
      } @else {
        <span class="avatar__initials">{{ initials() }}</span>
      }
      @if (online !== undefined) {
        <span class="avatar__status" [class.avatar__status--online]="online"></span>
      }
    </div>
  `,
  styleUrls: ['./avatar.component.scss'],
})
export class AvatarComponent {
  @Input() src?: string;
  @Input() name = '';
  @Input() size: AvatarSize = 'md';
  @Input() online?: boolean;

  readonly imgError = signal(false);

  readonly initials = computed(() => {
    if (!this.name) return '?';
    const parts = this.name.trim().split(' ');
    if (parts.length === 1) return parts[0][0].toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  });
}
