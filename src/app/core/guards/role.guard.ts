import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthStore } from '../auth/auth.store';
import { UserRole } from '../types/auth.types';

export const roleGuard =
  (role: UserRole): CanActivateFn =>
  () => {
    const auth = inject(AuthStore);
    const router = inject(Router);

   return auth.user()?.role === role
      ? true
      : router.createUrlTree(['/unauthorized']);
  };