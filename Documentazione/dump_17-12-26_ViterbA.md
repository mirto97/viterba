# ViterbA sito — Dump delta di sessione

- **Data:** 17-12-2026 (sessione del 16–17 dicembre 2026).
- **Base:** `main dump 15-12-26 viterba.md` del 15-12-2026. Questo file deve essere letto dopo quello, non lo sostituisce integralmente.
- **Tipo:** archivio esteso del solo delta della conversazione. Le parti non citate restano come nel main dump precedente. In caso di contraddizioni prevale questo documento.
- **Attendibilità:** codice ricostruito dalle istruzioni consegnate in chat, non da una lettura dei file Angular effettivamente presenti sul computer dell'utente. Il CSS cittadino intermedio è stato incollato dall'utente, poi sostituito. Le conferme esplicite e le verifiche mancanti sono indicate. Le versioni proposte ma abbandonate non vanno reintegrate.

---

## 1. Modifiche e stato di fine sessione

- Realizzata la vista cittadina della mappa SVG con percorso `/map/viterbo`, raggiungibile cliccando sul comune di Viterbo nella vista provincia. Usiamo lo stesso contenitore `SongMap`, overlay `SongOverlay` e tooltip `MapTooltip`.
- `BackLink` parametrizzabile: dalla città torna a `/map`; da provincia e policy continua a tornare alla home.
- Mappa cittadina con zoom centrato sul cursore, pinch e trascinamento su mobile, trascinamento anche desktop. Limiti geografici e zoom minimo/massimo; soglia anti-click accidentale durante il drag.
- Dopo il tentativo panoramico CSS, adottato un **viewBox dinamico**, a tutto schermo su desktop e mobile, inizialmente centrato sulle mura del centro storico; navbar e freccia in overlay. L'utente ha confermato «ok molto meglio». Il ritaglio panoramico precedente è superato.
- Aggiunte strade locali e pedonali, oltre alle principali già presenti; dati OpenStreetMap locali, nessuna richiesta cartografica a runtime. I punti verdi conservano la dimensione in coordinate SVG e crescono con lo zoom: l'utente ha specificato che vanno bene così. Non renderli di dimensione costante senza sua richiesta.
- Palette cittadina stile ViterbA approvata: sfondo nero, gerarchia di verdi desaturati per le strade, mura bianche e punti verde acceso.
- Rimozione del contorno di focus al click su punti e comuni, mantenendo gli indicatori di hover e focus-visible già previsti (vedere precisazione in §6).
- Titolo browser `ViterbA` e favicon con logo VT esistente (`logo-mark.png`).
- Attribuzione OpenStreetMap sulla mappa e sezione nuova nella policy: codice consegnato, aggiornamento effettivo della policy da confermare.
- Richiamati i comandi di deploy; dopo le istruzioni l'utente ha proseguito, senza trascrivere l'output. Non è stato verificato il sito online dopo il deploy; le modifiche successive a quel momento devono ancora essere pubblicate salvo deploy autonomi.
- Home: Chewy per scritta introduttiva e tagline; Knewave per i pulsanti. Font locali. Nuova forma dei pulsanti in stile adesivo, bianchi tranne «Esplora la mappa» verde. **Stile provvisorio**: l'utente non sa se sarà quello definitivo e ha fermato l'estensione a navbar e overlay. Non applicarlo globalmente ai componenti senza approvazione.
- L'utente non ha voluto procedere con la pagina dedicata `/listen` in questa sessione. Ha proposto invece l'apertura dei siti terzi dentro un overlay mediante iframe, ma i servizi principali vietano l'incorporamento. Nessun codice per questa funzionalità è stato scritto. Per ora lasciare i link esterni esistenti invariati.

### Convenzioni (confermate per questa sessione)

L'utente decide le scelte, l'assistente implementa dopo conferma; codice inline, professionale e manutenibile; nomi in inglese e commenti asciutti in italiano. Quando si spiegano le scelte, partire dal perché. Nessuna deduzione non autorizzata. Ogni dump è solo il delta di una sessione, archivio esteso; nome `dump_dd-mm-yy_ViterbA.md`.

---

## 2. File aggiunti e modificati

Percorsi relativi alla radice Angular `ViterbA sito/fe/ng`:

```text
public/
└── fonts/                         # Nuovo; font e rispettive licenze
    ├── Chewy-Regular.ttf
    └── Knewave-Regular.ttf
src/
├── index.html                    # Titolo e favicon
├── styles.css                    # @font-face e variabili globali
└── app/
    ├── app.routes.ts              # /map/viterbo
    ├── hero/
    │   ├── hero-links.ts          # HeroLink, highlighted
    │   ├── hero.html              # Binding modificatore pulsanti
    │   └── hero.css               # Font e pulsanti
    ├── shared/back-link/
    │   ├── back-link.ts           # Input route e label
    │   └── back-link.html
    ├── policy/
    │   └── policy-content.ts      # Attribuzione OSM, data
    └── song-map/
        ├── song-map.ts
        ├── song-map.html
        ├── city-map.data.ts       # Nuovo, generato, versione finale 217.251 byte
        ├── city-map/
        │   ├── city-map.ts
        │   ├── city-map.html
        │   └── city-map.css
        └── province-map/
            └── province-map.css   # Rimozione outline di focus
```

`song-zones.ts` e relative coordinate non sono stati modificati. Nessun cambiamento a backend, intro, navbar, carosello, overlay dei brani, tooltip, configurazione Cloudflare o DNS.

Comando di generazione del componente, da `fe/ng`:

```powershell
ng generate component song-map/city-map
```

---

## 3. Dati geografici della città

### 3.1 Estrazioni OpenStreetMap

Servizio: [Overpass Turbo](https://overpass-turbo.eu/). Eseguire la query, quindi Esporta → GeoJSON. I dati sono ODbL, con attribuzione © OpenStreetMap contributors.

Prima estrazione (16/12, allegato `export.geojson`, circa 458 kB, 526 LineString):

```overpass
[out:json][timeout:60][bbox:42.370,12.055,42.450,12.130];
(
  way["barrier"="city_wall"];
  way["historic"="citywalls"];
  way["highway"~"^(motorway|trunk|primary|secondary|tertiary)$"];
);
out geom;
```

Seconda estrazione, **quella definitiva della sessione**, allegato `export(2).geojson` (1.650.372 byte, 2.012 feature):

```overpass
[out:json][timeout:60][bbox:42.370,12.055,42.450,12.130];
(
  way["barrier"="city_wall"];
  way["historic"="citywalls"];
  way["highway"~"^(motorway|trunk|primary|secondary|tertiary|unclassified|residential|living_street|pedestrian)$"];
);
out geom;
```

Aggiunte 1.139 residential, 219 unclassified, 126 pedestrian (109 LineString, 17 Polygon), 2 living_street. Esclusi sentieri, marciapiedi e strade di servizio per non appesantire ulteriormente la mappa. Le 17 aree pedonali sono state rappresentate come perimetri senza riempimento, con eventuali anelli interni.

| | Prima | Finale |
|---|---:|---:|
| Tracciati stradali | 394 | 1.880 |
| Tracciati delle mura | 132 | 132 |
| Dimensione file TS | 52.362 byte | 217.251 byte |

Verifica effettivamente fatta sui due GeoJSON: tutte le 526 feature precedenti erano presenti anche nella seconda estrazione, con geometrie identiche; nessuna scartata. Tutti i 13 punti dei brani cittadini rientrano nei confini di estrazione. Overpass restituisce linee che possono estendersi oltre il bounding box, dunque vengono ritagliate ai limiti prima della conversione.

### 3.2 Proiezione e file generato

Proiezione locale equirettangolare con correzione della longitudine mediante il coseno della latitudine media; bounding box immutato:

- sud 42.370, ovest 12.055, nord 42.450, est 12.130;
- `CITY_WIDTH = 1000`, `CITY_HEIGHT = 1445`;
- `CITY_VIEW_BOX = '0 0 1000 1445'` rimane esportato per compatibilità, ma la vista ora calcola il proprio viewBox;
- `CITY_WIDTH` e `CITY_HEIGHT` devono essere esportate (lo erano nella seconda consegna);
- `projectCityPoint()` è riutilizzata per punti dei brani e centro geografico.

Il file finale `city-map.data.ts` è stato consegnato in chat dopo la seconda estrazione (la versione da 217.251 byte, non quella iniziale da 52 kB). Come nel main dump precedente per la provincia, **non si duplicano nel Markdown le migliaia di coordinate generate**; vengono conservati l'interfaccia, il codice di generazione e i riferimenti alle due sorgenti precise, sufficienti a ricostruire il file. Conservare il TS consegnato e i due GeoJSON originali. Se si volesse rigenerare da dati aggiornati, non cambiare arbitrariamente il bounding box: determinerebbe una diversa proiezione.

Porzione di testa della versione finale di `src/app/song-map/city-map.data.ts`:

```ts
import type { GeoPoint } from './song-zones';

// Dati generati da OpenStreetMap (© OpenStreetMap contributors, ODbL).
// Fonte: export(2).geojson del 16/12/2026.
// Licenza e attribuzione: https://www.openstreetmap.org/copyright

const CITY_BOUNDS = {
  south: 42.370,
  west: 12.055,
  north: 42.450,
  east: 12.130,
} as const;

export const CITY_WIDTH = 1000;
const LONGITUDE_FACTOR = Math.cos(
  ((CITY_BOUNDS.south + CITY_BOUNDS.north) / 2) * (Math.PI / 180),
);
const CITY_SCALE = CITY_WIDTH / ((CITY_BOUNDS.east - CITY_BOUNDS.west) * LONGITUDE_FACTOR);
export const CITY_HEIGHT = Math.ceil((CITY_BOUNDS.north - CITY_BOUNDS.south) * CITY_SCALE);

export const CITY_VIEW_BOX = `0 0 ${CITY_WIDTH} ${CITY_HEIGHT}`;

export interface SvgPoint {
  x: number;
  y: number;
}

export type RoadType =
  | 'motorway'
  | 'trunk'
  | 'primary'
  | 'secondary'
  | 'tertiary'
  | 'unclassified'
  | 'residential'
  | 'living_street'
  | 'pedestrian';

export interface RoadShape {
  type: RoadType;
  path: string;
}

/** Proietta le coordinate geografiche nello stesso sistema dei tracciati SVG */
export function projectCityPoint(point: GeoPoint): SvgPoint {
  return {
    x: (point.lng - CITY_BOUNDS.west) * LONGITUDE_FACTOR * CITY_SCALE,
    y: (CITY_BOUNDS.north - point.lat) * CITY_SCALE,
  };
}
```

Seguono `CITY_ROADS: readonly RoadShape[]` con [strade originali, nuove strade] e `CITY_WALLS: readonly string[]` con le 132 mura originali, senza cambiamenti. Le path sono espresse con comandi M/L, arrotondati a un decimale; eventuali punti consecutivi identici vengono scartati.

### 3.3 Script di rigenerazione (archivio della procedura)

Script unico che riproduce la procedura in due passaggi utilizzata in chat: conserva le geometrie della prima estrazione e poi aggiunge le nuove in ordine di sorgente. Richiede Python e Shapely (usato Shapely 2.1.2 nella seconda elaborazione). Non è un file Angular e non va incluso nel bundle. La versione unica qui sotto ricompone le due procedure originali; non attribuirle un test byte-per-byte aggiuntivo non eseguito. Se i GeoJSON non sono disponibili, richiederli all'utente invece di inventare le geometrie.

```python
import json
import math
from pathlib import Path
from shapely.geometry import LineString, box

south, west, north, east = 42.370, 12.055, 42.450, 12.130
width = 1000
k = math.cos(math.radians((south + north) / 2))
scale = width / ((east - west) * k)
bounds = box(west, south, east, north)

old = json.loads(Path('export.geojson').read_text(encoding='utf-8'))['features']
new = json.loads(Path('export(2).geojson').read_text(encoding='utf-8'))['features']
old_by_id = {f['properties']['@id']: f for f in old}
new_by_id = {f['properties']['@id']: f for f in new}

assert set(old_by_id) <= set(new_by_id)
assert all(f['geometry'] == new_by_id[id]['geometry']
           for id, f in old_by_id.items())

def paths(geometry):
    if geometry.is_empty:
        return []
    if geometry.geom_type == 'LineString':
        coords = []
        for lng, lat, *_ in geometry.coords:
            p = (round((lng - west) * k * scale, 1),
                 round((north - lat) * scale, 1))
            if not coords or coords[-1] != p:
                coords.append(p)
        if len(coords) < 2:
            return []
        return ['M' + 'L'.join(f'{x:g} {y:g}' for x, y in coords)]
    if hasattr(geometry, 'geoms'):
        return [p for child in geometry.geoms for p in paths(child)]
    return []

def feature_path(feature):
    geometry = feature['geometry']
    if geometry['type'] == 'LineString':
        rings = [geometry['coordinates']]
    elif geometry['type'] == 'Polygon':
        rings = geometry['coordinates']
    else:
        raise ValueError(geometry['type'])
    return ''.join(
        p for ring in rings
        for p in paths(LineString(ring).intersection(bounds))
    )

roads, walls = [], []
for feature in old:
    path = feature_path(feature)
    if not path:
        continue
    road_type = feature['properties'].get('highway')
    if road_type:
        roads.append((road_type, path))
    else:
        walls.append(path)

for feature in new:
    if feature['properties']['@id'] in old_by_id:
        continue
    path = feature_path(feature)
    if path:
        roads.append((feature['properties']['highway'], path))

assert len(roads) == 1880
assert len(walls) == 132

header = """import type { GeoPoint } from './song-zones';

// Dati generati da OpenStreetMap (© OpenStreetMap contributors, ODbL).
// Fonte: export(2).geojson del 16/12/2026.
// Licenza e attribuzione: https://www.openstreetmap.org/copyright

const CITY_BOUNDS = {
  south: 42.370,
  west: 12.055,
  north: 42.450,
  east: 12.130,
} as const;

export const CITY_WIDTH = 1000;
const LONGITUDE_FACTOR = Math.cos(
  ((CITY_BOUNDS.south + CITY_BOUNDS.north) / 2) * (Math.PI / 180),
);
const CITY_SCALE = CITY_WIDTH / ((CITY_BOUNDS.east - CITY_BOUNDS.west) * LONGITUDE_FACTOR);
export const CITY_HEIGHT = Math.ceil((CITY_BOUNDS.north - CITY_BOUNDS.south) * CITY_SCALE);

export const CITY_VIEW_BOX = `0 0 ${CITY_WIDTH} ${CITY_HEIGHT}`;

export interface SvgPoint {
  x: number;
  y: number;
}

export type RoadType =
  | 'motorway'
  | 'trunk'
  | 'primary'
  | 'secondary'
  | 'tertiary'
  | 'unclassified'
  | 'residential'
  | 'living_street'
  | 'pedestrian';

export interface RoadShape {
  type: RoadType;
  path: string;
}

/** Proietta le coordinate geografiche nello stesso sistema dei tracciati SVG */
export function projectCityPoint(point: GeoPoint): SvgPoint {
  return {
    x: (point.lng - CITY_BOUNDS.west) * LONGITUDE_FACTOR * CITY_SCALE,
    y: (CITY_BOUNDS.north - point.lat) * CITY_SCALE,
  };
}

/** Tracciati stradali, ritagliati ai limiti della mappa */
export const CITY_ROADS: readonly RoadShape[] = [
"""

data = (
    header
    + ''.join(f"  {{ type: '{t}', path: '{d}' }},\n" for t, d in roads)
    + "];\n\n/** Tracciati delle mura cittadine */\n"
    + "export const CITY_WALLS: readonly string[] = [\n"
    + ''.join(f"  '{d}',\n" for d in walls)
    + "];\n"
)
Path('city-map.data.ts').write_text(data, encoding='utf-8')
```

---

## 4. Integrazione e routing

### 4.1 `src/app/app.routes.ts`

Delta: aggiunta prima della rotta `map` questa rotta. Il caricamento lazy e la guard già esistente sono riutilizzati, perché chi entra direttamente sulla mappa non deve vedere l'intro.

```ts
{
  path: 'map/viterbo',
  loadComponent: () => import('./song-map/song-map').then((m) => m.SongMap),
  canActivate: [skipIntroGuard],
  data: { level: 'city' },
},
```

Rotte risultanti: `/`, `/map/viterbo`, `/map`, `/policy`, wildcard a home. Nessuna rotta listen aggiunta.

### 4.2 `src/app/song-map/song-map.ts` (file completo)

```ts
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
```

### 4.3 `src/app/song-map/song-map.html` (file completo)

```html
<app-back-link
  [route]="isCity ? '/map' : '/'"
  [label]="isCity ? 'Torna alla provincia' : 'Torna alla home'"
/>

@if (isCity) {
  <app-city-map
    (zoneSelected)="selectedZone.set($event)"
    (hovered)="hover.set($event)"
  />
} @else {
  <app-province-map
    (zoneSelected)="selectedZone.set($event)"
    (hovered)="hover.set($event)"
    (citySelected)="openCity()"
  />
}

@if (selectedZone(); as zone) {
  <app-song-overlay [zone]="zone" (closed)="selectedZone.set(null)" />
}

@if (hover(); as current) {
  <app-map-tooltip [hover]="current" />
}
```

`song-map.css` invariato. Si mantiene il contenitore unico perché la gestione degli overlay/tooltip non deve essere duplicata.

### 4.4 `src/app/shared/back-link/back-link.ts` (file completo)

```ts
import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

/** Freccia di ritorno per le pagine interne */
@Component({
  selector: 'app-back-link',
  imports: [RouterLink],
  templateUrl: './back-link.html',
  styleUrl: './back-link.css',
})
export class BackLink {
  readonly route = input('/');
  readonly label = input('Torna alla home');
}
```

### 4.5 `src/app/shared/back-link/back-link.html` (file completo)

```html
<a class="back-link" [routerLink]="route()" [attr.aria-label]="label()">
  <span aria-hidden="true">←</span>
</a>
```

`back-link.css` invariato; posizione autonoma rispetto al VT come già deciso nel main dump.

---

## 5. Mappa cittadina — implementazione finale

### 5.1 Decisioni e storia delle correzioni

- Prima implementazione: SVG verticale con viewBox fisso e altezza massima. Zoom/pan ottenuti trasformando un gruppo `<g>` con `translate(x y) scale(scale)`, protetto da clipPath.
- L'utente non gradiva la visualizzazione verticale anche su desktop. Tra allargare il territorio orizzontalmente e mostrare una porzione ingrandita, ha scelto la seconda; nessuna modifica al bounding box o deformazione delle proporzioni.
- Secondo tentativo: viewport CSS 16:9 desktop, SVG assoluto centrato e ritagliato, limiti ricalcolati sul rettangolo visibile. Si è verificato errore Angular TS2345 alla riga `(window:resize)="onViewportResize(mapSvg)"`: Angular tipizzava la template reference SVG come HTMLElement, mentre il metodo si aspettava SVGSVGElement. Correzione intermedia: parametro `Element` + controllo `instanceof SVGSVGElement`.
- Dagli screenshot il risultato non era soddisfacente. L'utente ha precisato che lo zoom desktop era stato fatto manualmente e che la dimensione dei punti andava bene.
- Soluzione definitiva: `viewBox` reattivo e superficie a tutto schermo, centro iniziale sul centro storico (centro dell'estensione delle mura ricavata dal GeoJSON). Eliminati clipPath, gruppi trasformati, blocco media query panoramica, CSS con `position:absolute; top:50%` dell'SVG, vecchi limiti basati sul DOM del contenitore. Il problema TS2345 non si ripresenta nella versione finale perché il resize non passa l'elemento dal template, ma usa una query `viewChild` tipizzata.
- `CITY_CENTER`: bbox delle mura [12.097607, 42.4112972, 12.1101755, 42.4228836], punto medio lat 42.4170904, lng 12.10389125. Non è un indirizzo scelto dall'utente: è il centro del rettangolo geografico delle mura.
- `initialScale: 1.5`, `minScale: 1`, `maxScale: 6`, sensibilità rotellina 0.002, soglia 5 px: valori implementativi configurabili, scelti in chat e da tarare se necessario.
- Il rapporto larghezza/altezza del viewport è ricavato dall'SVG reale. La camera rappresenta il **centro** in coordinate geografiche proiettate, non più la traslazione del gruppo. Da usare la versione sotto, non il vecchio `mapTransform`.
- La rotellina zooma intorno al cursore e il pinch attorno al punto medio; il click/tap semplice sui punti apre il brano e non al termine di un gesto. Long press, accessibilità avanzata e gesti con più di due dita non sono stati testati.
- L'utente ha chiesto rimozione del bordo che compare al click, non di eliminare lo stroke bianco originale dei punti. Conservare il feedback dedicato alla tastiera e la forma attuale dei punti.
- L'utente ha confermato il miglioramento a tutto schermo («ok molto meglio»); non si dispone di una registrazione di tutti i test funzionali.

### 5.2 `src/app/song-map/city-map/city-map.ts` (file completo, ricostruito dopo le modifiche incrementali)

```ts
import {
  afterNextRender,
  Component,
  computed,
  ElementRef,
  output,
  signal,
  viewChild,
} from '@angular/core';
import {
  CITY_HEIGHT,
  CITY_WIDTH,
  CITY_ROADS,
  CITY_WALLS,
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

interface MapCamera extends SvgPoint {
  scale: number;
}

/** Centro dell'area delimitata dalle mura cittadine */
const CITY_CENTER = projectCityPoint({
  lat: 42.4170904,
  lng: 12.10389125,
});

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

  private readonly pointers = new Map<number, SvgPoint>();
  private dragOrigin: SvgPoint | null = null;
  private hasGesture = false;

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
}
```

### 5.3 `src/app/song-map/city-map/city-map.html` (file completo)

Il contenuto strade/mura/punti deve rimanere dentro l'SVG. L'utente ha chiesto conferma esplicita, dopo aver rimosso soltanto i tag g: eliminare anche defs/clipPath. Nessun gruppo di trasformazione è necessario. Attribuzione fuori dal contenitore viewport, ma dentro il componente.

```html
<div class="city-map__viewport">
  <svg
    #mapSvg
    class="city-map"
    [attr.viewBox]="viewBox()"
    role="group"
    aria-label="Mappa della città di Viterbo"
    (window:resize)="onViewportResize()"
    (wheel)="onWheel($event)"
    (pointerdown)="onPointerDown($event)"
    (pointermove)="onPointerMove($event)"
    (pointerup)="onPointerEnd($event)"
    (pointercancel)="onPointerEnd($event)"
    (lostpointercapture)="onPointerEnd($event)"
  >
    <!-- Rete stradale -->
    @for (road of roads; track $index) {
      <path
        class="city-map__road"
        [attr.data-type]="road.type"
        [attr.d]="road.path"
      />
    }

    <!-- Mura cittadine -->
    @for (wall of walls; track $index) {
      <path class="city-map__wall" [attr.d]="wall" />
    }

    <!-- Punti associati ai brani -->
    @for (point of points; track point.zone.id) {
      <circle
        class="city-map__point"
        [attr.cx]="point.x"
        [attr.cy]="point.y"
        r="8"
        role="button"
        tabindex="0"
        [attr.aria-label]="point.zone.title"
        (click)="onPointClick($event, point.zone)"
        (keydown.enter)="zoneSelected.emit(point.zone)"
        (keydown.space)="zoneSelected.emit(point.zone); $event.preventDefault()"
        (pointermove)="showLabel($event, point.zone.title)"
        (pointerleave)="hideLabel()"
      />
    }
  </svg>
</div>

<div class="city-map__attribution">
  ©
  <a
    href="https://www.openstreetmap.org/copyright"
    target="_blank"
    rel="noopener noreferrer"
  >
    OpenStreetMap contributors
  </a>
</div>
```

### 5.4 `src/app/song-map/city-map/city-map.css` (file completo, ultima palette applicata)

L'utente aveva mantenuto contemporaneamente la versione CSS precedente e quella nuova, con doppioni di `.city-map__viewport` e `.city-map__attribution` e la vecchia media query desktop. Gli è stato dato il file completo ripulito, poi si è sostituita la palette e la gerarchia delle strade. Quello sotto è l'unione finale delle sole modifiche consegnate. Non reintrodurre la media query 16:9.

```css
:host {
  /* Palette della mappa cittadina */
  --road-primary-color: #628c68;
  --road-primary-width: 2;

  --road-secondary-color: #41694b;
  --road-secondary-width: 1.4;

  --road-local-color: #294133;
  --road-local-width: 0.8;

  --road-pedestrian-color: #203329;
  --road-pedestrian-width: 0.6;

  --wall-color: #eee;
  --wall-width: 2;

  --point-color: #6fd44a;
  --point-stroke-color: #fff;
  --point-stroke-width: 1;

  display: block;
  position: fixed;
  inset: 0;
}

/* Superficie cartografica a tutto schermo */
.city-map__viewport {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
}

.city-map {
  display: block;
  width: 100%;
  height: 100%;
  overflow: hidden;
  touch-action: none;
  user-select: none;
}

/* Tracciati geografici */
.city-map__road,
.city-map__wall {
  fill: none;
  vector-effect: non-scaling-stroke;
  stroke-linecap: round;
  stroke-linejoin: round;
}

/* Strade locali */
.city-map__road {
  stroke: var(--road-local-color);
  stroke-width: var(--road-local-width);
}

/* Strade principali */
.city-map__road[data-type='motorway'],
.city-map__road[data-type='trunk'],
.city-map__road[data-type='primary'] {
  stroke: var(--road-primary-color);
  stroke-width: var(--road-primary-width);
}

/* Strade secondarie */
.city-map__road[data-type='secondary'],
.city-map__road[data-type='tertiary'] {
  stroke: var(--road-secondary-color);
  stroke-width: var(--road-secondary-width);
}

/* Percorsi pedonali */
.city-map__road[data-type='pedestrian'],
.city-map__road[data-type='living_street'] {
  stroke: var(--road-pedestrian-color);
  stroke-width: var(--road-pedestrian-width);
}

.city-map__wall {
  stroke: var(--wall-color);
  stroke-width: var(--wall-width);
}

/* Punti associati ai brani */
.city-map__point {
  fill: var(--point-color);
  stroke: var(--point-stroke-color);
  stroke-width: var(--point-stroke-width);
  cursor: pointer;
}

.city-map__point:focus {
  outline: none;
}

.city-map__point:hover,
.city-map__point:focus-visible {
  fill: #fff;
}

/* Attribuzione dei dati geografici */
.city-map__attribution {
  position: absolute;
  right: 1rem;
  bottom: 1rem;
  font-size: 0.75rem;
  text-align: right;
}

.city-map__attribution a {
  color: inherit;
}
```

Palette approvata dall'utente come «stile ViterbA». I valori esadecimali e gli spessori specifici sono stati proposti dall'assistente, da tarare se l'utente lo desidera. Verde acceso riservato ai punti interattivi. La rete stradale usa `vector-effect: non-scaling-stroke` così gli spessori rimangono inalterati con lo zoom; i punti invece si ingrandiscono. Nessuna modifica alla mappa provinciale per uniformarne la palette in questa sessione.

---

## 6. Bordo al click sulla mappa provinciale

In `src/app/song-map/province-map/province-map.css` aggiunto:

```css
.province-map__town:focus {
  outline: none;
}
```

La regola equivalente per il punto cittadino è già inclusa nel suo CSS finale. Il feedback esplicito dei comuni rimane quello del main dump:

```css
.province-map__town[role='button']:hover,
.province-map__town[role='button']:focus-visible {
  outline: none;
  stroke: #fff;
  stroke-width: 2;
}
```

Precisazione: se ciò che l'utente non gradisce è proprio lo stroke bianco di hover, e non il contorno di focus del browser, sarà necessario rivedere quella regola con lui. Non è stato deciso di eliminare lo stroke o il feedback da tastiera.

---

## 7. Policy, titolo browser, favicon

### 7.1 `src/app/policy/policy-content.ts`

Delta consegnato: dopo la sezione crediti provinciali aggiungere questa sezione, senza riscrivere il resto della policy:

```ts
{
  title: 'Crediti della mappa cittadina',
  paragraphs: [
    'La mappa cittadina è un’elaborazione grafica di dati © OpenStreetMap contributors, distribuiti con licenza Open Database License (ODbL).',
  ],
  link: {
    label: 'OpenStreetMap – Copyright e licenza',
    url: 'https://www.openstreetmap.org/copyright',
  },
},
```

Nella stessa consegna è stato indicato di cambiare la data di ultimo aggiornamento in **16 dicembre 2026** (giorno dell'aggiunta). Non c'è conferma esplicita che sia stato fatto sul file. L'attribuzione OSM è già nel template cittadino. Ricordare inoltre le verifiche della policy già aperte nel main dump: indirizzo email, analytics/cookie e i futuri cambiamenti di servizi; non dare per verificato ciò che non lo è.

### 7.2 `src/index.html`

L'utente non voleva più vedere Ng e favicon Angular.

Sostituire titolo e favicon con:

```html
<title>ViterbA</title>
<link rel="icon" type="image/png" href="logo-mark.png">
```

`logo-mark.png` è l'asset VT con foglia della navbar già presente in public. È stato proposto che l'eventuale `public/favicon.ico` Angular possa essere eliminato se non più usato; **eliminazione non confermata**. Se il vecchio logo permane per cache, provare Ctrl+F5. Non è stata modificata la favicon del dispositivo o fatta una nuova icona.

---

## 8. Home — font locali e stile dei pulsanti

### 8.1 Scelta dei font

L'utente ha allegato il logo `logo-final.webp` 510×339 per trovare un carattere simile. La forma del lettering è graffiti, spessa, tondeggiante, irregolare e non perfettamente allineata. Non è stato identificato con certezza un font originale; potrebbe essere lettering disegnato. Sono stati proposti Chewy, Knewave e Gochi Hand, con anteprime indicative. L'utente ha scelto esplicitamente **Chewy per le scritte normali, Knewave per i pulsanti**.

Font scaricabili da:
- https://fonts.google.com/specimen/Chewy
- https://fonts.google.com/specimen/Knewave

I file indicati da scaricare e inserire in `public/fonts/` sono `Chewy-Regular.ttf` e `Knewave-Regular.ttf`, con rispettive licenze. Utilizzo locale per non dipendere da richieste a Google Fonts durante il caricamento. Non è stato consegnato un file font, l'utente deve averli scaricati; presenza effettiva dei TTF e rispettive licenze non verificata. Se la pagina non usa il font scelto verificare nomi, path, errori 404 nella scheda Network e rendering effettivo.

### 8.2 `src/styles.css` (delta)

In testa al file:

```css
@font-face {
  font-family: 'Chewy';
  src: url('/fonts/Chewy-Regular.ttf') format('truetype');
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}

@font-face {
  font-family: 'Knewave';
  src: url('/fonts/Knewave-Regular.ttf') format('truetype');
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}
```

Nell'attuale `:root`, in aggiunta alle variabili esistenti:

```css
/* Font del progetto */
--font-text: 'Chewy', sans-serif;
--font-button: 'Knewave', sans-serif;
```

Non applicare `font-family` a body o ad altri componenti: in questa sessione si modifica **solo la home**; l'utente ha sospeso qualsiasi estensione perché non sa se questo stile sarà definitivo. Le variabili sono globali solo per renderlo disponibile in futuro.

### 8.3 `src/app/hero/hero-links.ts` (file completo)

L'utente ha approvato uno stile adesivo, con forme leggermente asimmetriche e bordo marcato; ha richiesto il colore bianco per tutti i pulsanti tranne «Esplora la mappa» verde. Perché la scelta non dipenda dalla label o dalla rotta, è stato creato un tipo specifico dell'hero che estende SiteLink (il tipo condiviso invariato in core). Un link futuro può essere evidenziato in modo dichiarativo.

```ts
import { SiteLink } from '../core/site-link';

export type HeroLink = SiteLink & {
  highlighted?: boolean;
};

/** Collegamenti dell'hero */
export const HERO_LINKS: readonly HeroLink[] = [
  { kind: 'external', label: 'Ascolta', url: 'https://linktr.ee/purino' },
  { kind: 'external', label: 'Merch', url: '#' },
  { kind: 'internal', label: 'Esplora la mappa', route: '/map', highlighted: true },
];
```

Ordine e URL invariati rispetto al main dump. Non sostituire Linktree con `/listen`: la pagina proposta non è stata realizzata.

### 8.4 `src/app/hero/hero.html` (delta)

Si aggiunge `[class.hero__link--highlighted]="link.highlighted"` a **entrambi** i tag a (ramo interno ed esterno). Il blocco risultante è:

```html
<ul class="hero__links">
  @for (link of links; track link.label) {
    <li>
      @if (link.kind === 'internal') {
        <a
          class="hero__link"
          [class.hero__link--highlighted]="link.highlighted"
          [routerLink]="link.route"
        >{{ link.label }}</a>
      } @else {
        <a
          class="hero__link"
          [class.hero__link--highlighted]="link.highlighted"
          [href]="link.url"
          target="_blank"
          rel="noopener noreferrer"
        >
          {{ link.label }}
        </a>
      }
    </li>
  }
</ul>
```

Il resto del template e `hero.ts` rimangono invariati. In particolare logo, intro, tagline e comportamento di comparsa non sono stati modificati.

### 8.5 `src/app/hero/hero.css` (delta finale)

Nel `:host` esistente, mantenendo le altre variabili (inclusi sfondo bianco dei pulsanti e colore nero del testo):

```css
--hero-button-accent: #6fd44a;
--hero-button-border: #000;
--hero-button-shadow: #fff;
```

Nuova regola:

```css
.hero__prompt,
.hero__tagline {
  font-family: var(--font-text);
}
```

Sostituire integralmente la regola `.hero__link` del main dump, non aggiungere una seconda versione in conflitto. Vale la forma adesivo, non la pillola:

```css
/* Pulsanti in stile adesivo */
.hero__link {
  display: inline-block;
  padding: 0.75rem 1.5rem;
  border: 2px solid var(--hero-button-border);
  border-radius: 3px 8px 3px 7px / 7px 3px 8px 3px;
  background-color: var(--hero-button-bg);
  color: var(--hero-button-color);
  box-shadow: 3px 4px 0 var(--hero-button-shadow);
  font-family: var(--font-button);
  font-size: 0.875rem;
  font-weight: 400;
  letter-spacing: 0.05em;
  text-decoration: none;
  text-transform: uppercase;
  transform: rotate(1deg);
}

/* Pulsante in evidenza */
.hero__link--highlighted {
  background-color: var(--hero-button-accent);
}
```

La regola hover/focus-visible già presente non è stata modificata:

```css
.hero__link:hover,
.hero__link:focus-visible {
  opacity: 0.85;
}
```

Le dimensioni tipografiche, il padding e il gap restano quelli previsti; il bordo di 2 px può modificare lievemente l'ingombro effettivo. Il font-weight è 400 perché Knewave è caricato in questa variante. Il raggio irregolare e l'inclinazione di 1 grado sono scelte grafiche provvisorie fatte in chat, da tarare. L'anteprima illustrativa mostrata non utilizzava il font reale e non era una replica esatta del CSS, ma un riferimento di direzione visuale.

**Attenzione:** la successiva proposta di uniformare navbar, overlay, policy ecc. NON è stata approvata. Non estendere font e stile ai restanti componenti finché l'utente non deciderà.

---

## 9. Collegamenti esterni nell'overlay — discussione e verifica tecnica, nessuna implementazione

### 9.1 Richiesta effettiva

L'assistente aveva proposto una pagina interna `/listen` con logo/copertina e lista link Spotify, Apple Music e altri. L'utente ha risposto di no, preferendo che tutti i link esterni aprissero un overlay prima della navigazione.

È stato inizialmente proposto un `ExternalLinkOverlay` condiviso e una direttiva Angular, per confermare l'uscita in nuova scheda. L'utente ha chiarito con selezione esplicita di testo che desidera **visualizzare direttamente il sito esterno dentro l'overlay**, non un popup di conferma. Modalità ipotizzata: iframe a tutto schermo, X per tornare a ViterbA; embed ufficiale se disponibile, apertura nuova scheda per i servizi incompatibili.

Perché non basta un iframe generico: il sito terzo può vietarne il caricamento con header `X-Frame-Options: SAMEORIGIN` oppure `Content-Security-Policy: frame-ancestors`. Il browser applica questa protezione; non aggirarla dal frontend. Non ricorrere a proxy per rimuovere limitazioni. Anche l'evento load su un iframe non garantisce che una pagina terza sia stata renderizzata con successo.

Fonti tecniche consultate:
- https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/frame-ancestors
- https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/X-Frame-Options
- https://developer.spotify.com/business/documentation/embeds
- https://support.distrokid.com/hc/en-us/articles/360013647913-What-Is-HyperFollow

### 9.2 Verifica concreta del 17/12/2026

Sono stati estratti gli URL effettivi dall'ultimo main dump, non ipotizzati. Sono stati eseguiti GET (non solo HEAD) con curl, seguendo gli eventuali redirect, esaminando gli header HTTP. Metodo indicativo di controllo per verifiche future, da terminale:

```bash
curl -sS -L --max-time 12 -D - -o /dev/null "https://distrokid.com/hyperfollow/purino/viterba"
```

| Servizio / URL | Numero | Esito osservato |
|---|---:|---|
| Linktree / `https://linktr.ee/purino` | 1 | HTTP 200, X-Frame-Options: SAMEORIGIN |
| DistroKid HyperFollow dei brani | 9 | Tutti HTTP 200, X-Frame-Options: SAMEORIGIN |
| Genius, testi dei brani | 14 | Tutti HTTP 403 nella verifica automatizzata; compatibilità iframe **non accertata**, non equivale a blocco XFO dimostrato |
| Cloudflare privacy | 1 | HTTP 200, XFO SAMEORIGIN, frame-ancestors ristretto |
| Garante Privacy | 1 | HTTP 200, XFO SAMEORIGIN |
| OpenStreetMap copyright | 1 | HTTP 200, XFO SAMEORIGIN |
| Creative Commons CC BY 4.0 | 1 | HTTP 200, nessun header di blocco rilevato; compatibilità reale da provare nel browser |

I 9 link HyperFollow verificati sono quelli di ViterbA, Viterbo e provincia, Pitigliano 51, San pellegrino, Pilastro, Liceo Scientifico P. Ruffini, Santa Rosa, Murialdo, Santa Barbara. I 14 link Genius corrispondono ai 14 brani con link testo, tutti gli esistenti tranne ? RMX. Nessun nuovo URL musicale è stato aggiunto né ricavato.

L'embed ufficiale Spotify supporta contenuti musicali incorporabili, ma nel nostro `song-zones.ts` **non sono presenti URL Spotify diretti**, solo HyperFollow e Genius. Un'eventuale integrazione futura richiederebbe i link/ID del contenuto e la scelta dell'utente. È stato suggerito di usare overlay propri con embed dei player ufficiali e nuova scheda per servizi incompatibili, ma l'utente non era convinto («mh»).

### 9.3 Stato finale e limiti

Per ora lasciare i link attuali così come sono. Nessun iframe, nessun servizio, direttiva o componente ExternalLinkOverlay è stato generato. Non è stato implementato neppure l'overlay di conferma dell'uscita. Nessun proxy o estrazione di pagine terze. Nessuna pagina `/listen` creata. Se la questione viene ripresa, chiedere prima che UX vuole ottenere tenendo conto dei blocchi. Valutare anche le conseguenze per privacy/cookie di embed di terze parti e aggiornare la policy secondo le scelte e i dati effettivi; non attivare servizi terzi di propria iniziativa.

---

## 10. Deploy e verifiche

Promemoria fornito durante la sessione: da `ViterbA sito/fe/ng`:

```powershell
ng build
npx wrangler deploy
```

Eseguire il secondo solo se la build termina senza errori. Hosting, DNS, nome Worker e dominio già configurati; non modificare Wrangler o DNS. Dopo deploy controllare sia https://viterba.it sia l'apertura diretta https://viterba.it/map/viterbo (SPA fallback e skip intro).

Verifiche funzionali da completare/riconfermare:
- [ ] Build Angular senza errori dopo modifiche finali di mappa, font e hero.
- [ ] Click sul comune Viterbo apre la rotta cittadina; ritorno alla provincia con freccia e tasto indietro browser; accesso diretto senza intro.
- [ ] La città è a tutto schermo su desktop e mobile, centro iniziale sul centro storico.
- [ ] Resize desktop e rotazione mobile senza deformazioni.
- [ ] Zoom rotellina, pinch a due dita e drag mouse/touch; limiti geografici.
- [ ] Click/tap apre overlay corretto; drag e pinch non lo aprono accidentalmente.
- [ ] Tooltip mouse e apertura da tastiera; nessun bordo di focus fastidioso al click, mantenere feedback tastiera.
- [ ] Nuove gerarchie delle strade e dimensione punti gradite all'utente.
- [ ] Attribuzione OSM visibile, policy aggiornata con data e crediti.
- [ ] Favicon VT e titolo ViterbA corretti; presenza/font e licenze in public/fonts; layout dei pulsanti su mobile.
- [ ] Deploy della versione finale (non solo di quella intermedia) su viterba.it.

---

## 11. Punti aperti specifici di questa sessione

- Completare il test effettivo della versione finale cittadina, provare l'esperienza su telefono, confermare CSS e palette.
- Verificare che il file da 217 kB e non la prima estrazione da 52 kB sia nel progetto. Conservare i GeoJSON e l'asset generato; per futura modifica alle coordinate usare la stessa proiezione.
- La vista provincia non è stata ridisegnata; per lago, colori e grafica decidere con l'utente.
- Non è stato deciso se la grafica provvisoria dei font/pulsanti della home sarà definitiva; non uniformare navbar/overlay senza approvazione.
- Non proseguire automaticamente con /listen o overlay esterni. Valutazione rimandata.
- Gli altri punti aperti del main dump del 15/12, non affrontati in questa conversazione, rimangono validi. In particolare ricordare all'utente la policy e la questione dei video/carousel, senza attribuire loro modifiche in questa sessione.

**Fine delta 17-12-2026.**
