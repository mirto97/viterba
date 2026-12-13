import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MediaLightbox } from './media-lightbox';

describe('MediaLightbox', () => {
  let component: MediaLightbox;
  let fixture: ComponentFixture<MediaLightbox>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MediaLightbox],
    }).compileComponents();

    fixture = TestBed.createComponent(MediaLightbox);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
