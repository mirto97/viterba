import { Component, computed, input, output } from '@angular/core';
import { SongLinks, SongZone } from '../song-zones';

/** Etichette dei pulsanti, nell'ordine di visualizzazione */
const LINK_LABELS: Record<keyof SongLinks, string> = {
  listen: 'Ascolta',
  lyrics: 'Testo',
};

/** Overlay con le informazioni del brano collegato a una zona */
@Component({
  selector: 'app-song-overlay',
  templateUrl: './song-overlay.html',
  styleUrl: './song-overlay.css',
  host: {
    '(document:keydown.escape)': 'close()',
  },
})
export class SongOverlay {
  readonly zone = input.required<SongZone>();
  readonly closed = output<void>();

  /** Solo i collegamenti presenti per il brano */
  protected readonly links = computed(() =>
    (Object.keys(LINK_LABELS) as (keyof SongLinks)[]).flatMap((key) => {
      const url = this.zone().links?.[key];
      return url ? [{ label: LINK_LABELS[key], url }] : [];
    }),
  );

  close(): void {
    this.closed.emit();
  }
}