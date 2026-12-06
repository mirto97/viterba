/** Temporizzazioni della sequenza d'intro, in ms dal caricamento della GIF */
export const INTRO_CONFIG = {
  /** Durata complessiva della GIF */
  gifDurationMs: 2640,
  /** Istante in cui lo sfondo inizia a passare da bianco a nero */
  backgroundTransitionStartMs: 660,
  /** Durata del passaggio dello sfondo */
  backgroundTransitionDurationMs: 220,
  /** Istante in cui la GIF viene sostituita dall'immagine statica (inizio ultimo frame) */
  staticSwapMs: 2420,
  /** Durata dello spostamento del logo verso la posizione nell'hero */
  logoMoveDurationMs: 1000,
  /** Durata della comparsa di navbar e carosello a logo arrivato */
  contentRevealDurationMs: 500,
} as const;