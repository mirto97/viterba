/** Temporizzazioni della sequenza d'intro, in ms dal caricamento della GIF */
export const INTRO_CONFIG = {
  /** Durata complessiva della GIF */
  gifDurationMs: 1620,
  /** Istante in cui lo sfondo inizia a passare da bianco a nero */
  backgroundTransitionStartMs: 180,
  /** Durata del passaggio dello sfondo */
  backgroundTransitionDurationMs: 360,
  /** Istante in cui la GIF viene sostituita dall'immagine statica (inizio ultimo frame) */
  staticSwapMs: 1440,
  /** Durata dello spostamento del logo verso la posizione nell'hero */
  logoMoveDurationMs: 1000,
  /** Durata della comparsa di navbar, carosello e contenuti dell'hero a logo arrivato */
  contentRevealDurationMs: 1000,
} as const;

/** File dell'intro in public/; vanno tutti sulla stessa tela */
export const INTRO_ASSETS = {
  firstFrame: 'logo-first-frame.png',
  animation: 'logo-intro-once.gif',
  finalFrame: 'logo-final.png',
} as const;