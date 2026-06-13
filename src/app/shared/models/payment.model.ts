export type PaymentStatus = 'pending' | 'completed' | 'failed' | 'refunded' | 'cancelled';
export type PaymentMethod = 'credit_card' | 'debit_card' | 'bank_transfer' | 'cash' | 'paypal' | 'other';

export interface Payment {
  id: string;
  subscriptionId: string;
  studentId: string;
  trainerId: string;
  amount: number;
  currency: string;
  status: PaymentStatus;
  method: PaymentMethod;
  description: string;
  dueDate: string;
  paidAt?: string;
  failureReason?: string;
  transactionId?: string;
  invoiceUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export interface PaymentSummary {
  totalRevenue: number;
  monthlyRevenue: number;
  pendingAmount: number;
  totalPayments: number;
  pendingPayments: number;
  failedPayments: number;
  currency: string;
}

export interface CreatePaymentDto {
  subscriptionId: string;
  amount: number;
  currency: string;
  method: PaymentMethod;
  description: string;
  dueDate: string;
}
