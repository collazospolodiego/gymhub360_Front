import type { Plan } from './plan.model';

export type SubscriptionStatus = 'active' | 'trialing' | 'past_due' | 'cancelled' | 'expired' | 'paused';

export interface Subscription {
  id: string;
  studentId: string;
  trainerId: string;
  planId: string;
  plan?: Plan;
  status: SubscriptionStatus;
  startDate: string;
  endDate: string;
  trialEndDate?: string;
  cancelledAt?: string;
  cancelReason?: string;
  autoRenew: boolean;
  price: number;
  currency: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateSubscriptionDto {
  studentId: string;
  planId: string;
  startDate: string;
  autoRenew?: boolean;
}
