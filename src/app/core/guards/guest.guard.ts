import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

import { StorageService } from '../services/storage.service';

export const guestGuard: CanActivateFn = () => {

  const router = inject(Router);
  const storage = inject(StorageService);

  const token = storage.getAccessToken();

  if (!token) {
    return true;
  }

  router.navigate(['/dashboard']);

  return false;
};