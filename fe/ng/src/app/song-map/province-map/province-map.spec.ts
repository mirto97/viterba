import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProvinceMap } from './province-map';

describe('ProvinceMap', () => {
  let component: ProvinceMap;
  let fixture: ComponentFixture<ProvinceMap>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProvinceMap],
    }).compileComponents();

    fixture = TestBed.createComponent(ProvinceMap);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
