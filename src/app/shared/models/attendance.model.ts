export type AttendanceStatus = 'present' | 'absent' | 'late' | 'excused';

export interface Attendance {
  id: string;
  classId: string;
  studentId: string;
  date: string;
  status: AttendanceStatus;
  checkedInAt?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface AttendanceSummary {
  studentId: string;
  totalClasses: number;
  attended: number;
  absent: number;
  late: number;
  excused: number;
  attendanceRate: number;
}

export interface CreateAttendanceDto {
  classId: string;
  studentId: string;
  date: string;
  status: AttendanceStatus;
  notes?: string;
}
