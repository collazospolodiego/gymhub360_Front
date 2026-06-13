export interface Trainer {
  id: string;
  userId: string;
  specialties: string[];
  certifications: string[];
  experience: number;
  bio: string;
  hourlyRate?: number;
  maxStudents: number;
  activeStudentsCount: number;
  rating: number;
  totalReviews: number;
  isAvailable: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface TrainerWithUser extends Trainer {
  firstName: string;
  lastName: string;
  email: string;
  avatarUrl?: string;
  phone?: string;
}

export interface TrainerStats {
  totalStudents: number;
  activeStudents: number;
  totalSessions: number;
  monthlyRevenue: number;
  pendingPayments: number;
  completedRoutines: number;
}
