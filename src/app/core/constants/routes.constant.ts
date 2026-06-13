export const APP_ROUTES = {
  // Public
  HOME:            '/',
  LOGIN:           '/auth/login',
  REGISTER:        '/auth/register',
  FORGOT_PASSWORD: '/auth/forgot-password',
  RESET_PASSWORD:  '/auth/reset-password',

  // Dashboard root
  DASHBOARD: '/dashboard',

  // Super Admin
  ADMIN_USERS:    '/dashboard/users',
  ADMIN_TRAINERS: '/dashboard/trainers',
  ADMIN_PLANS:    '/dashboard/plans',
  ADMIN_PAYMENTS: '/dashboard/payments',
  ADMIN_REPORTS:  '/dashboard/reports',
  ADMIN_SETTINGS: '/dashboard/settings',

  // Trainer
  TRAINER_STUDENTS:   '/dashboard/students',
  TRAINER_EXERCISES:  '/dashboard/exercises',
  TRAINER_ROUTINES:   '/dashboard/routines',
  TRAINER_DIETS:      '/dashboard/diets',
  TRAINER_CLASSES:    '/dashboard/classes',
  TRAINER_ATTENDANCE: '/dashboard/attendance',

  // Student
  STUDENT_ROUTINES:     '/dashboard/my-routines',
  STUDENT_DIETS:        '/dashboard/my-diets',
  STUDENT_PROGRESS:     '/dashboard/my-progress',
  STUDENT_MEASUREMENTS: '/dashboard/my-measurements',
  STUDENT_PAYMENTS:     '/dashboard/my-payments',

  // Shared
  NOTIFICATIONS: '/dashboard/notifications',
  PROFILE:       '/dashboard/profile',
  SUBSCRIPTIONS: '/dashboard/subscriptions',
} as const;
