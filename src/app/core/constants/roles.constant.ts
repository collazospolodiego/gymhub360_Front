import type { UserRole } from '../../shared/models';

export const ROLES: Record<UserRole, UserRole> = {
  SUPER_ADMIN: 'SUPER_ADMIN',
  ENTRENADOR:  'ENTRENADOR',
  ALUMNO:      'ALUMNO',
};

export const ROLE_LABELS: Record<UserRole, string> = {
  SUPER_ADMIN: 'Super Admin',
  ENTRENADOR:  'Entrenador',
  ALUMNO:      'Alumno',
};

export const ROLE_COLORS: Record<UserRole, string> = {
  SUPER_ADMIN: 'primary',
  ENTRENADOR:  'accent',
  ALUMNO:      'info',
};

export const ADMIN_MENU_ITEMS = [
  { label: 'Dashboard',    icon: 'dashboard',     route: '/dashboard' },
  { label: 'Usuarios',     icon: 'group',         route: '/dashboard/users' },
  { label: 'Entrenadores', icon: 'fitness_center', route: '/dashboard/trainers' },
  { label: 'Planes',       icon: 'card_membership', route: '/dashboard/plans' },
  { label: 'Pagos',        icon: 'payments',      route: '/dashboard/payments' },
  { label: 'Reportes',     icon: 'bar_chart',     route: '/dashboard/reports' },
  { label: 'Configuración',icon: 'settings',      route: '/dashboard/settings' },
];

export const TRAINER_MENU_ITEMS = [
  { label: 'Dashboard',   icon: 'dashboard',        route: '/dashboard' },
  { label: 'Alumnos',     icon: 'people',           route: '/dashboard/students' },
  { label: 'Rutinas',     icon: 'fitness_center',   route: '/dashboard/routines' },
  { label: 'Ejercicios',  icon: 'sports_gymnastics',route: '/dashboard/exercises' },
  { label: 'Dietas',      icon: 'restaurant',       route: '/dashboard/diets' },
  { label: 'Planes',      icon: 'card_membership',  route: '/dashboard/plans' },
  { label: 'Pagos',       icon: 'payments',         route: '/dashboard/payments' },
  { label: 'Clases',      icon: 'event',            route: '/dashboard/classes' },
  { label: 'Asistencias', icon: 'how_to_reg',       route: '/dashboard/attendance' },
  { label: 'Reportes',    icon: 'bar_chart',        route: '/dashboard/reports' },
  { label: 'Mi Perfil',   icon: 'person',           route: '/dashboard/profile' },
];

export const STUDENT_MENU_ITEMS = [
  { label: 'Dashboard',    icon: 'dashboard',       route: '/dashboard' },
  { label: 'Mis Rutinas',  icon: 'fitness_center',  route: '/dashboard/my-routines' },
  { label: 'Mi Dieta',     icon: 'restaurant',      route: '/dashboard/my-diets' },
  { label: 'Mi Progreso',  icon: 'trending_up',     route: '/dashboard/my-progress' },
  { label: 'Mis Medidas',  icon: 'straighten',      route: '/dashboard/my-measurements' },
  { label: 'Mis Pagos',    icon: 'payments',        route: '/dashboard/my-payments' },
  { label: 'Mi Perfil',    icon: 'person',          route: '/dashboard/profile' },
];
