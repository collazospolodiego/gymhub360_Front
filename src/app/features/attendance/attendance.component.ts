import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { DataTableComponent, TableCellDirective } from '../../shared/components/data-table/data-table.component';
import { StatusBadgeComponent } from '../../shared/components/status-badge/status-badge.component';
import type { TableColumn } from '../../shared/models/api.model';
import type { Attendance } from '../../shared/models/attendance.model';

@Component({
  selector: 'app-attendance',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatIconModule, PageHeaderComponent, DataTableComponent, StatusBadgeComponent, TableCellDirective],
  template: `
    <div class="page-container">
      <app-page-header title="Asistencias" subtitle="Registro de asistencia a clases.">
        <button mat-raised-button color="primary"><mat-icon>how_to_reg</mat-icon> Registrar Asistencia</button>
      </app-page-header>
      <div class="card card--flush">
        <app-data-table [columns]="columns" [data]="attendances()" emptyIcon="how_to_reg" emptyTitle="Sin registros">
          <ng-template appTableCell="date" let-row>
            <span style="font-size:13px;color:var(--color-text-secondary)">{{ row.date | date:'dd/MM/yyyy HH:mm' }}</span>
          </ng-template>
          <ng-template appTableCell="status" let-row>
            <app-status-badge [label]="getStatusLabel(row.status)" [variant]="getStatusVariant(row.status)" />
          </ng-template>
        </app-data-table>
      </div>
    </div>
  `
})
export class AttendanceComponent {
  readonly attendances = signal<(Attendance & { studentName: string; className: string })[]>([
    { id: 'a1', classId: 'c1', studentId: 'u3', studentName: 'María García',     className: 'CrossFit Avanzado',  date: '2024-01-20T07:00:00Z', status: 'present',  checkedInAt: '2024-01-20T06:58:00Z', createdAt: '', updatedAt: '' },
    { id: 'a2', classId: 'c1', studentId: 'u1', studentName: 'Carlos Rodríguez', className: 'CrossFit Avanzado',  date: '2024-01-20T07:00:00Z', status: 'late',     checkedInAt: '2024-01-20T07:08:00Z', createdAt: '', updatedAt: '' },
    { id: 'a3', classId: 'c2', studentId: 'u4', studentName: 'Ana Martínez',     className: 'Yoga & Mindfulness', date: '2024-01-20T09:30:00Z', status: 'absent',   createdAt: '', updatedAt: '' },
    { id: 'a4', classId: 'c1', studentId: 'u5', studentName: 'Sofia Jiménez',    className: 'CrossFit Avanzado',  date: '2024-01-20T07:00:00Z', status: 'excused',  createdAt: '', updatedAt: '' },
  ]);

  readonly columns: TableColumn[] = [
    { key: 'studentName', label: 'Alumno',  sortable: true },
    { key: 'className',   label: 'Clase',   sortable: true },
    { key: 'date',        label: 'Fecha',   sortable: true },
    { key: 'status',      label: 'Estado',  sortable: false },
  ];

  getStatusVariant(s: string) {
    return ({ present: 'success', late: 'warning', absent: 'danger', excused: 'info' } as Record<string, 'success' | 'warning' | 'danger' | 'info'>)[s] ?? 'neutral';
  }
  getStatusLabel(s: string): string {
    return ({ present: 'Presente', late: 'Tardanza', absent: 'Ausente', excused: 'Justificado' })[s] ?? s;
  }
}
