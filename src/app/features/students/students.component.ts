import { Component, inject, signal, computed, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatDividerModule } from '@angular/material/divider';
import { MatDialog } from '@angular/material/dialog';

import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { DataTableComponent } from '../../shared/components/data-table/data-table.component';
import { SearchBarComponent } from '../../shared/components/search-bar/search-bar.component';
import { StatusBadgeComponent, type BadgeVariant } from '../../shared/components/status-badge/status-badge.component';
import { AvatarComponent } from '../../shared/components/avatar/avatar.component';
import { ConfirmDialogComponent } from '../../shared/components/confirm-dialog/confirm-dialog.component';
import { TableCellDirective } from '../../shared/components/data-table/data-table.component';
import { NotificationService } from '../../core/services/notification.service';
import type { TableColumn } from '../../shared/models/api.model';
import type { StudentWithUser } from '../../shared/models/student.model';

@Component({
  selector: 'app-students',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatIconModule,
    MatMenuModule,
    MatDividerModule,
    PageHeaderComponent,
    DataTableComponent,
    SearchBarComponent,
    StatusBadgeComponent,
    AvatarComponent,
    TableCellDirective,
  ],
  templateUrl: './students.component.html',
  styleUrls: ['./students.component.scss'],
})
export class StudentsComponent implements OnInit {
  private readonly dialog  = inject(MatDialog);
  private readonly notify  = inject(NotificationService);

  readonly loading  = signal(false);
  readonly search   = signal('');

  readonly allStudents = signal<StudentWithUser[]>([
    { id: '1', userId: 'u1', trainerId: 't1', firstName: 'María', lastName: 'García',     email: 'maria@example.com',  avatarUrl: '', phone: '+1 555 0101', fitnessGoal: 'weight_loss',   fitnessLevel: 'intermediate', joinDate: '2024-01-15', subscriptionStatus: 'active',   createdAt: '', updatedAt: '' },
    { id: '2', userId: 'u2', trainerId: 't1', firstName: 'Carlos', lastName: 'Rodríguez', email: 'carlos@example.com', avatarUrl: '', phone: '+1 555 0102', fitnessGoal: 'muscle_gain',   fitnessLevel: 'beginner',     joinDate: '2024-02-08', subscriptionStatus: 'active',   createdAt: '', updatedAt: '' },
    { id: '3', userId: 'u3', trainerId: 't1', firstName: 'Ana',    lastName: 'Martínez',  email: 'ana@example.com',    avatarUrl: '', phone: '+1 555 0103', fitnessGoal: 'endurance',     fitnessLevel: 'advanced',     joinDate: '2024-01-22', subscriptionStatus: 'expired',  createdAt: '', updatedAt: '' },
    { id: '4', userId: 'u4', trainerId: 't1', firstName: 'Luis',   lastName: 'Torres',    email: 'luis@example.com',   avatarUrl: '', phone: '+1 555 0104', fitnessGoal: 'general_fitness',fitnessLevel: 'intermediate', joinDate: '2024-03-10', subscriptionStatus: 'active',   createdAt: '', updatedAt: '' },
    { id: '5', userId: 'u5', trainerId: 't1', firstName: 'Sofia',  lastName: 'Jiménez',   email: 'sofia@example.com',  avatarUrl: '', phone: '+1 555 0105', fitnessGoal: 'flexibility',   fitnessLevel: 'beginner',     joinDate: '2024-03-18', subscriptionStatus: 'pending',  createdAt: '', updatedAt: '' },
  ]);

  readonly students = computed(() => {
    const q = this.search().toLowerCase();
    if (!q) return this.allStudents();
    return this.allStudents().filter(s =>
      s.firstName.toLowerCase().includes(q) ||
      s.lastName.toLowerCase().includes(q)  ||
      s.email.toLowerCase().includes(q)
    );
  });

  readonly columns: TableColumn[] = [
    { key: 'firstName',           label: 'Alumno',          sortable: true  },
    { key: 'email',               label: 'Correo',          sortable: true  },
    { key: 'fitnessGoal',         label: 'Objetivo',        sortable: false },
    { key: 'fitnessLevel',        label: 'Nivel',           sortable: false },
    { key: 'subscriptionStatus',  label: 'Membresía',       sortable: false },
    { key: 'joinDate',            label: 'Registro',        sortable: true  },
    { key: 'actions',             label: '',                sortable: false, width: '80px', align: 'right' },
  ];

  ngOnInit(): void {}

  onSearch(term: string): void {
    this.search.set(term);
  }

  getSubscriptionBadge(status: string | undefined): BadgeVariant {
    const map: Record<string, BadgeVariant> = {
      active:    'success',
      expired:   'danger',
      pending:   'warning',
      cancelled: 'neutral',
    };
    return map[status ?? ''] ?? 'neutral';
  }

  getSubscriptionLabel(status: string | undefined): string {
    const map: Record<string, string> = {
      active:    'Activa',
      expired:   'Expirada',
      pending:   'Pendiente',
      cancelled: 'Cancelada',
    };
    return map[status ?? ''] ?? status ?? '—';
  }

  getLevelLabel(level: string): string {
    const map: Record<string, string> = {
      beginner:     'Principiante',
      intermediate: 'Intermedio',
      advanced:     'Avanzado',
    };
    return map[level] ?? level;
  }

  getGoalLabel(goal: string): string {
    const map: Record<string, string> = {
      weight_loss:      'Pérdida de peso',
      muscle_gain:      'Ganar músculo',
      endurance:        'Resistencia',
      flexibility:      'Flexibilidad',
      general_fitness:  'Fitness general',
      rehabilitation:   'Rehabilitación',
    };
    return map[goal] ?? goal;
  }

  onDeleteStudent(student: StudentWithUser): void {
    const ref = this.dialog.open(ConfirmDialogComponent, {
      data: {
        title:        'Eliminar alumno',
        message:      `¿Estás seguro de que deseas eliminar a ${student.firstName} ${student.lastName}? Esta acción no se puede deshacer.`,
        confirmLabel: 'Eliminar',
        type:         'danger',
      }
    });
    ref.afterClosed().subscribe(confirmed => {
      if (confirmed) {
        this.allStudents.update(list => list.filter(s => s.id !== student.id));
        this.notify.success(`Alumno ${student.firstName} eliminado correctamente.`);
      }
    });
  }
}
