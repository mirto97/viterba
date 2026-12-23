import { Component, ElementRef, effect, inject, viewChild } from '@angular/core';
import { IntroSequence } from '../core/intro-sequence';
import { Hero } from '../hero/hero';
import { MediaCarousel } from '../media-carousel/media-carousel';

const IDLE_MS = 30_000;
const SCROLL_MS = 3_000;
const OPEN_UI = '.navbar--open, .social-popover, .lightbox, dialog[open]';

@Component({
  selector: 'app-home',
  imports: [Hero, MediaCarousel],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  protected readonly intro = inject(IntroSequence);

  private readonly carousel = viewChild.required(MediaCarousel, {
    read: ElementRef,
  });

  constructor() {
    // Avvia il monitoraggio al termine dell'intro
    effect((onCleanup) => {
      if (this.intro.isActive()) {
        return;
      }

      onCleanup(this.watchInactivity(this.carousel().nativeElement));
    });
  }

  /** Gestisce lo scorrimento automatico verso il carosello */
  private watchInactivity(carousel: HTMLElement): () => void {
    const mobile = window.matchMedia('(max-width: 768px)');
    const controller = new AbortController();

    const options = {
      signal: controller.signal,
      passive: true,
      capture: true,
    };

    let timer = 0;
    let frame = 0;

    // Disattiva definitivamente l'automatismo per questa visita
    function stop(): void {
      window.clearTimeout(timer);
      window.cancelAnimationFrame(frame);
      controller.abort();
    }

    // Riavvia il conteggio a ogni interazione
    function reset(): void {
      if (frame || window.scrollY > 0) {
        stop();
        return;
      }

      window.clearTimeout(timer);

      if (mobile.matches && !document.hidden) {
        timer = window.setTimeout(start, IDLE_MS);
      }
    }

    // Verifica le condizioni prima dello scorrimento
    function start(): void {
      if (!mobile.matches || document.hidden || document.querySelector(OPEN_UI)) {
        return;
      }

      if (window.scrollY > 0 || !carousel.querySelector('.carousel')) {
        stop();
        return;
      }

      const startedAt = performance.now();

      // Accelerazione e decelerazione progressive
      function animate(now: number): void {
        const progress = Math.min(1, Math.max(0, (now - startedAt) / SCROLL_MS));
        const eased = 0.5 - Math.cos(Math.PI * progress) / 2;
        const target = window.scrollY + carousel.getBoundingClientRect().top;

        window.scrollTo({
          top: target * eased,
          behavior: 'instant',
        });

        if (progress < 1) {
          frame = window.requestAnimationFrame(animate);
        } else {
          stop();
        }
      }

      frame = window.requestAnimationFrame(animate);
    }

    // Interazioni dell'utente
    const events = [
      'pointerdown',
      'pointermove',
      'pointerup',
      'click',
      'keydown',
      'wheel',
      'close',
    ];

    for (const event of events) {
      document.addEventListener(event, reset, options);
    }

    // Cambio scheda o dimensioni dello schermo
    document.addEventListener('visibilitychange', reset, options);
    mobile.addEventListener('change', reset, options);

    // Lo scorrimento manuale disattiva l'automatismo
    window.addEventListener(
      'scroll',
      () => {
        if (!frame && window.scrollY > 0) {
          stop();
        }
      },
      options,
    );

    reset();

    return stop;
  }
}