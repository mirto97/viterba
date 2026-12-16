import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { BackLink } from '../shared/back-link/back-link';
import { MapHover, MapTooltip } from './map-tooltip/map-tooltip';
import { ProvinceMap } from './province-map/province-map';
import { CityMap } from './city-map/city-map';
import { SongOverlay } from './song-overlay/song-overlay';
import { SongZone } from './song-zones';

@Component({
  selector: 'app-song-map',
  imports: [BackLink, ProvinceMap, CityMap, SongOverlay, MapTooltip],
  templateUrl: './song-map.html',
  styleUrl: './song-map.css',
})
export class SongMap {
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  protected readonly isCity = this.route.snapshot.data['level'] === 'city';

  protected readonly selectedZone = signal<SongZone | null>(null);
  protected readonly hover = signal<MapHover | null>(null);

  protected openCity(): void {
    void this.router.navigate(['/map/viterbo']);
  }
}