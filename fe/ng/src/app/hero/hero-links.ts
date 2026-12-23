import { SiteLink } from '../core/site-link';

export type HeroLink = (
  | SiteLink
  | { kind: 'social'; label: string }
) & {
  highlighted?: boolean;
  disabled?: boolean;
};

interface HeroLinkGroup {
  id: 'primary' | 'support';
  links: readonly HeroLink[];
}

/** Gruppi di collegamenti dell'hero */
export const HERO_LINK_GROUPS: readonly HeroLinkGroup[] = [
  {
    id: 'primary',
    links: [
      { kind: 'external', label: 'Ascolta', url: 'https://linktr.ee/purino' },
      { kind: 'internal', label: 'Esplora la mappa', route: '/map', highlighted: true },
    ],
  },
  {
    id: 'support',
    links: [
      { kind: 'social', label: 'Social' },
      { kind: 'external', label: 'Merch', url: '#', disabled: true },
    ],
  },
];

/** Profili social del progetto */
interface SocialLink {
  label: string;
  url: string;
  icon: string;
}

/** Profili social del progetto */
export const SOCIAL_LINKS: readonly SocialLink[] = [
  {
    label: 'Instagram',
    url: 'https://www.instagram.com/viterba420/',
    icon: 'icons/social/instagram.svg',
  },
  {
    label: 'TikTok',
    url: 'https://www.tiktok.com/@viterba420',
    icon: 'icons/social/tiktok.svg',
  },
];