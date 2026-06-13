import { inject } from '@angular/core';
import { Router, type CanActivateFn, type ActivatedRouteSnapshot } from '@angular/router';
import { AuthService } from '../auth/auth.service';
import type { UserRole } from '../../shared/models/user.model';
import { APP_ROUTES } from '../constants/routes.constant';

export const roleGuard: CanActivateFn = (route: ActivatedRouteSnapshot) => {
  const auth   = inject(AuthService);
  const router = inject(Router);

  const allowedRoles = route.data['roles'] as UserRole[] | undefined;

  if (!auth.isLoggedIn()) {
    router.navigateByUrl(APP_ROUTES.LOGIN);
    return false;
  }

  if (!allowedRoles || allowedRoles.length === 0) {
    return true;
  }

  const userRole = auth.userRole();
  if (userRole && allowedRoles.includes(userRole)) {
    return true;
  }

  router.navigateByUrl(APP_ROUTES.DASHBOARD);
  return false;
};
