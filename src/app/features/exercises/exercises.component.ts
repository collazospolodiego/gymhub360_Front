import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatMenuModule } from '@angular/material/menu';
import { MatDialog } from '@angular/material/dialog';

import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { SearchBarComponent } from '../../shared/components/search-bar/search-bar.component';
import { EmptyStateComponent } from '../../shared/components/empty-state/empty-state.component';
import { StatusBadgeComponent } from '../../shared/components/status-badge/status-badge.component';
import { NotificationService } from '../../core/services/notification.service';
import type { Exercise, MuscleGroup } from '../../shared/models/exercise.model';

@Component({
  selector: 'app-exercises',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatMenuModule,
    PageHeaderComponent,
    SearchBarComponent,
    EmptyStateComponent,
    StatusBadgeComponent,
  ],
  templateUrl: './exercises.component.html',
  styleUrls: ['./exercises.component.scss'],
})
export class ExercisesComponent {
  private readonly notify = inject(NotificationService);
  private readonly dialog = inject(MatDialog);

  readonly search     = signal('');
  readonly activeFilter = signal<MuscleGroup | 'all'>('all');

  readonly exercises = signal<Exercise[]>([
    { id: '1', trainerId: 't1', name: 'Sentadilla',         description: 'Ejercicio compuesto para piernas', instructions: [], muscleGroups: ['quadriceps', 'glutes'], equipment: ['barbell'], difficulty: 'intermediate', isPublic: true, createdAt: '', updatedAt: '' },
    { id: '2', trainerId: 't1', name: 'Press de Banca',     description: 'Ejercicio para pecho',             instructions: [], muscleGroups: ['chest', 'triceps'],      equipment: ['barbell'], difficulty: 'intermediate', isPublic: true, createdAt: '', updatedAt: '' },
    { id: '3', trainerId: 't1', name: 'Dominadas',          description: 'Jalón con peso corporal',          instructions: [], muscleGroups: ['back', 'biceps'],         equipment: ['bodyweight'], difficulty: 'advanced', isPublic: false, createdAt: '', updatedAt: '' },
    { id: '4', trainerId: 't1', name: 'Peso Muerto',        description: 'Levantamiento olímpico',           instructions: [], muscleGroups: ['back', 'hamstrings', 'glutes'], equipment: ['barbell'], difficulty: 'advanced', isPublic: true, createdAt: '', updatedAt: '' },
    { id: '5', trainerId: 't1', name: 'Press Militar',      description: 'Hombros y tríceps',                instructions: [], muscleGroups: ['shoulders', 'triceps'],   equipment: ['barbell', 'dumbbell'], difficulty: 'intermediate', isPublic: true, createdAt: '', updatedAt: '' },
    { id: '6', trainerId: 't1', name: 'Curl de Bíceps',     description: 'Flexión de codo',                  instructions: [], muscleGroups: ['biceps'],                 equipment: ['dumbbell'], difficulty: 'beginner', isPublic: true, createdAt: '', updatedAt: '' },
    { id: '7', trainerId: 't1', name: 'Plancha',            description: 'Isométrico de core',               instructions: [], muscleGroups: ['core'],                   equipment: ['bodyweight'], difficulty: 'beginner', isPublic: true, createdAt: '', updatedAt: '' },
    { id: '8', trainerId: 't1', name: 'Remo con Barra',     description: 'Tracción horizontal',              instructions: [], muscleGroups: ['back', 'biceps'],         equipment: ['barbell'], difficulty: 'intermediate', isPublic: true, createdAt: '', updatedAt: '' },
  ]);

  readonly muscleFilters: { key: MuscleGroup | 'all'; label: string }[] = [
    { key: 'all',         label: 'Todos' },
    { key: 'chest',       label: 'Pecho' },
    { key: 'back',        label: 'Espalda' },
    { key: 'shoulders',   label: 'Hombros' },
    { key: 'biceps',      label: 'Bíceps' },
    { key: 'triceps',     label: 'Tríceps' },
    { key: 'quadriceps',  label: 'Cuádriceps' },
    { key: 'hamstrings',  label: 'Isquiotibiales' },
    { key: 'glutes',      label: 'Glúteos' },
    { key: 'core',        label: 'Core' },
  ];

  readonly filtered = computed(() => {
    let list = this.exercises();
    const q = this.search().toLowerCase();
    const f = this.activeFilter();
    if (q) list = list.filter(e => e.name.toLowerCase().includes(q));
    if (f !== 'all') list = list.filter(e => e.muscleGroups.includes(f));
    return list;
  });

  getDifficultyVariant(d: string) {
    return d === 'beginner' ? 'success' as const : d === 'intermediate' ? 'warning' as const : 'danger' as const;
  }

  getDifficultyLabel(d: string): string {
    return { beginner: 'Principiante', intermediate: 'Intermedio', advanced: 'Avanzado' }[d] ?? d;
  }

  getMuscleLabel(m: string): string {
    const map: Record<string, string> = {
      chest: 'Pecho', back: 'Espalda', shoulders: 'Hombros', biceps: 'Bíceps',
      triceps: 'Tríceps', core: 'Core', glutes: 'Glúteos', quadriceps: 'Cuádriceps',
      hamstrings: 'Isquiotibiales', calves: 'Pantorrillas', forearms: 'Antebrazos', full_body: 'Cuerpo completo',
    };
    return map[m] ?? m;
  }
}
