/** Livello della mappa: provincia (e oltre) o città di Viterbo */
export type MapLevel = 'province' | 'city';

export interface GeoPoint {
  lat: number;
  lng: number;
}

/** Area di un comune oppure punto preciso */
export type ZoneLocation =
  | { kind: 'town'; town: string }
  | { kind: 'point'; position: GeoPoint };

/** Collegamenti di un brano */
export interface SongLinks {
  listen?: string;
  lyrics?: string;
}

/** Zona cliccabile della mappa, collegata a un brano */
export interface SongZone {
  id: string;
  title: string;
  level: MapLevel;
  location: ZoneLocation;
  info?: string;
  links?: SongLinks;
}

const town = (name: string): ZoneLocation => ({ kind: 'town', town: name });
const point = (lat: number, lng: number): ZoneLocation => ({ kind: 'point', position: { lat, lng } });

export const SONG_ZONES: readonly SongZone[] = [
  // Provincia e oltre
  {
    id: 'viterbo-e-provincia',
    title: 'Viterbo e provincia',
    level: 'province',
    location: town('Bolsena'),
    links: {
      listen: 'https://distrokid.com/hyperfollow/purino/viterbo-e-provincia-feat-secch--mpbig?ref=release',
      lyrics: 'https://genius.com/Purino-viterbo-e-provincia-lyrics',
    },
  },
  {
    id: 'pitigliano-51',
    title: 'Pitigliano 51',
    level: 'province',
    location: town('Pitigliano'),
    links: {
      listen: 'https://distrokid.com/hyperfollow/purino/pitigliano-51-feat-tufology-crew?ref=release',
      lyrics: 'https://genius.com/Purino-pitigliano-51-lyrics',
    },
  },

  // Città
  {
    id: 'viterba',
    title: 'ViterbA',
    level: 'city',
    location: point(42.423187, 12.093828),
    links: {
      listen: 'https://distrokid.com/hyperfollow/purino/viterba',
      lyrics: 'https://genius.com/Purino-viterba-lyrics',
    },
  },
  {
    id: 'san-pellegrino',
    title: 'San pellegrino',
    level: 'city',
    location: point(42.413736, 12.105635),
    links: {
      listen: 'https://distrokid.com/hyperfollow/purino/san-pellegrino-feat-lofo--harion?ref=release',
      lyrics: 'https://genius.com/Purino-san-pellegrino-lyrics',
    },
  },
  {
    id: 'pilastro',
    title: 'Pilastro',
    level: 'city',
    location: point(42.424169, 12.097208),
    links: {
      listen: 'https://distrokid.com/hyperfollow/purino/pilastro-feat-tezu-eroskety--phils?ref=release',
      lyrics: 'https://genius.com/Purino-pilastro-lyrics',
    },
  },
  {
    id: 'liceo-ruffini',
    title: 'Liceo Scientifico P. Ruffini',
    level: 'city',
    location: point(42.41773, 12.109616),
    links: {
      listen: 'https://distrokid.com/hyperfollow/purino/liceo-scientifico-p-ruffini-feat-fuser?ref=release',
      lyrics: 'https://genius.com/Purino-liceo-scientifico-p-ruffini-lyrics',
    },
  },
  {
    id: 'santa-rosa',
    title: 'Santa Rosa',
    level: 'city',
    location: point(42.419689, 12.108605),
    links: {
      listen: 'https://distrokid.com/hyperfollow/purino/santa-rosa?ref=release',
      lyrics: 'https://genius.com/Purino-santa-rosa-lyrics',
    },
  },
  {
    id: 'murialdo',
    title: 'Murialdo',
    level: 'city',
    location: point(42.413689, 12.120658),
    links: {
      listen: 'https://distrokid.com/hyperfollow/purino/murialdo?ref=release',
      lyrics: 'https://genius.com/Purino-murialdo-lyrics',
    },
  },
  {
    id: 'riello',
    title: 'Riello',
    level: 'city',
    location: point(42.426171, 12.095666),
    links: { lyrics: 'https://genius.com/Purino-riello-lyrics' },
  },
  {
    id: 'ponte-di-cetti',
    title: 'Ponte di Cetti',
    level: 'city',
    location: point(42.37933, 12.073572),
    links: { lyrics: 'https://genius.com/Purino-ponte-di-cetti-lyrics' },
  },
  {
    id: 'vt-terme',
    title: 'VT terme',
    level: 'city',
    location: point(42.413898, 12.064984),
    links: { lyrics: 'https://genius.com/Purino-vt-terme-lyrics' },
  },
  {
    id: 'santa-barbara',
    title: 'Santa Barbara',
    level: 'city',
    location: point(42.43928, 12.108849),
    links: {
      listen: 'https://distrokid.com/hyperfollow/purino/santa-barbara-sb-feat-mirko-mazzotta?ref=release',
      lyrics: 'https://genius.com/Purino-santa-barbara-lyrics',
    },
  },
  {
    id: 'carmine',
    title: 'Carmine',
    level: 'city',
    location: point(42.412031, 12.103208),
    links: { lyrics: 'https://genius.com/Purino-carmine-lyrics' },
  },
  {
    id: 'valle-faul',
    title: 'Valle Faul',
    level: 'city',
    location: point(42.416726, 12.102162),
    links: { lyrics: 'https://genius.com/Purino-valle-faul-lyrics' },
  },
  {
    id: 'unknown-rmx',
    title: '? RMX',
    level: 'city',
    location: point(42.442693, 12.090578),
  },
];