import { CanActivateFn } from '@angular/router';
import { inject } from '@angular/core';
import { Users } from '../services/users';

export const authGuard: CanActivateFn = (route, state) => {
  const userService = inject(Users);
  return userService.checkAuth();
};
