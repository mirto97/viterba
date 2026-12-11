/** Collegamento mostrato come pulsante nell'hero */
export interface HeroLink {
  label: string;
  url: string;
}

/** Collegamenti dell'hero, nell'ordine di visualizzazione */
export const HERO_LINKS: readonly HeroLink[] = [
  { label: 'Ascolta', url: '#' },
  { label: 'Merch', url: '#' },
];