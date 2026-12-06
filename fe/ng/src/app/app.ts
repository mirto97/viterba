import { Component, inject } from '@angular/core';
import { IntroSequence } from './core/intro-sequence';
import { INTRO_CONFIG } from './core/intro.config';
import { Navbar } from './navbar/navbar';
import { Hero } from './hero/hero';
import { MediaCarousel } from './media-carousel/media-carousel';

@Component({
  selector: 'app-root',
  imports: [Navbar, Hero, MediaCarousel],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly intro = inject(IntroSequence);
  protected readonly backgroundTransitionMs = INTRO_CONFIG.backgroundTransitionDurationMs;
  protected readonly contentRevealDuration = `${INTRO_CONFIG.contentRevealDurationMs}ms`;
}