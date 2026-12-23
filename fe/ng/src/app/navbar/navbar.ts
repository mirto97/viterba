import { Component, ElementRef, inject, signal } from '@angular/core';
import { NAV_LINKS } from './nav-links';
import { IntroSequence } from '../core/intro-sequence';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.html',
  imports: [RouterLink],
  styleUrl: './navbar.css',
  host: {
    '(document:click)': 'onDocumentClick($event)',
  },
})
export class Navbar {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  protected readonly links = NAV_LINKS;
  protected readonly logoSrc = 'logo-mark.png';
  protected readonly isOpen = signal(false);
  protected readonly intro = inject(IntroSequence);
  protected readonly contactEmail = 'info@viterba.it';

  protected toggle(): void {
    this.isOpen.update((isOpen) => !isOpen);
  }

  /** Chiude la barra al click fuori dalla navbar */
  onDocumentClick(event: Event): void {
    if (!this.host.nativeElement.contains(event.target as Node)) {
      this.isOpen.set(false);
    }
  }
}