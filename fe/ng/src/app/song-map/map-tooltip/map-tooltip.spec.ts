import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MapTooltip } from './map-tooltip';

describe('MapTooltip', () => {
  let component: MapTooltip;
  let fixture: ComponentFixture<MapTooltip>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MapTooltip],
    }).compileComponents();

    fixture = TestBed.createComponent(MapTooltip);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
