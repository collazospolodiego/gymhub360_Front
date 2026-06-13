import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { EmptyStateComponent } from '../../shared/components/empty-state/empty-state.component';

import type { Notification, NotificationType } from '../../shared/models/notification.model';

@Component({
  selector: 'app-notifications',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatIconModule, PageHeaderComponent, EmptyStateComponent],
  templateUrl: './notifications.component.html',
  styleUrls: ['./notifications.component.scss'],
})
export class NotificationsComponent {
  readonly notifications = signal<Notification[]>([
    { id: 'n1', userId: 'u1', type: 'payment_received',     title: 'Pago recibido',          body: 'Carlos Rodríguez realizó su pago mensual por $99.',              priority: 'high',   read: false, createdAt: '2024-01-20T10:30:00Z' },
    { id: 'n2', userId: 'u1', type: 'class_reminder',       title: 'Clase mañana',            body: 'CrossFit Avanzado mañana a las 07:00 AM — 12 alumnos inscritos.', priority: 'medium', read: false, createdAt: '2024-01-20T09:00:00Z' },
    { id: 'n3', userId: 'u1', type: 'subscription_expiring',title: 'Suscripción por vencer',  body: 'La membresía de Ana Martínez vence en 3 días.',                   priority: 'high',   read: false, createdAt: '2024-01-20T08:15:00Z' },
    { id: 'n4', userId: 'u1', type: 'goal_achieved',        title: '¡Meta alcanzada!',        body: 'Luis Torres alcanzó su objetivo de peso. ¡Felicitaciones!',       priority: 'medium', read: true,  createdAt: '2024-01-19T16:00:00Z' },
    { id: 'n5', userId: 'u1', type: 'payment_failed',       title: 'Pago fallido',            body: 'El cobro automático de Ana Martínez fue rechazado.',              priority: 'high',   read: true,  createdAt: '2024-01-19T12:00:00Z' },
    { id: 'n6', userId: 'u1', type: 'routine_assigned',     title: 'Nueva rutina asignada',   body: 'Se asignó la rutina "Hipertrofia Vol. 4" a María García.',         priority: 'low',    read: true,  createdAt: '2024-01-18T14:30:00Z' },
  ]);

  readonly unreadCount = computed(() => this.notifications().filter(n => !n.read).length);

  markAllRead(): void {
    this.notifications.update(list => list.map(n => ({ ...n, read: true })));
  }

  markRead(id: string): void {
    this.notifications.update(list =>
      list.map(n => n.id === id ? { ...n, read: true } : n)
    );
  }

  getTypeIcon(type: NotificationType): string {
    const map: Record<NotificationType, string> = {
      payment_received:      'payments',
      payment_due:           'pending_actions',
      payment_failed:        'error',
      subscription_expiring: 'card_membership',
      subscription_expired:  'card_membership',
      class_reminder:        'event',
      class_cancelled:       'event_busy',
      routine_assigned:      'fitness_center',
      diet_assigned:         'restaurant',
      measurement_reminder:  'straighten',
      goal_achieved:         'emoji_events',
      system:                'info',
      message:               'message',
    };
    return map[type] ?? 'notifications';
  }

  getTypeColor(type: NotificationType): string {
    const map: Record<string, string> = {
      payment_received: 'success', payment_failed: 'danger', payment_due: 'warning',
      subscription_expiring: 'warning', class_reminder: 'info', goal_achieved: 'success',
    };
    return map[type] ?? 'neutral';
  }

  formatTime(date: string): string {
    const diff = (Date.now() - new Date(date).getTime()) / 1000;
    if (diff < 60)   return 'Ahora';
    if (diff < 3600) return `Hace ${Math.floor(diff / 60)} min`;
    if (diff < 86400) return `Hace ${Math.floor(diff / 3600)}h`;
    return `Hace ${Math.floor(diff / 86400)} días`;
  }
}
