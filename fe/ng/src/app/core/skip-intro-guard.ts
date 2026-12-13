import { inject } from '@angular/core';
import { CanActivateFn } from '@angular/router';
import { IntroSequence } from './intro-sequence';

/** Le pagine interne si aprono senza intro */
export const skipIntroGuard: CanActivateFn = () => {
  inject(IntroSequence).skip();
  return true;
};