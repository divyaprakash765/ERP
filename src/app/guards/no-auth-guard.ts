import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { Users } from '../services/users';

export const noAuthGuard: CanActivateFn = (route, state) => {
  const userService = inject(Users);
  const router = inject(Router);
  if (!userService.checkAuth()) {
    return true;
  }
  return router.createUrlTree(['/profile']);
};
