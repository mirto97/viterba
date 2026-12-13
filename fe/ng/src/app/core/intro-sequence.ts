import { Injectable, computed, signal } from '@angular/core';
import { INTRO_CONFIG } from './intro.config';

export type IntroPhase = 'idle' | 'waiting' | 'playing' | 'moving' | 'done';

/** Gestisce la sequenza d'intro condivisa fra app e hero */
@Injectable({ providedIn: 'root' })
export class IntroSequence {
  private readonly phaseState = signal<IntroPhase>('idle');
  private readonly darkState = signal(false);
  private readonly gifLoadedState = signal(false);
  private readonly staticState = signal(false);

  readonly phase = this.phaseState.asReadonly();
  /** Sfondo pagina nero */
  readonly isDark = this.darkState.asReadonly();
  /** GIF caricata e in riproduzione: il primo frame statico non serve più */
  readonly isGifLoaded = this.gifLoadedState.asReadonly();
  /** GIF sostituita dall'immagine finale statica */
  readonly isStatic = this.staticState.asReadonly();
  /** Intro in corso (scroll bloccato, contenuti nascosti) */
  readonly isActive = computed(() => this.phaseState() !== 'done');
  /** La GIF va caricata e mostrata */
  readonly isGifRequested = computed(
    () => this.phaseState() === 'playing' || this.phaseState() === 'moving',
  );
  /** Logo ancora al centro del viewport */
  readonly isLogoCentered = computed(() => {
    const phase = this.phaseState();
    return phase === 'idle' || phase === 'waiting' || phase === 'playing';
  });

  /** Primo frame caricato e logo posizionato: la pagina attende l'utente */
  ready(): void {
    if (this.phaseState() === 'idle') {
      this.phaseState.set('waiting');
    }
  }

  /** Azione dell'utente: richiede la GIF */
  begin(): void {
    if (this.phaseState() === 'waiting') {
      this.phaseState.set('playing');
    }
  }

  /** GIF caricata: parte la sequenza temporizzata */
  startTimeline(): void {
    if (this.phaseState() !== 'playing' || this.gifLoadedState()) {
      return;
    }
    this.gifLoadedState.set(true);
    this.schedule(INTRO_CONFIG.backgroundTransitionStartMs, () => this.darkState.set(true));
    this.schedule(INTRO_CONFIG.staticSwapMs, () => this.staticState.set(true));
    this.schedule(INTRO_CONFIG.gifDurationMs, () => this.phaseState.set('moving'));
    this.schedule(INTRO_CONFIG.gifDurationMs + INTRO_CONFIG.logoMoveDurationMs, () =>
      this.phaseState.set('done'),
    );
  }

  /** Salta l'intro (es. file non caricato) portando la pagina allo stato finale */
  skip(): void {
    this.darkState.set(true);
    this.gifLoadedState.set(true);
    this.staticState.set(true);
    this.phaseState.set('done');
  }

  private schedule(delayMs: number, action: () => void): void {
    setTimeout(action, delayMs);
  }
}