/** Collegamento mostrato come pulsante nell'hero: pagina del sito o indirizzo esterno */
export type HeroLink =
  | { kind: 'internal'; label: string; route: string }
  | { kind: 'external'; label: string; url: string };

/** Collegamenti dell'hero, nell'ordine di visualizzazione */
export const HERO_LINKS: readonly HeroLink[] = [
  // TODO: dopo il deploy sostituire con la pagina interna delle piattaforme
  { kind: 'external', label: 'Ascolta', url: 'https://linktr.ee/purino' },
  { kind: 'external', label: 'Merch', url: '#' },
  { kind: 'internal', label: 'Esplora la mappa', route: '/map' },
];