import { CanActivateFn } from '@angular/router';

export const skipIntroGuard: CanActivateFn = (route, state) => {
  return true;
};
