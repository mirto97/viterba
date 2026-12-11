import { Component, ElementRef, inject, viewChild } from '@angular/core';
import { IntroSequence } from '../core/intro-sequence';
import { INTRO_CONFIG } from '../core/intro.config';
import { HERO_LINKS } from './hero-links';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero {
  protected readonly intro = inject(IntroSequence);
  protected readonly config = INTRO_CONFIG;
  protected readonly links = HERO_LINKS;

  private readonly logo = viewChild.required<ElementRef<HTMLElement>>('logo');

  /** Calcola lo scarto per centrare il logo nel viewport e avvia la sequenza */
  protected onLogoLoad(): void {
    this.setCenterShift();
    this.intro.start();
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