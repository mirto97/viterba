import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SongMap } from './song-map';

describe('SongMap', () => {
  let component: SongMap;
  let fixture: ComponentFixture<SongMap>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SongMap],
    }).compileComponents();

    fixture = TestBed.createComponent(SongMap);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
