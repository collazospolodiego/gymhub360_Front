import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-public-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet],
  template: `
    <div class="public-layout">
      <router-outlet />
    </div>
  `,
  styles: [`
    .public-layout {
      min-height: 100vh;
      background: var(--color-bg-base);
      display: flex;
      flex-direction: column;
    }
  `]
})
export class PublicLayoutComponent {}
