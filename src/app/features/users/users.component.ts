import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';

import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { DataTableComponent, TableCellDirective } from '../../shared/components/data-table/data-table.component';
import { SearchBarComponent } from '../../shared/components/search-bar/search-bar.component';
import { StatusBadgeComponent, type BadgeVariant } from '../../shared/components/status-badge/status-badge.component';
import { AvatarComponent } from '../../shared/components/avatar/avatar.component';
import type { TableColumn } from '../../shared/models/api.model';
import type { User } from '../../shared/models/user.model';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatIconModule, MatMenuModule, PageHeaderComponent, DataTableComponent, SearchBarComponent, StatusBadgeComponent, AvatarComponent, TableCellDirective],
  template: `
    <div class="page-container">
      <app-page-header title="Usuarios" subtitle="Gestión de todos los usuarios de la plataforma.">
        <button mat-raised-button color="primary"><mat-icon>person_add</mat-icon> Nuevo Usuario</button>
      </app-page-header>

      <div class="card card--flush">
        <div style="padding: 16px 20px; border-bottom: 1px solid var(--color-border)">
          <app-search-bar placeholder="Buscar usuario..." (searched)="search.set($event)" />
        </div>
        <app-data-table [columns]="columns" [data]="filtered()" emptyIcon="group" emptyTitle="Sin usuarios">
          <ng-template appTableCell="firstName" let-row>
            <div style="display:flex;align-items:center;gap:12px">
              <app-avatar [name]="row.firstName + ' ' + row.lastName" size="sm" />
              <div>
                <p style="font-size:14px;font-weight:600;color:var(--color-text-primary)">{{ row.firstName }} {{ row.lastName }}</p>
                <p style="font-size:12px;color:var(--color-text-muted)">{{ row.email }}</p>
              </div>
            </div>
          </ng-template>
          <ng-template appTableCell="role" let-row>
            <app-status-badge [label]="row.role" [variant]="getRoleBadge(row.role)" [dot]="false" />
          </ng-template>
          <ng-template appTableCell="status" let-row>
            <app-status-badge [label]="getStatusLabel(row.status)" [variant]="getStatusBadge(row.status)" />
          </ng-template>
          <ng-template appTableCell="createdAt" let-row>
            <span style="font-size:13px;color:var(--color-text-secondary)">{{ row.createdAt | date:'dd/MM/yyyy' }}</span>
          </ng-template>
          <ng-template appTableCell="actions" let-row>
            <button mat-icon-button [matMenuTriggerFor]="m" (click)="$event.stopPropagation()"><mat-icon>more_vert</mat-icon></button>
            <mat-menu #m><button mat-menu-item><mat-icon>edit</mat-icon>Editar</button><button mat-menu-item><mat-icon color="warn">block</mat-icon>Suspender</button></mat-menu>
          </ng-template>
        </app-data-table>
      </div>
    </div>
  `
})
export class UsersComponent {
  readonly search = signal('');
  readonly users = signal<User[]>([
    { id: 'u1', email: 'admin@gymhub360.com',    firstName: 'Admin',   lastName: 'Sistema',   role: 'SUPER_ADMIN', status: 'active', createdAt: '2024-01-01', updatedAt: '' },
    { id: 'u2', email: 'carlos.t@example.com',   firstName: 'Carlos',  lastName: 'Trainer',   role: 'ENTRENADOR',  status: 'active', createdAt: '2024-01-05', updatedAt: '' },
    { id: 'u3', email: 'maria.s@example.com',    firstName: 'María',   lastName: 'Student',   role: 'ALUMNO',      status: 'active', createdAt: '2024-01-10', updatedAt: '' },
    { id: 'u4', email: 'ana.t@example.com',      firstName: 'Ana',     lastName: 'Trainer2',  role: 'ENTRENADOR',  status: 'inactive', createdAt: '2024-01-12', updatedAt: '' },
    { id: 'u5', email: 'luis.s@example.com',     firstName: 'Luis',    lastName: 'Student2',  role: 'ALUMNO',      status: 'suspended', createdAt: '2024-02-01', updatedAt: '' },
  ]);

  readonly columns: TableColumn[] = [
    { key: 'firstName', label: 'Usuario',  sortable: true },
    { key: 'role',      label: 'Rol',      sortable: true },
    { key: 'status',    label: 'Estado',   sortable: true },
    { key: 'createdAt', label: 'Creado',   sortable: true },
    { key: 'actions',   label: '',         sortable: false, width: '60px', align: 'right' },
  ];

  readonly filtered = computed(() => {
    const q = this.search().toLowerCase();
    return q ? this.users().filter(u =>
      u.firstName.toLowerCase().includes(q) || u.email.toLowerCase().includes(q)
    ) : this.users();
  });

  getRoleBadge(r: string): BadgeVariant {
    const map: Partial<Record<string, BadgeVariant>> = { SUPER_ADMIN: 'primary', ENTRENADOR: 'accent', ALUMNO: 'info' };
    return map[r] ?? 'neutral';
  }
  getStatusBadge(s: string): BadgeVariant {
    return ({ active: 'success', inactive: 'neutral', suspended: 'danger', pending: 'warning' } as Record<string, BadgeVariant>)[s] ?? 'neutral';
  }
  getStatusLabel(s: string): string {
    return ({ active: 'Activo', inactive: 'Inactivo', suspended: 'Suspendido', pending: 'Pendiente' })[s] ?? s;
  }
}
