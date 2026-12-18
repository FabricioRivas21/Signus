import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const roleGuard: CanActivateFn = (route, state) => {
  const auth = inject(AuthService);
  const router = inject(Router);

  const expectedRoles = route.data?.['roles'] as string[] | undefined;
  const userRole = auth.getRole();

  if (!auth.isLogged() || !userRole) {
    return router.parseUrl('/login'); 
  }

  if (!expectedRoles || expectedRoles.length === 0) return true;

  if (expectedRoles.includes(userRole)) return true;

  return router.parseUrl('/no-autorizado');
};
