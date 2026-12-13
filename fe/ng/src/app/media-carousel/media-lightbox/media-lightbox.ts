import { Component, input, output } from '@angular/core';
import { MediaItem } from '../media-items';

/** Overlay a schermo intero per foto e video */
@Component({
  selector: 'app-media-lightbox',
  templateUrl: './media-lightbox.html',
  styleUrl: './media-lightbox.css',
  host: {
    '(document:keydown.escape)': 'close()',
  },
})
export class MediaLightbox {
  readonly item = input.required<MediaItem>();
  readonly closed = output<void>();

  close(): void {
    this.closed.emit();
  }
}