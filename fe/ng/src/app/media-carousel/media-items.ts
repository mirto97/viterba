export type MediaType = 'image' | 'video';

/** Elemento del carosello; i file stanno in public/media */
export interface MediaItem {
  type: MediaType;
  src: string;
  alt: string;
}

/** Indirizzo pubblico dei video: da aggiornare quando ci sarà il dominio */
const VIDEO_BASE_URL = 'https://pub-a9d06966d34a442f9803652c9969d63b.r2.dev';

/** Media del carosello, nell'ordine di visualizzazione */
export const MEDIA_ITEMS: readonly MediaItem[] = [
  { type: 'video', src: `${VIDEO_BASE_URL}/video-01.mp4`, alt: '11111111111' },
  { type: 'video', src: `${VIDEO_BASE_URL}/video-02.mp4`, alt: '222' },
  { type: 'video', src: `${VIDEO_BASE_URL}/video-03.mp4`, alt: '33' },
  { type: 'video', src: `${VIDEO_BASE_URL}/video-04.mp4`, alt: '4' },
];