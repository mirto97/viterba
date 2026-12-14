import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SongOverlay } from './song-overlay';

describe('SongOverlay', () => {
  let component: SongOverlay;
  let fixture: ComponentFixture<SongOverlay>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SongOverlay],
    }).compileComponents();

    fixture = TestBed.createComponent(SongOverlay);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
