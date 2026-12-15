/** Voce della navbar */
export interface NavLink {
  label: string;
  url: string;
}

/** Voci della navbar, nell'ordine di visualizzazione */
export const NAV_LINKS: readonly NavLink[] = [
  { label: 'Contatti', url: '#' },
  { label: 'Policy', url: '#' },
];