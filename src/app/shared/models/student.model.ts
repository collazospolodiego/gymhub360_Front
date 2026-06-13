export type FitnessGoal = 'weight_loss' | 'muscle_gain' | 'endurance' | 'flexibility' | 'general_fitness' | 'rehabilitation';
export type FitnessLevel = 'beginner' | 'intermediate' | 'advanced';

export interface Student {
  id: string;
  userId: string;
  trainerId: string;
  fitnessGoal: FitnessGoal;
  fitnessLevel: FitnessLevel;
  height?: number;
  initialWeight?: number;
  currentWeight?: number;
  targetWeight?: number;
  dateOfBirth?: string;
  gender?: 'male' | 'female' | 'other';
  medicalNotes?: string;
  emergencyContact?: string;
  emergencyPhone?: string;
  joinDate: string;
  createdAt: string;
  updatedAt: string;
}

export interface StudentWithUser extends Student {
  firstName: string;
  lastName: string;
  email: string;
  avatarUrl?: string;
  phone?: string;
  subscriptionStatus?: 'active' | 'expired' | 'pending' | 'cancelled';
}

export interface StudentStats {
  totalSessions: number;
  completedSessions: number;
  currentStreak: number;
  weightProgress: number;
  activeRoutines: number;
  nextSession?: string;
}
