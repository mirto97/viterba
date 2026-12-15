import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProvinceMap } from './province-map/province-map';
import { SongOverlay } from './song-overlay/song-overlay';
import { SongZone } from './song-zones';
import { MapHover, MapTooltip } from './map-tooltip/map-tooltip';

@Component({
  selector: 'app-song-map',
  imports: [RouterLink, ProvinceMap, SongOverlay, MapTooltip],
  templateUrl: './song-map.html',
  styleUrl: './song-map.css',
})
export class SongMap {
  protected readonly selectedZone = signal<SongZone | null>(null);
  protected readonly hover = signal<MapHover | null>(null);
}