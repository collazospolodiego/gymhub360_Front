import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';

import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { DataTableComponent, TableCellDirective } from '../../shared/components/data-table/data-table.component';
import { SearchBarComponent } from '../../shared/components/search-bar/search-bar.component';
import { StatusBadgeComponent } from '../../shared/components/status-badge/status-badge.component';
import { AvatarComponent } from '../../shared/components/avatar/avatar.component';
import type { TableColumn } from '../../shared/models/api.model';
import type { TrainerWithUser } from '../../shared/models/trainer.model';

@Component({
  selector: 'app-trainers',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatIconModule, MatMenuModule, PageHeaderComponent, DataTableComponent, SearchBarComponent, StatusBadgeComponent, AvatarComponent, TableCellDirective],
  template: `
    <div class="page-container">
      <app-page-header title="Entrenadores" subtitle="Gestión de entrenadores en la plataforma.">
        <button mat-raised-button color="primary"><mat-icon>add</mat-icon> Nuevo Entrenador</button>
      </app-page-header>
      <div class="card card--flush">
        <div style="padding: 16px 20px; border-bottom: 1px solid var(--color-border)">
          <app-search-bar placeholder="Buscar entrenador..." (searched)="search.set($event)" />
        </div>
        <app-data-table [columns]="columns" [data]="filtered()" emptyIcon="fitness_center" emptyTitle="Sin entrenadores">
          <ng-template appTableCell="firstName" let-row>
            <div style="display:flex;align-items:center;gap:12px">
              <app-avatar [name]="row.firstName + ' ' + row.lastName" size="sm" />
              <div>
                <p style="font-size:14px;font-weight:600;color:var(--color-text-primary)">{{ row.firstName }} {{ row.lastName }}</p>
                <p style="font-size:12px;color:var(--color-text-muted)">{{ row.email }}</p>
              </div>
            </div>
          </ng-template>
          <ng-template appTableCell="activeStudentsCount" let-row>
            <span style="font-weight:600;font-size:14px">{{ row.activeStudentsCount }}</span>
            <span style="font-size:12px;color:var(--color-text-muted)"> / {{ row.maxStudents }}</span>
          </ng-template>
          <ng-template appTableCell="rating" let-row>
            <span style="font-size:14px">⭐ {{ row.rating }}</span>
          </ng-template>
          <ng-template appTableCell="isAvailable" let-row>
            <app-status-badge [label]="row.isAvailable ? 'Disponible' : 'No disponible'" [variant]="row.isAvailable ? 'success' : 'neutral'" />
          </ng-template>
          <ng-template appTableCell="actions" let-row>
            <button mat-icon-button [matMenuTriggerFor]="m" (click)="$event.stopPropagation()"><mat-icon>more_vert</mat-icon></button>
            <mat-menu #m><button mat-menu-item><mat-icon>edit</mat-icon>Editar</button></mat-menu>
          </ng-template>
        </app-data-table>
      </div>
    </div>
  `
})
export class TrainersComponent {
  readonly search = signal('');
  readonly trainers = signal<TrainerWithUser[]>([
    { id: 't1', userId: 'u2', firstName: 'Carlos', lastName: 'González', email: 'carlos@example.com', specialties: ['Fuerza', 'Hipertrofia'], certifications: ['NSCA', 'ACSM'], experience: 8, bio: '', maxStudents: 30, activeStudentsCount: 24, rating: 4.9, totalReviews: 48, isAvailable: true, createdAt: '', updatedAt: '' },
    { id: 't2', userId: 'u4', firstName: 'Ana',    lastName: 'Martínez',  email: 'ana@example.com',    specialties: ['Yoga', 'Pilates'],       certifications: ['RYT-200'],       experience: 5, bio: '', maxStudents: 20, activeStudentsCount: 12, rating: 4.7, totalReviews: 32, isAvailable: true, createdAt: '', updatedAt: '' },
    { id: 't3', userId: 'u6', firstName: 'Pedro',  lastName: 'Sánchez',   email: 'pedro@example.com',  specialties: ['CrossFit', 'HIIT'],       certifications: ['CF-L2'],         experience: 6, bio: '', maxStudents: 25, activeStudentsCount: 25, rating: 4.8, totalReviews: 61, isAvailable: false, createdAt: '', updatedAt: '' },
  ]);

  readonly columns: TableColumn[] = [
    { key: 'firstName',           label: 'Entrenador',  sortable: true  },
    { key: 'experience',          label: 'Experiencia', sortable: true  },
    { key: 'activeStudentsCount', label: 'Alumnos',     sortable: true  },
    { key: 'rating',              label: 'Rating',      sortable: true  },
    { key: 'isAvailable',         label: 'Estado',      sortable: false },
    { key: 'actions',             label: '',            sortable: false, width: '60px', align: 'right' },
  ];

  readonly filtered = computed(() => {
    const q = this.search().toLowerCase();
    return q ? this.trainers().filter(t => t.firstName.toLowerCase().includes(q) || t.email.toLowerCase().includes(q)) : this.trainers();
  });
}
