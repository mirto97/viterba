# ViterbA · Delta del 23 dicembre 2026 · Sessione 2

**Archivio delle modifiche di questa conversazione.** Si applica dopo `dump_23-12-26_ViterbA.md`. Il suffisso `_2` separa le due sessioni della stessa data. Percorsi relativi a `ViterbA sito/fe/ng`. I blocchi registrano quanto consegnato inline, con l’ultima variante approvata. Il repository Windows non è stato letto direttamente.

| Area | Esito della sessione |
|---|---|
| Intro | GIF senza loop. Buon riscontro iniziale, ricorrenza da monitorare. |
| Home mobile | Correzione della griglia confermata. Nuovo scorrimento verso il carosello approvato. |
| Font | Kalam scelto per i testi della home e delle mappe. Knewave resta sui pulsanti della home. |
| Hero | Spaziatura rivista in due passaggi. Da confrontare con il riferimento alle diverse risoluzioni. |
| Mappa provinciale | Scelta finale `context`. Verifica su Edge al 100% e al 400% ancora aperta. |
| Pubblicazione | Segnalato un warning Angular. Deploy in produzione da confermare. |

[Intro](#intro) · [Home](#home) · [Font](#font) · [Hero](#hero) · [Mappe](#mappe) · [Generatore](#generatore) · [Chiusura](#chiusura)

<a id="intro"></a>

## 1. Animazione di ingresso

La ripetizione sporadica interessava la GIF iniziale al centro, soprattutto su alcuni dispositivi. La sorgente `public/logo-intro.gif` ha il loop infinito. Lo scambio con il PNG finale a 1.440 ms precede di soli 180 ms la durata totale di 1.620 ms. Un ritardo del timer poteva rendere visibile un secondo passaggio. Per eliminare la ripetizione incorporata nel file si è scelta una copia senza loop, con lo stesso flusso video e lo stesso formato.

Per generare la copia una sola volta, eseguire il comando da `fe/ng` con FFmpeg disponibile.

```powershell
ffmpeg -ignore_loop 1 -i public/logo-intro.gif -c:v copy -loop -1 public/logo-intro-once.gif
```

La sequenza Angular continua a usare le stesse temporizzazioni, il precaricamento e i due PNG sulla stessa tela. Il test eseguito su una GIF campione di nove frame da 180 ms ha confermato la rimozione dell’estensione di loop e l’identità dei frame decodificati e delle durate. L’utente riferisce che per ora funziona bene. La rarità del problema e la differenza tra dispositivi richiedono ancora monitoraggio. Nessun test conclusivo sulla GIF locale dell’utente.

In `src/app/core/intro.config.ts` cambia solo il valore di `INTRO_ASSETS.animation`.

```ts
animation: 'logo-intro-once.gif',
```

<a id="home"></a>

## 2. Home mobile e inattività

Solo in home su mobile i contenuti apparivano spostati verso destra. Trascinando lateralmente si scopriva una fascia bianca. La colonna `1fr` della griglia poteva mantenere un minimo intrinseco eccessivo. Logo da 378 px e padding laterali da 1,5 rem ciascuno suggerivano un ingombro di 426 px con radice da 16 px. Si tratta di una stima. La colonna mobile ora usa `minmax(0, 1fr)`, che permette all’hero di restringersi. Nessun `overflow-x: hidden` globale. L’utente ha confermato il buon esito della centratura. Il test automatico iniziale nel browser locale non era riuscito.

In `src/app/home/home.css` sostituire la media query mobile.

```css
/* Mobile: hero e carosello a tutta larghezza */
@media (max-width: 768px) {
  .layout {
    grid-template-columns: minmax(0, 1fr);
  }

  .layout__hero {
    min-height: 100dvh;
  }
}
```

**Comportamento approvato.** Far scoprire il carosello a chi rimane nella prima schermata. Solo con il layout impilato, fino a 768 px inclusi, trascorsi 30 secondi senza attività dopo la fine dell’intro, la pagina scende in 3 secondi fino all’inizio del carosello. Lo spostamento verticale della pagina è indipendente dall’avanzamento orizzontale delle slide.

- Il timer riparte con `pointerdown`, `pointermove`, `pointerup`, `click`, `keydown`, `wheel` o `close`. La sottoscrizione usa la fase di cattura e listener passivi.
- Una discesa manuale con `scrollY > 0` disattiva l’automatismo fino alla prossima istanza di Home. Durante l’animazione il primo evento di interazione gestito annulla il frame e disattiva il monitoraggio. Gli eventi di scroll generati dalla sequenza non la interrompono.
- La visibilità del documento e il cambio della media query richiamano `reset`. All’avvio si controllano menu, Social, lightbox e dialoghi aperti tramite `OPEN_UI`. Se uno è aperto il timer scaduto termina. Una nuova interazione gestita può riavviarlo. La presenza di `.carousel` distingue il componente con contenuti dal semplice host vuoto.
- `requestAnimationFrame` e un’interpolazione a coseno regolano accelerazione e decelerazione. La destinazione viene ricalcolata a ogni frame. `AbortController` e la pulizia dell’effetto liberano listener, timer e animazione. Il valore di 5.000 ms era suggerito soltanto per prove rapide.
- In una simulazione con eventi e orologio controllati sono stati provati cambio di breakpoint, menu aperto, interruzione, scroll manuale, cambio di visibilità, assenza di contenuti e arrivo alla destinazione. L’utente ha risposto «ottimo». Restano da verificare l’integrazione Angular e il comportamento su telefono reale. Il codice non introduce una regola dedicata per `prefers-reduced-motion` sullo scorrimento. La vignetta Social ha una gestione propria.

#### `src/app/home/home.ts`

```ts
import { Component, ElementRef, effect, inject, viewChild } from '@angular/core';
import { IntroSequence } from '../core/intro-sequence';
import { Hero } from '../hero/hero';
import { MediaCarousel } from '../media-carousel/media-carousel';

const IDLE_MS = 30_000;
const SCROLL_MS = 3_000;
const OPEN_UI = '.navbar--open, .social-popover, .lightbox, dialog[open]';

@Component({
  selector: 'app-home',
  imports: [Hero, MediaCarousel],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  protected readonly intro = inject(IntroSequence);

  private readonly carousel = viewChild.required(MediaCarousel, {
    read: ElementRef,
  });

  constructor() {
    // Avvia il monitoraggio al termine dell'intro
    effect((onCleanup) => {
      if (this.intro.isActive()) {
        return;
      }

      onCleanup(this.watchInactivity(this.carousel().nativeElement));
    });
  }

  /** Gestisce lo scorrimento automatico verso il carosello */
  private watchInactivity(carousel: HTMLElement): () => void {
    const mobile = window.matchMedia('(max-width: 768px)');
    const controller = new AbortController();

    const options = {
      signal: controller.signal,
      passive: true,
      capture: true,
    };

    let timer = 0;
    let frame = 0;

    // Disattiva definitivamente l'automatismo per questa visita
    function stop(): void {
      window.clearTimeout(timer);
      window.cancelAnimationFrame(frame);
      controller.abort();
    }

    // Riavvia il conteggio a ogni interazione
    function reset(): void {
      if (frame || window.scrollY > 0) {
        stop();
        return;
      }

      window.clearTimeout(timer);

      if (mobile.matches && !document.hidden) {
        timer = window.setTimeout(start, IDLE_MS);
      }
    }

    // Verifica le condizioni prima dello scorrimento
    function start(): void {
      if (!mobile.matches || document.hidden || document.querySelector(OPEN_UI)) {
        return;
      }

      if (window.scrollY > 0 || !carousel.querySelector('.carousel')) {
        stop();
        return;
      }

      const startedAt = performance.now();

      // Accelerazione e decelerazione progressive
      function animate(now: number): void {
        const progress = Math.min(1, Math.max(0, (now - startedAt) / SCROLL_MS));
        const eased = 0.5 - Math.cos(Math.PI * progress) / 2;
        const target = window.scrollY + carousel.getBoundingClientRect().top;

        window.scrollTo({
          top: target * eased,
          behavior: 'instant',
        });

        if (progress < 1) {
          frame = window.requestAnimationFrame(animate);
        } else {
          stop();
        }
      }

      frame = window.requestAnimationFrame(animate);
    }

    // Interazioni dell'utente
    const events = [
      'pointerdown',
      'pointermove',
      'pointerup',
      'click',
      'keydown',
      'wheel',
      'close',
    ];

    for (const event of events) {
      document.addEventListener(event, reset, options);
    }

    // Cambio scheda o dimensioni dello schermo
    document.addEventListener('visibilitychange', reset, options);
    mobile.addEventListener('change', reset, options);

    // Lo scorrimento manuale disattiva l'automatismo
    window.addEventListener(
      'scroll',
      () => {
        if (!frame && window.scrollY > 0) {
          stop();
        }
      },
      options,
    );

    reset();

    return stop;
  }
}
```

Il template di Home continua a usare `app-media-carousel`. Non occorrono nuove template reference o modifiche al componente del carosello.

<a id="font"></a>

## 3. Font locali e ambito della modifica

L’utente cercava un tratto meno rotondo e meno pesante di Chewy. Ha scaricato e approvato **Kalam**. I tre pesi locali sono Light 300, Regular 400 e Bold 700. Il testo base, incluso l’invito iniziale, usa Regular. Le parole verdi nella frase principale usano Bold. **Knewave 400 resta sui pulsanti della home**. L’ambito è stato esteso a entrambe le mappe, inclusi tooltip, pannello del brano, link, pulsante di chiusura e crediti. La navbar e la pagina Policy mantengono lo stile precedente.

Alternative apprezzate da ricordare per il futuro, senza installazione o adozione documentata, [Boogaloo](https://fonts.google.com/specimen/Boogaloo) e [Neucha](https://fonts.google.com/specimen/Neucha). Font scelto su [Google Fonts](https://fonts.google.com/specimen/Kalam). Conservare i file di licenza con i TTF. La rimozione fisica dei vecchi file Chewy non è confermata.

In `src/styles.css` sostituire la dichiarazione di Chewy con le tre seguenti. I TTF sono in `public/fonts/`.

```css
@font-face {
  font-family: 'Kalam';
  src: url('/fonts/Kalam-Light.ttf') format('truetype');
  font-weight: 300;
  font-style: normal;
  font-display: swap;
}

@font-face {
  font-family: 'Kalam';
  src: url('/fonts/Kalam-Regular.ttf') format('truetype');
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}

@font-face {
  font-family: 'Kalam';
  src: url('/fonts/Kalam-Bold.ttf') format('truetype');
  font-weight: 700;
  font-style: normal;
  font-display: swap;
}
```

In `:root` cambia solamente questa variabile.

```css
--font-text: 'Kalam', sans-serif;
```

<a id="hero"></a>

## 4. Spazi dell’hero

Prima regolazione per evitare che Social e Merch toccassero il carosello impilato. Il gap base tra i gruppi in `.hero__content` passa da `clamp(3rem, 12dvh, 6rem)` a `clamp(2rem, 8dvh, 4rem)`. A 768 px o meno il fondo dell’hero ha 2 rem di padding.

Il riferimento successivo inviato dall’utente (`Screenshot 2026-12-23 042404.webp`) mostra il logo sopra la frase principale, la prima fila Ascolta ed Esplora la mappa, più spazio libero prima del gruppo di supporto e distanze ridotte tra scritta, Social e Merch. Le regole finali compattano il gruppo secondario su tutte le larghezze. Da 769 px l’area dei contenuti cresce con `flex: 1 0 auto` e distribuisce i gruppi con `space-between`. Il gap desktop funge da minimo. Si conservano griglia mobile, animazione, ordine dei link e stile adesivo. Il riferimento è l’obiettivo visivo. Manca una conferma puntuale del risultato finale alle diverse altezze.

In `src/app/hero/hero.css`, all’interno della regola base `.hero__content`, la dichiarazione finale è

```css
gap: clamp(2rem, 8dvh, 4rem);
```

In fondo allo stesso file sono stati aggiunti questi blocchi, nell’ordine seguente.

```css
/* Spazio tra i pulsanti e il carosello su mobile */
@media (max-width: 768px) {
  :host {
    padding-bottom: 2rem;
  }
}

/* Gruppo secondario */
.hero__group:not(.hero__group--primary) {
  gap: clamp(1rem, 2.5dvh, 1.5rem);
}

/* Distanza tra Social e Merch */
.hero__group:not(.hero__group--primary) .hero__links {
  column-gap: clamp(1.5rem, 2.5vw, 2.5rem);
}

/* Distribuzione verticale desktop */
@media (min-width: 769px) {
  :host {
    --hero-padding-top: clamp(4rem, 9dvh, 7rem);
    --hero-content-gap: clamp(0.25rem, 16dvh - 7rem, 3rem);

    padding-bottom: clamp(2.5rem, 8dvh, 6rem);
  }

  .hero__content {
    flex: 1 0 auto;
    justify-content: space-between;
    width: 100%;
    gap: clamp(2rem, 6dvh, 4rem);
  }
}
```

<a id="mappe"></a>

## 5. Tipografia delle mappe e provincia

#### `src/app/song-map/song-map.css`

```css
:host {
  display: grid;
  align-content: center;
  min-height: 100dvh;
  padding: 1rem;
  color: inherit;
  font-family: var(--font-text);
}
```

In `src/app/song-map/song-overlay/song-overlay.css` aggiungere `font-family: inherit;` al pulsante `.song-overlay__close` e portare il peso di `.song-overlay__link` da 600 a 700. In `src/app/song-map/map-tooltip/map-tooltip.css` portare da 600 a 700 il peso in `:host`. Con Kalam si usa così il Bold disponibile. Nessuna modifica alle dimensioni tipografiche, alla logica della città o ai dati delle canzoni.

### Sfondo della provincia e zoom

Il livello in primo piano conserva esattamente i 60 comuni del Viterbese più Pitigliano, che mantiene il proprio brano. Il resto del territorio serve per orientarsi. Nessun comune aggiuntivo ha eventi, etichette o collegamenti. Mare petrolio, terra nera, confini esterni progressivamente più visibili dai comuni alle regioni, perimetro di Viterbo più chiaro. I verdi dei comuni attivi rimangono invariati.

**Scelta finale confermata esplicitamente dall’utente** dopo il chiarimento sul CSS salvato. Usare `generate-province-context.mjs`, `public/province-context.svg`, un solo `<use>` con il frammento `#context` e lo stile proporzionale seguente. Il valore `1.25` si dichiara una sola volta in `--town-border-width`. Nella regola del comune si mantiene `stroke-width: var(--town-border-width)`.

| Elemento | Colore | Spessore in unità SVG | Dove intervenire |
|---|---|---:|---|
| Mare | `#081a21` | — | `--sea-color` nell’host |
| Terra | `#000` | — | `land` nel generatore |
| Comuni esterni | `#383838` | 1.15 | `borders.municipalities` |
| Province esterne | `#505050` | 1.7 | `borders.provinces` |
| Regioni | `#696969` | 2.25 | `borders.regions` |
| Perimetro VT | `#aaa` | 3 | `borders.viterbo` |
| Comuni in primo piano | `#777` | 1.25 | `--town-stroke` e `--town-border-width` |
| Hover e focus visibile | `#fff` | 2.5 | `--town-hover-width` |
| Riempimenti in primo piano | `#262626`, `#6fd44a`, `#2e8b3a` | — | Senza brano, con brano, ingresso città |

### Perché sono cambiate le proporzioni

La prima versione a schermo intero aveva un padding di 5 rem sopra e sotto e 1 rem sui lati. Con lo zoom del browser al 400% restava poco spazio utile e i tratti con `vector-effect="non-scaling-stroke"` dominavano il disegno ridotto. La soluzione scelta usa `padding: 11dvh 4vw`, host fisso ritagliato sullo schermo e SVG con overflow visibile per estendere i confini. Lo sfondo e i comuni scalano insieme. La modifica riguarda solo la provincia. Restano indipendenti lo zoom interno della città, le sue strade, il logo VT e la freccia.

Nel calcolo su una superficie di 1.908 × 914 pixel con fattore base 1,25, l’altezza stimata della sagoma è di circa 696 pixel e il bordo interno di 1,01 pixel fisici per zoom 100%, 125%, 150%, 200%, 300% e 400%. È un calcolo a parità di superficie. Gli screenshot al 100% e al 400% documentano il problema precedente. La resa finale su Edge deve ancora essere confermata.

### Versioni ritirate e verifica della causa

1. `generate-province-background.mjs` produceva `public/province-background.svg#boundaries`. Un solo tratto per tutti i confini, colore `#ddd`, opacità 0,18, spessore 1. La prima estensione dei confini è stata accolta positivamente. Mancavano gerarchia e mare.
2. `generate-province-layers.mjs` produceva `public/province-layers.svg`. Cinque riferimenti distinti puntavano a `#land`, `#municipalities`, `#provinces`, `#regions`, `#viterbo`. I quattro bordi erano gestiti via CSS, rispettivamente `#212121 / 0.8`, `#404040 / 1.3`, `#606060 / 1.8`, `#aaa / 2.2`. Negli screenshot mancavano i bordi esterni. L’utente ha menzionato un CSS non salvato, poi ha confermato la preferenza per il generatore con stili incorporati. La causa esatta della mancata visualizzazione rimane indeterminata.
3. `context` sostituisce entrambi. L’ipotesi intermedia di mantenere `layers` rimuovendo solo il tratto non scalabile è superata. I due vecchi script e i due SVG sono stati indicati come eliminabili dopo la verifica della versione scelta. Nessuna cancellazione è documentata. **Conservare `province-map.data.ts`**, usato direttamente dal componente per il primo piano.

### Innesto nel template

In `src/app/song-map/province-map/province-map.html` il seguente blocco va dentro l’SVG, immediatamente prima del ciclo `@for (town of towns; track town.name)`. Rimuovere i precedenti riferimenti allo sfondo. Il ciclo e gli eventi rimangono invariati.

```html
  <!-- Contesto geografico non interattivo -->
  <use
    class="province-map__background"
    href="province-context.svg#context"
    aria-hidden="true"
  />
```

#### `src/app/song-map/province-map/province-map.css`

```css
:host {
  /* Colori della provincia */
  --town-fill: #262626;
  --town-stroke: #777;
  --town-song-fill: #6fd44a;
  --town-city-fill: #2e8b3a;

  /* Superficie marina */
  --sea-color: #081a21;

  /* Spessori proporzionali alla mappa */
  --town-border-width: 1.25;
  --town-hover-width: 2.5;

  position: fixed;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 11dvh 4vw;
  overflow: hidden;
  background-color: var(--sea-color);
}

/* Superficie cartografica */
.province-map {
  display: block;
  width: 100%;
  height: 100%;
  overflow: visible;
}

/* Contesto geografico */
.province-map__background {
  pointer-events: none;
}

/* Comuni della provincia */
.province-map__town {
  fill: var(--town-fill);
  stroke: var(--town-stroke);
  stroke-width: var(--town-border-width);
  stroke-linejoin: round;
  stroke-linecap: round;
}

/* Comuni associati a un brano */
.province-map__town--song {
  fill: var(--town-song-fill);
  cursor: pointer;
}

/* Accesso alla mappa cittadina */
.province-map__town--city {
  fill: var(--town-city-fill);
  cursor: pointer;
}

.province-map__town:focus {
  outline: none;
}

/* Evidenziazione dei comuni interattivi */
.province-map__town[role='button']:hover,
.province-map__town[role='button']:focus-visible {
  outline: none;
  stroke: #fff;
  stroke-width: var(--town-hover-width);
}
```

<a id="generatore"></a>

## 6. Generatore finale del contesto geografico

### Rigenerare lo sfondo provinciale

Il file è stato consegnato come `generate-province-context.txt`. Salvarlo in `fe/ng` con estensione `.mjs`. Da quella cartella eseguire una delle due varianti con Node.js 24.

```powershell
# Download automatico del GeoJSON
node generate-province-context.mjs

# Alternativa con GeoJSON già disponibile
node generate-province-context.mjs .\limits_IT_municipalities.geojson
```

L’output è `public/province-context.svg`. Rieseguire dopo modifiche ai colori o agli spessori del generatore, oppure per aggiornare i dati. Il sito usa l’SVG locale. Nessuna chiamata a GitHub viene effettuata dalla mappa durante la visita.

La fonte è [geojson-italy 2026.2](https://github.com/guglielmo/geojson-italy/tree/2026.2), dati ISTAT al 1° gennaio 2026, CC BY 4.0. Il progetto precedentemente indicato come openpolis/geojson-italy è ora raggiungibile come guglielmo/geojson-italy. La geometria si proietta sugli estremi dei soli 61 comuni principali, con larghezza 1.000, padding 10, fattore coseno della latitudine media e arrotondamento a un decimale. Il generatore confronta il `viewBox` disponibile col file locale. In assenza di quel file verifica l’altezza attesa di 880. La fascia oltre il riquadro ha semilarghezza 2.400 e semialtezza 1.800 in unità SVG.

Ogni segmento è identificato dalla coppia ordinata di estremi. Il confronto dei codici di provincia e regione assegna i bordi condivisi. I tratti tra comuni del Viterbese rimangono ai path interattivi. La terra è composta dagli anelli esterni orientati nello stesso verso. Il mare è lo sfondo visibile fuori dalla terra. Questo metodo non genera il lago di Bolsena.

**Prove effettuate.** Le due copie di `province-map.data.ts` inviate nella sessione sono identiche, 87.280 byte ciascuna con i terminatori di riga originali. Sono stati letti 61 record, `viewBox 0 0 1000 880`. Su una ricostruzione di prova dai tracciati forniti, i 1.485 segmenti del perimetro di Viterbo coincidono con quelli attesi. Comuni adiacenti sintetici hanno permesso di controllare la classificazione dei confini e la progressione visiva con un motore SVG. Sono stati controllati anche i casi di livello mancante e codice ISTAT assente. Il GeoJSON nazionale reale e l’SVG finale dell’utente non erano disponibili nell’ambiente di prova. Il campione di test non è un asset di produzione.

#### `generate-province-context.mjs`

```js
// Eseguire da fe/ng con Node.js 24. Il GeoJSON locale è facoltativo.
// node generate-province-context.mjs [limits_IT_municipalities.geojson]
import { readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';

const source = 'https://raw.githubusercontent.com/guglielmo/geojson-italy/2026.2/geojson/limits_IT_municipalities.geojson';
const mapFile = resolve('src/app/song-map/province-map.data.ts');
const output = resolve('public/province-context.svg');
const padding = 10;
const width = 1000;

// Colori e spessori in unità del viewBox, condivisi da tutti i livelli di sfondo.
const borders = {
  municipalities: { color: '#383838', width: 1.15 },
  provinces: { color: '#505050', width: 1.7 },
  regions: { color: '#696969', width: 2.25 },
  viterbo: { color: '#aaa', width: 3 },
};

async function loadData(file) {
  if (file) return JSON.parse((await readFile(file, 'utf8')).replace(/^\uFEFF/, ''));
  const response = await fetch(source, { signal: AbortSignal.timeout(120_000) });
  if (!response.ok) throw new Error(`Download GeoJSON fallito (HTTP ${response.status}).`);
  return response.json();
}

function rings({ geometry }) {
  if (geometry.type === 'Polygon') return geometry.coordinates;
  if (geometry.type === 'MultiPolygon') return geometry.coordinates.flat();
  throw new Error(`Geometria non supportata: ${geometry.type}`);
}

function isForeground({ properties: town }) {
  const province = Number(town.prov_istat_code_num ?? town.prov_istat_code);
  return province === 56 || (province === 53 && town.name === 'Pitigliano');
}

// Replica la proiezione della mappa esistente usando soltanto i 61 comuni in primo piano.
function makeProjection(towns) {
  const points = towns.flatMap(rings).flat();
  const xs = points.map(([x]) => x);
  const ys = points.map(([, y]) => y);
  const west = Math.min(...xs);
  const east = Math.max(...xs);
  const north = Math.max(...ys);
  const south = Math.min(...ys);
  const k = Math.cos((north + south) * Math.PI / 360);
  const scale = (width - 2 * padding) / ((east - west) * k);
  const height = Math.ceil((north - south) * scale + 2 * padding);
  const project = ([lng, lat]) => [
    Math.round((padding + (lng - west) * k * scale) * 10) / 10,
    Math.round((padding + (north - lat) * scale) * 10) / 10,
  ];
  return { height, project };
}

async function generate() {
  const { features } = await loadData(process.argv[2]);
  if (!Array.isArray(features)) throw new Error('Serve la raccolta GeoJSON dei comuni italiani.');
  const foreground = features.filter(isForeground);
  if (foreground.length !== 61 || !foreground.some(town => town.properties.name === 'Pitigliano')) {
    throw new Error('Dati incompleti: attesi i 60 comuni del Viterbese e Pitigliano.');
  }

  const { height, project } = makeProjection(foreground);
  const viewBox = `0 0 ${width} ${height}`;
  if (existsSync(mapFile)) {
    const currentMap = await readFile(mapFile, 'utf8');
    const currentBox = currentMap.match(/PROVINCE_VIEW_BOX\s*=\s*['"]([^'"]+)['"]/);
    if (!currentBox || currentBox[1] !== viewBox) {
      throw new Error(`viewBox diverso dalla mappa esistente. Calcolato: ${viewBox}. Nessun file scritto.`);
    }
  } else if (height !== 880) {
    throw new Error(`Proiezione inattesa: ${viewBox}. Verificare province-map.data.ts.`);
  }

  // La fascia di rispetto evita di tagliare i comuni lungo il bordo dello schermo.
  const inside = ([x, y]) =>
    Math.abs(x - width / 2) <= 2400 && Math.abs(y - height / 2) <= 1800;

  const land = [];
  const edges = new Map();

  for (const town of features) {
    const { geometry, properties } = town;
    const polygons = geometry.type === 'Polygon' ? [geometry.coordinates] : geometry.coordinates;
    const province = Number(properties.prov_istat_code_num ?? properties.prov_istat_code);
    const region = Number(properties.reg_istat_code_num ?? properties.reg_istat_code);
    const foreground = isForeground(town);

    for (const polygon of polygons) {
      const outer = polygon[0].map(project);
      if (!outer.some(inside)) continue;
      if (!province || !region) throw new Error('Codici ISTAT di provincia o regione assenti.');

      // Un unico riempimento, senza fessure fra comuni né acqua nelle enclavi.
      const area = outer.slice(1).reduce((sum, [x, y], i) =>
        sum + outer[i][0] * y - x * outer[i][1], 0);
      if (area < 0) outer.reverse();
      land.push('M' + outer.slice(0, -1).map(p => p.join(' ')).join('L') + 'Z');

      for (const ring of polygon) {
        let a = project(ring[0]).join(' ');
        for (let i = 1; i < ring.length; i++) {
          const b = project(ring[i]).join(' ');
          if (a === b) continue;
          const key = a < b ? a + '/' + b : b + '/' + a;
          const edge = edges.get(key);
          if (!edge) {
            edges.set(key, { a, b, province, region, foreground, layer: null });
          } else if (edge.province === 56 || province === 56) {
            // Le divisioni interne restano affidate ai tracciati interattivi.
            edge.layer = edge.province === province ? 'hidden' : 'viterbo';
          } else if (edge.region !== region) {
            edge.layer = 'regions';
          } else if (edge.province !== province) {
            edge.layer = 'provinces';
          } else if (!edge.foreground && !foreground) {
            edge.layer = 'municipalities';
          } else {
            edge.layer = 'hidden';
          }
          a = b;
        }
      }
    }
  }

  const layers = { municipalities: [], provinces: [], regions: [], viterbo: [] };
  const last = {};
  for (const { a, b, layer, province } of edges.values()) {
    // Un segmento senza comune adiacente può essere costa, non una divisione interna.
    const id = layer ?? (province === 56 ? 'viterbo' : 'hidden');
    if (id === 'hidden') continue;
    layers[id].push((last[id] === a ? '' : 'M' + a) + 'L' + b);
    last[id] = b;
  }

  const paths = [];
  for (const [id, segments] of Object.entries(layers)) {
    if (!segments.length) throw new Error(`Livello mancante: ${id}. Controllare il GeoJSON.`);
    const line = borders[id];
    paths.push(`    <path id="${id}" fill="none" stroke="${line.color}" stroke-width="${line.width}" d="${segments.join('')}"/>`);
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}">
  <!-- Confini comunali ISTAT, 1 gennaio 2026, elaborati da geojson-italy 2026.2.
       https://github.com/guglielmo/geojson-italy · https://creativecommons.org/licenses/by/4.0/ -->
  <g id="context" stroke-linecap="round" stroke-linejoin="round">
    <path id="land" fill="#000" fill-rule="nonzero" stroke="none" d="${land.join('')}"/>
${paths.join('\n')}
  </g>
</svg>\n`;

  await writeFile(output, svg, 'utf8');
  console.log(`Creato ${output} con 5 livelli. viewBox: ${viewBox}.`);
}

generate().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
```

<a id="chiusura"></a>

## 7. Chiusura della sessione

### Build e pubblicazione del 23 dicembre

L’utente ha richiesto il deploy e ha comunicato questo avviso di Angular.

```text
▲ [WARNING] src/app/hero/hero.css exceeded maximum budget. Budget 4.00 kB was not met by 141 bytes with a total of 4.14 kB.
```

È un avviso sulla soglia di dimensione del CSS di un componente. Da solo non documenta l’esito dell’intera build. È stato indicato di proseguire con `npx wrangler deploy` in caso di build riuscita. Non sono stati ricevuti il riepilogo finale della build, l’output di Wrangler o una conferma della pubblicazione. Nessuna modifica documentata ad `angular.json`, Wrangler, DNS o backend. Resta da ottimizzare `hero.css` e valutare il budget Angular, mantenendo distinti il limite di avviso e l’eventuale limite di errore.

### Verifiche nate da questa sessione

- [ ] Controllare la GIF su più dispositivi e dopo ricarica con cache. Se il difetto ricompare, distinguere avvio della GIF, scambio con il PNG e movimento del logo.
- [ ] Testare 30 secondi di inattività e 3 di scorrimento, annullamento al tocco, menu e dialoghi, cambio scheda e ritorno alla home.
- [ ] Confrontare lo spazio sotto il gruppo di supporto su desktop bassi e su mobile. Controllare la resa dei TTF locali e del grassetto.
- [ ] Controllare `province-context.svg#context` con i dati completi, gerarchia e continuità dei bordi, mare, Viterbo e Pitigliano. Provare 100% e 400% su Edge e una larghezza mobile. Logo e freccia sono da valutare separatamente.
- [ ] Dopo il riscontro eliminare, se ancora presenti e senza riferimenti, soltanto i quattro file delle due versioni superate del contesto.
- [ ] Verificare warning, esito di build e deploy, poi confrontare la versione pubblicata con quella locale.

### Convenzioni aggiunte

Per il codice ordinario usare blocchi inline. Quando si consegna un singolo file di codice, usare `.txt` da rinominare con l’estensione corretta. Per più file usare uno ZIP. La preferenza nasce dalle difficoltà incontrate scaricando un allegato `.mjs`. I dump restano file Markdown. Il delta di fine conversazione contiene esclusivamente la sessione corrente. Il main si crea su richiesta, mantenendo l’archivio esteso e la precedenza delle decisioni più recenti.

È stata richiesta anche l’unione dei quattro archivi in `main-dump_23-12-26_ViterbA.md`. Il presente file resta il solo delta della seconda sessione del 23 dicembre.
