import { Injectable, computed, signal } from '@angular/core';
import { INTRO_CONFIG } from './intro.config';

export type IntroPhase = 'idle' | 'playing' | 'moving' | 'done';

/** Gestisce la sequenza d'intro condivisa fra app e hero */
@Injectable({ providedIn: 'root' })
export class IntroSequence {
  private readonly phaseState = signal<IntroPhase>('idle');
  private readonly darkState = signal(false);
  private readonly staticState = signal(false);

  readonly phase = this.phaseState.asReadonly();
  /** Sfondo pagina nero */
  readonly isDark = this.darkState.asReadonly();
  /** GIF sostituita dall'immagine statica */
  readonly isStatic = this.staticState.asReadonly();
  /** Intro in corso (scroll bloccato) */
  readonly isActive = computed(() => this.phaseState() !== 'done');
  /** Logo ancora al centro del viewport */
  readonly isLogoCentered = computed(
    () => this.phaseState() === 'idle' || this.phaseState() === 'playing',
  );

  /** Avvia la sequenza; va chiamato al caricamento della GIF */
  start(): void {
    if (this.phaseState() !== 'idle') {
      return;
    }
    this.phaseState.set('playing');
    this.schedule(INTRO_CONFIG.backgroundTransitionStartMs, () => this.darkState.set(true));
    this.schedule(INTRO_CONFIG.staticSwapMs, () => this.staticState.set(true));
    this.schedule(INTRO_CONFIG.gifDurationMs, () => this.phaseState.set('moving'));
    this.schedule(INTRO_CONFIG.gifDurationMs + INTRO_CONFIG.logoMoveDurationMs, () =>
      this.phaseState.set('done'),
    );
  }

  /** Salta l'intro (es. GIF non caricata) portando la pagina allo stato finale */
  skip(): void {
    this.darkState.set(true);
    this.staticState.set(true);
    this.phaseState.set('done');
  }

  private schedule(delayMs: number, action: () => void): void {
    setTimeout(action, delayMs);
  }
}