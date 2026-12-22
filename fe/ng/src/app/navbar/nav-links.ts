import { SiteLink } from '../core/site-link';

export type NavLink = SiteLink | {
  kind: 'contact';
  label: string;
};

/** Voci della navbar, nell'ordine di visualizzazione */
export const NAV_LINKS: readonly NavLink[] = [
  { kind: 'contact', label: 'Contatti' },
  { kind: 'internal', label: 'Policy', route: '/policy' },
];