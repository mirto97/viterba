import { SiteLink } from '../core/site-link';

/** Voci della navbar, nell'ordine di visualizzazione */
export const NAV_LINKS: readonly SiteLink[] = [
  { kind: 'external', label: 'Contatti', url: '#' },
  { kind: 'internal', label: 'Policy', route: '/policy' },
];