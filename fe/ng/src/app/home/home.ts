import { Component, inject } from '@angular/core';
import { IntroSequence } from '../core/intro-sequence';
import { Hero } from '../hero/hero';
import { MediaCarousel } from '../media-carousel/media-carousel';

@Component({
  selector: 'app-home',
  imports: [Hero, MediaCarousel],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  protected readonly intro = inject(IntroSequence);
}