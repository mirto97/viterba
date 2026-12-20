import { SiteLink } from '../core/site-link';

export type HeroLink = SiteLink & {
  highlighted?: boolean;
  disabled?: boolean;
};

/** Collegamenti dell'hero */
export const HERO_LINKS: readonly HeroLink[] = [
  { kind: 'external', label: 'Ascolta', url: 'https://linktr.ee/purino' },
  { kind: 'external', label: 'Merch', url: '#', disabled: true },
  { kind: 'internal', label: 'Esplora la mappa', route: '/map', highlighted: true },
];