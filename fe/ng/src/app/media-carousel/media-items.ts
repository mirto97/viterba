export type MediaType = 'image' | 'video';

/** Elemento del carosello; i file stanno in public/media */
export interface MediaItem {
  type: MediaType;
  src: string;
  alt: string;
}

/** Media del carosello, nell'ordine di visualizzazione */
export const MEDIA_ITEMS: readonly MediaItem[] = [
  // { type: 'image', src: 'media/foto-01.jpg', alt: 'Descrizione della foto' },
  // { type: 'video', src: 'media/video-01.mp4', alt: 'Descrizione del video' },

  { type: 'video', src: 'media/video-01.mp4', alt: 'gigi del video' },
  { type: 'video', src: 'media/video-02.mp4', alt: 'Io pischello scemo' },
  { type: 'video', src: 'media/video-03.mp4', alt: 'vdvdv video' },

  // { type: 'image', src: 'media/img-01.jpg', alt: 'sos della foto' },
  // { type: 'image', src: 'media/img-02.jpg', alt: 'sas' },
];