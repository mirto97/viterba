import { Component, output } from '@angular/core';
import { PROVINCE_TOWNS, PROVINCE_VIEW_BOX } from '../province-map.data';
import { SONG_ZONES, SongZone } from '../song-zones';
import { MapHover } from '../map-tooltip/map-tooltip';

/** Comune che apre la vista città */
const CITY_TOWN = 'Viterbo';
/** Etichetta del comune che apre la vista città */
const CITY_LABEL = 'ViterbA';

/** Comuni della mappa, arricchiti con il brano collegato */
const TOWNS = PROVINCE_TOWNS.map((shape) => {
  const zone = SONG_ZONES.find(
    ({ location }) => location.kind === 'town' && location.town === shape.name,
  );
  const isCity = shape.name === CITY_TOWN;

  return { ...shape, zone, isCity, label: isCity ? CITY_LABEL : zone?.title };
});

@Component({
  selector: 'app-province-map',
  templateUrl: './province-map.html',
  styleUrl: './province-map.css',
})
export class ProvinceMap {
  readonly zoneSelected = output<SongZone>();
  readonly citySelected = output<void>();
  readonly hovered = output<MapHover | null>();

  protected readonly viewBox = PROVINCE_VIEW_BOX;
  protected readonly towns = TOWNS;


  protected showLabel(event: PointerEvent, label: string | undefined): void {
    if (event.pointerType === 'mouse' && label) {
      this.hovered.emit({ text: label, x: event.clientX, y: event.clientY });
    }
  }

  protected hideLabel(): void {
    this.hovered.emit(null);
  }

  protected select(town: (typeof TOWNS)[number]): void {
    if (town.isCity) {
      this.citySelected.emit();
    } else if (town.zone) {
      this.zoneSelected.emit(town.zone);
    }
  }
}