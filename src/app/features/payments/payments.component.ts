import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';

import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { DataTableComponent } from '../../shared/components/data-table/data-table.component';
import { SearchBarComponent } from '../../shared/components/search-bar/search-bar.component';
import { StatusBadgeComponent, type BadgeVariant } from '../../shared/components/status-badge/status-badge.component';
import { CardMetricComponent } from '../../shared/components/card-metric/card-metric.component';
import { TableCellDirective } from '../../shared/components/data-table/data-table.component';
import type { Payment } from '../../shared/models/payment.model';
import type { TableColumn, DashboardMetric } from '../../shared/models/api.model';

@Component({
  selector: 'app-payments',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatIconModule,
    MatMenuModule,
    PageHeaderComponent,
    DataTableComponent,
    SearchBarComponent,
    StatusBadgeComponent,
    CardMetricComponent,
    TableCellDirective,
  ],
  templateUrl: './payments.component.html',
  styleUrls: ['./payments.component.scss'],
})
export class PaymentsComponent {
  readonly search   = signal('');
  readonly payments = signal<(Payment & { studentName: string })[]>([
    { id: 'p1', subscriptionId: 's1', studentId: 'u1', trainerId: 't1', studentName: 'María García',     amount: 99,  currency: 'USD', status: 'completed', method: 'credit_card', description: 'Plan Profesional — Enero', dueDate: '2024-01-15', paidAt: '2024-01-15', transactionId: 'TXN001', createdAt: '2024-01-01', updatedAt: '' },
    { id: 'p2', subscriptionId: 's2', studentId: 'u2', trainerId: 't1', studentName: 'Carlos Rodríguez', amount: 49,  currency: 'USD', status: 'pending',   method: 'bank_transfer', description: 'Plan Básico — Enero',    dueDate: '2024-01-20', createdAt: '2024-01-01', updatedAt: '' },
    { id: 'p3', subscriptionId: 's3', studentId: 'u3', trainerId: 't1', studentName: 'Ana Martínez',     amount: 99,  currency: 'USD', status: 'failed',    method: 'credit_card', description: 'Plan Profesional — Enero', dueDate: '2024-01-18', failureReason: 'Fondos insuficientes', createdAt: '2024-01-01', updatedAt: '' },
    { id: 'p4', subscriptionId: 's4', studentId: 'u4', trainerId: 't1', studentName: 'Luis Torres',      amount: 199, currency: 'USD', status: 'completed', method: 'paypal',      description: 'Plan Enterprise — Enero', dueDate: '2024-01-10', paidAt: '2024-01-10', createdAt: '2024-01-01', updatedAt: '' },
    { id: 'p5', subscriptionId: 's5', studentId: 'u5', trainerId: 't1', studentName: 'Sofia Jiménez',    amount: 49,  currency: 'USD', status: 'refunded',  method: 'credit_card', description: 'Plan Básico — Enero',    dueDate: '2024-01-05', paidAt: '2024-01-05', createdAt: '2024-01-01', updatedAt: '' },
  ]);

  readonly metrics: DashboardMetric[] = [
    { label: 'Total Cobrado',      value: '$347', icon: 'payments',          color: 'primary', change: 15, trend: 'up',   changeLabel: 'este mes' },
    { label: 'Pagos Pendientes',   value: '$49',  icon: 'pending_actions',   color: 'warning', change: -5, trend: 'down', changeLabel: '' },
    { label: 'Pagos Fallidos',     value: '$99',  icon: 'error_outline',     color: 'danger',  change: 2,  trend: 'up',   changeLabel: '' },
    { label: 'Total Transacciones',value: '5',    icon: 'receipt_long',      color: 'info',    change: 2,  trend: 'up',   changeLabel: 'este mes' },
  ];

  readonly columns: TableColumn[] = [
    { key: 'studentName',  label: 'Alumno',      sortable: true  },
    { key: 'description',  label: 'Concepto',    sortable: false },
    { key: 'amount',       label: 'Monto',       sortable: true, align: 'right' },
    { key: 'method',       label: 'Método',      sortable: false },
    { key: 'status',       label: 'Estado',      sortable: true  },
    { key: 'dueDate',      label: 'Vencimiento', sortable: true  },
    { key: 'actions',      label: '',            sortable: false, width: '60px', align: 'right' },
  ];

  readonly filtered = computed(() => {
    const q = this.search().toLowerCase();
    return q ? this.payments().filter(p => p.studentName.toLowerCase().includes(q)) : this.payments();
  });

  getStatusVariant(s: string): BadgeVariant {
    return ({ completed: 'success', pending: 'warning', failed: 'danger', refunded: 'info', cancelled: 'neutral' } as Record<string, BadgeVariant>)[s] ?? 'neutral';
  }

  getStatusLabel(s: string): string {
    return ({ completed: 'Completado', pending: 'Pendiente', failed: 'Fallido', refunded: 'Reembolsado', cancelled: 'Cancelado' })[s] ?? s;
  }

  getMethodLabel(m: string): string {
    return ({ credit_card: 'Tarjeta', bank_transfer: 'Transferencia', cash: 'Efectivo', paypal: 'PayPal', debit_card: 'Débito' })[m] ?? m;
  }
}
