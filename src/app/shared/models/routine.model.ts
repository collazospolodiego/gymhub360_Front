import type { Exercise } from './exercise.model';

export type RoutineStatus = 'active' | 'paused' | 'completed' | 'draft';
export type WeekDay = 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday';

export interface RoutineExercise {
  id: string;
  exerciseId: string;
  exercise?: Exercise;
  sets: number;
  reps?: number;
  duration?: number;
  restSeconds: number;
  weight?: number;
  notes?: string;
  order: number;
}

export interface RoutineDay {
  id: string;
  day: WeekDay;
  name: string;
  exercises: RoutineExercise[];
  estimatedDuration: number;
}

export interface Routine {
  id: string;
  trainerId: string;
  studentId: string;
  name: string;
  description?: string;
  objective?: string;
  durationWeeks: number;
  daysPerWeek: number;
  days: RoutineDay[];
  status: RoutineStatus;
  startDate?: string;
  endDate?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateRoutineDto {
  studentId: string;
  name: string;
  description?: string;
  objective?: string;
  durationWeeks: number;
  daysPerWeek: number;
}
