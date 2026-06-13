import { Component, inject, computed } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatMenuModule } from '@angular/material/menu';
import { MatBadgeModule } from '@angular/material/badge';
import { MatDividerModule } from '@angular/material/divider';

import { AuthService } from '../../auth/auth.service';
import { ThemeService } from '../../services/theme.service';
import { SidebarService } from '../../services/sidebar.service';
import {
  ADMIN_MENU_ITEMS,
  TRAINER_MENU_ITEMS,
  STUDENT_MENU_ITEMS
} from '../../constants/roles.constant';

@Component({
  selector: 'app-dashboard-layout',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    MatButtonModule,
    MatIconModule,
    MatTooltipModule,
    MatMenuModule,
    MatBadgeModule,
    MatDividerModule,
  ],
  templateUrl: './dashboard-layout.component.html',
  styleUrls: ['./dashboard-layout.component.scss'],
})
export class DashboardLayoutComponent {
  readonly auth    = inject(AuthService);
  readonly theme   = inject(ThemeService);
  readonly sidebar = inject(SidebarService);

  readonly menuItems = computed(() => {
    switch (this.auth.userRole()) {
      case 'SUPER_ADMIN': return ADMIN_MENU_ITEMS;
      case 'ENTRENADOR':  return TRAINER_MENU_ITEMS;
      case 'ALUMNO':      return STUDENT_MENU_ITEMS;
      default:            return [];
    }
  });

  readonly userInitials = computed(() => {
    const user = this.auth.currentUser();
    if (!user) return 'U';
    return `${user.firstName[0]}${user.lastName[0]}`.toUpperCase();
  });

  readonly userDisplayName = computed(() => {
    const user = this.auth.currentUser();
    if (!user) return '';
    return `${user.firstName} ${user.lastName}`;
  });

  onLogout(): void {
    this.auth.logout();
  }
}
