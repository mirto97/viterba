/** Collegamento a una pagina del sito o a un indirizzo esterno */
export type SiteLink =
  | { kind: 'internal'; label: string; route: string }
  | { kind: 'external'; label: string; url: string };