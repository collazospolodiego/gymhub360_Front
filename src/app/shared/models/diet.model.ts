export type MealType = 'breakfast' | 'mid_morning' | 'lunch' | 'afternoon_snack' | 'dinner' | 'pre_workout' | 'post_workout';

export interface FoodItem {
  id: string;
  name: string;
  quantity: number;
  unit: 'g' | 'ml' | 'oz' | 'cup' | 'tbsp' | 'tsp' | 'piece' | 'serving';
  calories: number;
  protein: number;
  carbohydrates: number;
  fat: number;
  fiber?: number;
}

export interface Meal {
  id: string;
  type: MealType;
  time?: string;
  foods: FoodItem[];
  totalCalories: number;
  totalProtein: number;
  totalCarbs: number;
  totalFat: number;
  notes?: string;
}

export interface DietPlan {
  id: string;
  trainerId: string;
  studentId: string;
  name: string;
  description?: string;
  objective: string;
  dailyCaloriesTarget: number;
  proteinTarget: number;
  carbsTarget: number;
  fatTarget: number;
  meals: Meal[];
  isActive: boolean;
  startDate: string;
  endDate?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateDietPlanDto {
  studentId: string;
  name: string;
  description?: string;
  objective: string;
  dailyCaloriesTarget: number;
  proteinTarget: number;
  carbsTarget: number;
  fatTarget: number;
}
