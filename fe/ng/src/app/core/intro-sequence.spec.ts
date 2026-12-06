import { TestBed } from '@angular/core/testing';

import { IntroSequence } from './intro-sequence';

describe('IntroSequence', () => {
  let service: IntroSequence;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(IntroSequence);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
