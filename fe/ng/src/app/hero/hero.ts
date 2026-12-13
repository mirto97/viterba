import { Component, ElementRef, inject, viewChild } from '@angular/core';
import { IntroSequence } from '../core/intro-sequence';
import { INTRO_ASSETS, INTRO_CONFIG } from '../core/intro.config';
import { HERO_LINKS } from './hero-links';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.html',
  styleUrl: './hero.css',
  imports: [RouterLink],
  host: {
    '(document:click)': 'onUserAction()',
    '(document:keydown.enter)': 'onUserAction()',
    '(document:keydown.space)': 'onUserAction()',
  },
})
export class Hero {
  protected readonly intro = inject(IntroSequence);
  protected readonly config = INTRO_CONFIG;
  protected readonly assets = INTRO_ASSETS;
  protected readonly links = HERO_LINKS;

  private readonly logo = viewChild.required<ElementRef<HTMLElement>>('logo');

  /** Qualsiasi click o tasto di conferma avvia l'intro, ma solo durante l'attesa */
  onUserAction(): void {
    this.intro.begin();
  }

  /** Primo frame caricato: centra il logo, precarica la GIF e passa all'attesa */
  protected onFirstFrameLoad(): void {
    this.setCenterShift();
    this.preloadAnimation();
    this.intro.ready();
  }

  protected onAnimationLoad(): void {
    this.intro.startTimeline();
  }

  private preloadAnimation(): void {
    new Image().src = INTRO_ASSETS.animation;
  }

  private setCenterShift(): void {
    const element = this.logo().nativeElement;
    const rect = element.getBoundingClientRect();
    const viewport = document.documentElement;
    const shiftX = viewport.clientWidth / 2 - (rect.left + rect.width / 2);
    const shiftY = viewport.clientHeight / 2 - (rect.top + rect.height / 2);

    element.style.setProperty('--logo-shift-x', `${shiftX}px`);
    element.style.setProperty('--logo-shift-y', `${shiftY}px`);
  }
}