export type ClassStatus = 'scheduled' | 'in_progress' | 'completed' | 'cancelled';
export type ClassType = 'individual' | 'group' | 'online';

export interface GymClass {
  id: string;
  trainerId: string;
  name: string;
  description?: string;
  type: ClassType;
  status: ClassStatus;
  maxCapacity: number;
  currentEnrollment: number;
  startTime: string;
  endTime: string;
  location?: string;
  meetingUrl?: string;
  recurrent: boolean;
  recurrenceRule?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ClassEnrollment {
  id: string;
  classId: string;
  studentId: string;
  enrolledAt: string;
  status: 'enrolled' | 'waitlisted' | 'cancelled';
}

export interface CreateClassDto {
  name: string;
  description?: string;
  type: ClassType;
  maxCapacity: number;
  startTime: string;
  endTime: string;
  location?: string;
  meetingUrl?: string;
  recurrent?: boolean;
  recurrenceRule?: string;
}
