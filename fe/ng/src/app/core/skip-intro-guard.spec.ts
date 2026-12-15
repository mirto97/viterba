import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { skipIntroGuard } from './skip-intro-guard';

describe('skipIntroGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) =>
    TestBed.runInInjectionContext(() => skipIntroGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
