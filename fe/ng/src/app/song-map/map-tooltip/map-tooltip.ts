import { Component, input } from '@angular/core';

/** Etichetta da mostrare e posizione del mouse */
export interface MapHover {
  text: string;
  x: number;
  y: number;
}

@Component({
  selector: 'app-map-tooltip',
  templateUrl: './map-tooltip.html',
  styleUrl: './map-tooltip.css',
  host: {
    '[style.left.px]': 'hover().x',
    '[style.top.px]': 'hover().y',
  },
})
export class MapTooltip {
  readonly hover = input.required<MapHover>();
}