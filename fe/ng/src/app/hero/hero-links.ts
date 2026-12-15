import { SiteLink } from "../core/site-link";

/** Collegamenti dell'hero, nell'ordine di visualizzazione */
export const HERO_LINKS: readonly SiteLink[] = [
  // TODO: dopo il deploy sostituire con la pagina interna delle piattaforme
  { kind: 'external', label: 'Ascolta', url: 'https://linktr.ee/purino' },
  { kind: 'external', label: 'Merch', url: '#' },
  { kind: 'internal', label: 'Esplora la mappa', route: '/map' },
];