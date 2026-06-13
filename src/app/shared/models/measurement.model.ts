export interface BodyMeasurement {
  id: string;
  studentId: string;
  date: string;
  weight?: number;
  height?: number;
  bmi?: number;
  bodyFatPercentage?: number;
  muscleMass?: number;
  chest?: number;
  waist?: number;
  hips?: number;
  leftArm?: number;
  rightArm?: number;
  leftThigh?: number;
  rightThigh?: number;
  leftCalf?: number;
  rightCalf?: number;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateMeasurementDto {
  date: string;
  weight?: number;
  height?: number;
  bodyFatPercentage?: number;
  muscleMass?: number;
  chest?: number;
  waist?: number;
  hips?: number;
  leftArm?: number;
  rightArm?: number;
  leftThigh?: number;
  rightThigh?: number;
  leftCalf?: number;
  rightCalf?: number;
  notes?: string;
}

export interface MeasurementProgress {
  field: keyof BodyMeasurement;
  label: string;
  unit: string;
  values: { date: string; value: number }[];
  change: number;
  changePercent: number;
}
