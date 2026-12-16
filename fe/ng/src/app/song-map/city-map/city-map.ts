import { afterNextRender, Component, computed, ElementRef, output, signal, viewChild } from '@angular/core';
import {
  CITY_HEIGHT,
  CITY_WIDTH,
  CITY_ROADS,
  CITY_WALLS,
  CITY_VIEW_BOX,
  SvgPoint,
  projectCityPoint,
} from '../city-map.data';
import { MapHover } from '../map-tooltip/map-tooltip';
import { SONG_ZONES, SongZone } from '../song-zones';

const VIEWPORT_CONFIG = {
  minScale: 1,
  maxScale: 6,
  initialScale: 1.5,
  wheelSensitivity: 0.002,
  dragThresholdPx: 5,
} as const;

/** Centro dell'area delimitata dalle mura cittadine */
const CITY_CENTER = projectCityPoint({
  lat: 42.4170904,
  lng: 12.10389125,
});

interface MapCamera extends SvgPoint {
  scale: number;
}

/** Punti dei brani proiettati sulla mappa cittadina */
const CITY_POINTS = SONG_ZONES.flatMap((zone) =>
  zone.level === 'city' && zone.location.kind === 'point'
    ? [{ zone, ...projectCityPoint(zone.location.position) }]
    : [],
);

@Component({
  selector: 'app-city-map',
  templateUrl: './city-map.html',
  styleUrl: './city-map.css',
})
export class CityMap {
  readonly zoneSelected = output<SongZone>();
  readonly hovered = output<MapHover | null>();

  protected readonly roads = CITY_ROADS;
  protected readonly walls = CITY_WALLS;
  protected readonly points = CITY_POINTS;

  private readonly mapSvg =
    viewChild.required<ElementRef<SVGSVGElement>>('mapSvg');

  private readonly viewport = signal({
    width: CITY_WIDTH,
    height: CITY_HEIGHT,
  });

  private readonly camera = signal<MapCamera>({
    ...CITY_CENTER,
    scale: VIEWPORT_CONFIG.initialScale,
  });

  /** Inquadratura geografica della superficie visibile */
  protected readonly viewBox = computed(() => {
    const { x, y, scale } = this.camera();
    const viewport = this.viewport();

    const width = viewport.width / scale;
    const height = viewport.height / scale;

    return `${x - width / 2} ${y - height / 2} ${width} ${height}`;
  });

  constructor() {
    afterNextRender(() => this.onViewportResize());
  }
  
  private readonly pointers = new Map<number, SvgPoint>();
  private dragOrigin: SvgPoint | null = null;
  private hasGesture = false;

  /** Zoom centrato sulla posizione del mouse */
  protected onWheel(event: WheelEvent): void {
    event.preventDefault();

    const svg = event.currentTarget as SVGSVGElement;
    const point = this.pointerPosition(event);

    const delta =
      event.deltaY *
      (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? svg.clientHeight : 1);

    const factor = Math.exp(-delta * VIEWPORT_CONFIG.wheelSensitivity);

    this.updateCamera(svg, point, point, factor);
    this.hideLabel();
  }

  /** Registra fino a due puntatori per trascinamento e pinch */
  protected onPointerDown(event: PointerEvent): void {
    if (event.button !== 0 || this.pointers.size >= 2) {
      return;
    }

    const point = this.pointerPosition(event);

    if (this.pointers.size === 0) {
      this.hasGesture = false;
      this.dragOrigin = point;
    } else {
      this.hasGesture = true;
      this.hideLabel();
    }

    this.pointers.set(event.pointerId, point);

    (event.target as Element).setPointerCapture(event.pointerId);
  }

  protected onPointerMove(event: PointerEvent): void {
    const previous = this.pointers.get(event.pointerId);

    if (!previous) {
      return;
    }

    const current = this.pointerPosition(event);
    const svg = event.currentTarget as SVGSVGElement;

    this.pointers.set(event.pointerId, current);

    // Due puntatori: zoom e traslazione simultanei
    if (this.pointers.size === 2) {
      const other = [...this.pointers.entries()].find(
        ([id]) => id !== event.pointerId,
      )?.[1];

      if (!other) {
        return;
      }

      const previousDistance = this.distance(previous, other);
      const currentDistance = this.distance(current, other);

      this.updateCamera(
        svg,
        this.midpoint(previous, other),
        this.midpoint(current, other),
        previousDistance > 0 ? currentDistance / previousDistance : 1,
      );

      return;
    }

    // Un puntatore: trascinamento oltre la soglia minima
    const origin = this.dragOrigin ?? previous;

    if (!this.hasGesture) {
      if (this.distance(origin, current) < VIEWPORT_CONFIG.dragThresholdPx) {
        return;
      }

      this.hasGesture = true;
      this.hideLabel();
      this.updateCamera(svg, origin, current, 1);
      return;
    }

    this.updateCamera(svg, previous, current, 1);
  }

  protected onPointerEnd(event: PointerEvent): void {
    this.pointers.delete(event.pointerId);

    if (this.pointers.size === 0) {
      this.dragOrigin = null;
    }
  }

  /** Evita l'apertura del brano al termine di un gesto */
  protected onPointClick(event: MouseEvent, zone: SongZone): void {
    if (!this.hasGesture || event.detail === 0) {
      this.hideLabel();
      this.zoneSelected.emit(zone);
    }
  }

  protected showLabel(event: PointerEvent, title: string): void {
    if (
      event.pointerType === 'mouse' &&
      !(this.pointers.size > 0 && this.hasGesture)
    ) {
      this.hovered.emit({
        text: title,
        x: event.clientX,
        y: event.clientY,
      });
    }
  }

  protected hideLabel(): void {
    this.hovered.emit(null);
  }

  private pointerPosition(event: MouseEvent): SvgPoint {
    return {
      x: event.clientX,
      y: event.clientY,
    };
  }

  private distance(a: SvgPoint, b: SvgPoint): number {
    return Math.hypot(b.x - a.x, b.y - a.y);
  }

  private midpoint(a: SvgPoint, b: SvgPoint): SvgPoint {
    return {
      x: (a.x + b.x) / 2,
      y: (a.y + b.y) / 2,
    };
  }

  /** Aggiorna le proporzioni dell'inquadratura */
  protected onViewportResize(): void {
    const svg = this.mapSvg().nativeElement;
    const { width, height } = svg.getBoundingClientRect();

    if (!width || !height) {
      return;
    }

    const ratio = width / height;

    const viewportWidth = Math.min(CITY_WIDTH, CITY_HEIGHT * ratio);

    this.viewport.set({
      width: viewportWidth,
      height: viewportWidth / ratio,
    });

    this.camera.update((camera) => this.constrainCamera(camera));
  }

  /** Aggiorna la camera mantenendo il riferimento del gesto */
  private updateCamera(
    svg: SVGSVGElement,
    from: SvgPoint,
    to: SvgPoint,
    factor: number,
  ): void {
    const matrix = svg.getScreenCTM();

    if (!matrix) {
      return;
    }

    const inverse = matrix.inverse();

    const start = new DOMPoint(from.x, from.y).matrixTransform(inverse);
    const end = new DOMPoint(to.x, to.y).matrixTransform(inverse);

    const camera = this.camera();

    const scale = Math.min(
      VIEWPORT_CONFIG.maxScale,
      Math.max(VIEWPORT_CONFIG.minScale, camera.scale * factor),
    );

    const ratio = camera.scale / scale;

    this.camera.set(
      this.constrainCamera({
        x: start.x - (end.x - camera.x) * ratio,
        y: start.y - (end.y - camera.y) * ratio,
        scale,
      }),
    );
  }

  /** Mantiene l'inquadratura entro i confini geografici */
  private constrainCamera(camera: MapCamera): MapCamera {
    const viewport = this.viewport();

    const halfWidth = viewport.width / camera.scale / 2;
    const halfHeight = viewport.height / camera.scale / 2;

    return {
      x: Math.max(halfWidth, Math.min(CITY_WIDTH - halfWidth, camera.x)),
      y: Math.max(halfHeight, Math.min(CITY_HEIGHT - halfHeight, camera.y)),
      scale: camera.scale,
    };
  }
}