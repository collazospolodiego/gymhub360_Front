export type NotificationType =
  | 'payment_due' | 'payment_received' | 'payment_failed'
  | 'subscription_expiring' | 'subscription_expired'
  | 'class_reminder' | 'class_cancelled'
  | 'routine_assigned' | 'diet_assigned'
  | 'measurement_reminder' | 'goal_achieved'
  | 'system' | 'message';

export type NotificationPriority = 'low' | 'medium' | 'high';

export interface Notification {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  body: string;
  priority: NotificationPriority;
  read: boolean;
  readAt?: string;
  actionUrl?: string;
  metadata?: Record<string, unknown>;
  createdAt: string;
}

export interface NotificationPreferences {
  emailNotifications: boolean;
  pushNotifications: boolean;
  paymentReminders: boolean;
  classReminders: boolean;
  measurementReminders: boolean;
  marketingEmails: boolean;
}
