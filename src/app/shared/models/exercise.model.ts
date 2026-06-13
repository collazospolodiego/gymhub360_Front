export type MuscleGroup =
  | 'chest' | 'back' | 'shoulders' | 'biceps' | 'triceps'
  | 'forearms' | 'core' | 'glutes' | 'quadriceps' | 'hamstrings'
  | 'calves' | 'full_body' | 'cardio';

export type Equipment =
  | 'barbell' | 'dumbbell' | 'machine' | 'cable' | 'resistance_band'
  | 'bodyweight' | 'kettlebell' | 'treadmill' | 'bike' | 'none';

export type ExerciseDifficulty = 'beginner' | 'intermediate' | 'advanced';

export interface Exercise {
  id: string;
  trainerId: string;
  name: string;
  description: string;
  instructions: string[];
  muscleGroups: MuscleGroup[];
  equipment: Equipment[];
  difficulty: ExerciseDifficulty;
  videoUrl?: string;
  imageUrl?: string;
  isPublic: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateExerciseDto {
  name: string;
  description: string;
  instructions: string[];
  muscleGroups: MuscleGroup[];
  equipment: Equipment[];
  difficulty: ExerciseDifficulty;
  videoUrl?: string;
  imageUrl?: string;
  isPublic?: boolean;
}
