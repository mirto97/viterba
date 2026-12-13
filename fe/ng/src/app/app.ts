import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { IntroSequence } from './core/intro-sequence';
import { INTRO_CONFIG } from './core/intro.config';
import { Navbar } from './navbar/navbar';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly intro = inject(IntroSequence);
  protected readonly backgroundTransitionMs = INTRO_CONFIG.backgroundTransitionDurationMs;
  protected readonly contentRevealDuration = `${INTRO_CONFIG.contentRevealDurationMs}ms`;
}