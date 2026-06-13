export type PlanInterval = 'monthly' | 'quarterly' | 'semi_annual' | 'annual';
export type PlanStatus = 'active' | 'inactive' | 'archived';

export interface PlanFeature {
  key: string;
  label: string;
  included: boolean;
  limit?: number;
}

export interface Plan {
  id: string;
  trainerId?: string;
  name: string;
  description: string;
  price: number;
  currency: string;
  interval: PlanInterval;
  features: PlanFeature[];
  maxStudents?: number;
  trialDays: number;
  status: PlanStatus;
  isPopular: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

export interface CreatePlanDto {
  name: string;
  description: string;
  price: number;
  currency: string;
  interval: PlanInterval;
  features: PlanFeature[];
  maxStudents?: number;
  trialDays?: number;
  isPopular?: boolean;
}
