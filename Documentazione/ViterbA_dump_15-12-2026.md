# ViterbA sito — Dump di sessione

- **Data dump:** 2026-12-15 (sessione iniziata il 2026-12-12)
- **Tipo:** solo delta di questa conversazione, non l'accumulato. Dump precedente: `ViterbA_dump_12-11-2026.md`.
- **Attendibilità del codice:** ricostruito da quanto scritto in chat e applicato dall'utente; i file reali non sono stati letti (tranne `intro-sequence.ts`, `app.html`, `app.css`, incollati all'inizio). Dove un punto non è stato confermato è indicato con **[non confermato]**.

---

## 1. Stato raggiunto

- Sito **online** su `https://viterba.it` (Cloudflare Workers, solo frontend statico).
- Routing attivo: `/` (home), `/map`, `/policy`.
- Mappa: vista **provincia** funzionante con overlay dei brani; vista **città di Viterbo non ancora fatta** (prossimo lavoro).
- Navbar a comparsa completa, pagina policy online, email `info@viterba.it` inoltrata.
- Video su R2: rimandato.

---

## 2. Bug risolti

### 2.1 Carosello visibile prima del click
- **Causa:** in `app.css` le regole che nascondono navbar e carosello erano finite dentro la media query `max-width: 768px`, quindi su desktop non valevano. `intro-sequence.ts` era corretto.
- **Stato:** risolto (confermato).

### 2.2 Transizioni delle slide del carosello
- `.carousel__slide` non aveva `transition-property: none`: con default `all` e durata inline si animavano anche le slide da riposizionare.
- Con esattamente 3 elementi una slide attraversava la vista (il dump precedente diceva che 3 bastavano: era sbagliato).
- Con 2 elementi resta la direzione di entrata invertita (non modificato).
- **Stato:** risolto (confermato).

### 2.3 Flash di carosello e pulsanti al ricaricamento
- **Causa:** con il routing `Home` è creata dal router e gli elementi potevano comparire un istante prima di ricevere le classi che li nascondono.
- **Soluzione:** logica invertita, gli elementi **nascono nascosti** e una classe li rivela (vale anche per logo e scritta d'invito).
- **Stato:** codice consegnato **[non confermato]**.

---

## 3. Decisioni di prodotto

### 3.1 Navbar
- Si apre cliccando il logo "VT" con foglia in alto a sinistra (`public/logo-mark.png`, presente nel deploy).
- Barra orizzontale in alto, larga quanto la colonna hero (50% desktop, 100% mobile): non copre il carosello.
- Si chiude ricliccando il VT o con click fuori. **Esc non scelto** (consigliato, da decidere). Scegliendo una voce **resta aperta**.
- Il click fuori agisce anche su ciò che sta sotto (es. mette in pausa il carosello): segnalato, nessuna decisione.
- Il VT entra scorrendo da sinistra 1 s dopo la fine dell'intro e ogni **15 s** fa un piccolo zoom avanti e indietro.
- Voci provvisorie: "Contatti" (ancora `#`, in futuro un overlay) e "Policy" (pagina `/policy`).

### 3.2 Hero
- "Ascolta" porta per ora a `https://linktr.ee/purino`. **Dopo il deploy** dovrà portare a una pagina del sito con i collegamenti a tutte le piattaforme digitali (il deploy è avvenuto, la pagina è da fare).
- Nuovo pulsante **"Esplora la mappa"** verso `/map`. "Merch" è ancora `#`.

### 3.3 Pagine interne
- Chi apre il link diretto va subito alla pagina, senza intro (guard riusabile).
- Ritorno alla home: pulsante con **sola freccia**, in alto a sinistra sotto il VT. La posizione della freccia **non deve essere legata** a quella del VT (l'utente non ha voluto variabili condivise).

### 3.4 Mappa
- **SVG** disegnato, non mappa reale: stile proprio, zone cliccabili, nessun servizio esterno.
- **Due livelli:** "provincia e oltre" e "Viterbo". La mappa unica è stata scartata perché quasi tutti i punti sono in città e Bolsena/Pitigliano sono lontane: su telefono i punti sarebbero stati incliccabili.
- Zone di tipo diverso: comuni interi, quartieri, punti specifici. Quartieri e frazioni come punti.
- Base: confini comunali ISTAT stilizzati. Territorio: provincia di Viterbo + Pitigliano, **nessun altro comune di confine per ora**.
- Click su una zona: **overlay** con titolo, link al brano e link al testo (il testo è un link esterno, non testo in pagina).
- Etichetta al passaggio del mouse: **titolo del brano**; niente sui comuni senza brano; sul comune di Viterbo **"ViterbA"**. Su telefono nessuna etichetta: il tocco apre direttamente.
- La grafica della mappa **va sistemata meglio** in seguito (richiesta dell'utente). Colori attuali provvisori.
- Il lago di Bolsena non si vede (i confini ISTAT includono l'acqua): eventualmente da aggiungere da OpenStreetMap.

### 3.5 Zone e brani (artista: Purino)
I nomi sono i titoli dei brani.

| Titolo | Posizione richiesta | Livello |
|---|---|---|
| ViterbA | Viale Bruno Buozzi 133 | città |
| San pellegrino | quartiere di San Pellegrino (chiesa o via) | città |
| Pilastro | quartiere Pilastro, Okay Center | città |
| Viterbo e provincia | Bolsena | provincia |
| Liceo Scientifico P. Ruffini | sulla scuola | città |
| Santa Rosa | casa di Santa Rosa | città |
| Murialdo | chiesa del quartiere | città |
| Pitigliano 51 | paese di Pitigliano | provincia |
| Riello | stazione degli autobus | città |
| Ponte di Cetti | dove c'era il Perfidia | città |
| VT terme | Terme dei Papi | città |
| Santa Barbara | chiesa del quartiere | città |
| Carmine | porta del Carmine | città |
| Valle Faul | dove si trova il gigante | città |
| ? RMX (aggiunto dopo) | solo coordinate | città |

Coordinate (scelte dall'utente su OpenStreetMap) e link sono in `song-zones.ts` (§6.6). Mancano: link di ascolto per Riello, Ponte di Cetti, VT terme, Carmine, Valle Faul; entrambi i link per "? RMX"; eventuali descrizioni (`info`).

---

## 4. Infrastruttura e pubblicazione

### 4.1 Scelta dell'hosting
- **Cloudflare Workers, static assets:** file statici gratuiti, via consigliata da Cloudflare per i progetti nuovi. Vercel gratuito scartato perché vieta l'uso commerciale (c'è il merch).
- Limite: **25 MiB per singolo file**.
- Worker: `viterba`. Cartella pubblicata: `fe/ng/dist/ng/browser`.

### 4.2 Comandi di deploy (da `fe/ng`)
```powershell
ng build
npx wrangler deploy
```
- L'avviso su `cf` 1.0 come nuova CLI consigliata è stato ignorato.
- Ultimo deploy riuscito: 2026-12-15, 12 file, `viterba.it (custom domain)`, nessun media.
- Ultimo build: iniziale 247 kB (67 kB trasferiti); chunk pigri `song-map` 96 kB e `policy` 3 kB.

### 4.3 `fe/ng/wrangler.jsonc`
```jsonc
{
  "name": "viterba",
  "compatibility_date": "2026-12-13",
  // Dominio pubblico del sito
  "routes": [{ "pattern": "viterba.it", "custom_domain": true }],
  "assets": {
    "directory": "./dist/ng/browser",
    // Necessario per aprire /map direttamente
    "not_found_handling": "single-page-application"
  }
}
```

### 4.4 Dominio
- `viterba.com` non disponibile. Comprato **`viterba.it` su Netsons** (rinnovo visto: 8,35 € + IVA/anno).
- Nameserver sostituiti con quelli di Cloudflare; dominio attivo. Cloudflare non aveva record DNS importati.
- `www.viterba.it` **non configurato**.

### 4.5 Email
- **Cloudflare Email Routing:** `info@viterba.it` → `andrea.mirto1997@gmail.com` (l'utente ha risposto "funziona" **[dettaglio non confermato]**).
- Solo inoltro: le risposte partono dall'indirizzo Gmail.

### 4.6 Video (rimandato)
- `video-01.mp4` originale da **468 MiB**: ha fatto fallire il primo deploy; non è più nel build.
- Deciso di tenere i video fuori dal sito perché ce ne saranno altri; poi la questione è stata rimandata. Alternativa discussa: se compressi stanno sotto i 25 MiB possono restare in `public/media/`.
- Piano: bucket R2 `viterba-media`, dominio personalizzato `media.viterba.it` (l'URL `r2.dev` è solo per test), costante `VIDEO_BASE_URL` in `media-items.ts`. Bucket **non ancora creato** per quanto noto.
- Niente zip: gli MP4 si ricodificano. Comando (originali fuori dal progetto):
```powershell
winget install Gyan.FFmpeg
New-Item -ItemType Directory -Force compressed
Get-ChildItem *.mp4, *.mov | ForEach-Object {
  ffmpeg -i $_.FullName -vf "scale=-2:720" -c:v libx264 -crf 28 -preset slow -c:a aac -b:a 128k -movflags +faststart "compressed\$($_.BaseName).mp4"
}
```
- GitHub rifiuta file oltre 100 MB: l'originale non deve finire in un commit.
- **Da verificare:** contenuto attuale di `media-items.ts`. Se punta ancora a file locali rimossi o a un URL segnaposto, il carosello online è rotto.

### 4.7 Backend (in futuro, solo discussione)
Deploy separato dal frontend: hosting Java 21 + MySQL (Workers non esegue Spring Boot), `api.viterba.it` con CORS, URL delle API negli environment (`ng generate environments`), segreti fuori dal repository, security da attivare. Alternativa (Angular dentro Spring) sconsigliata senza un server proprio. Resta da definire cosa dovrà fare il backend.

---

## 5. Comandi Angular eseguiti / indicati

```powershell
ng generate component home
ng generate component song-map
ng generate guard core/skip-intro              # CanActivate
ng generate component song-map/province-map
ng generate component song-map/song-overlay
ng generate component song-map/map-tooltip
ng generate component policy
ng generate component shared/back-link
```

---

## 6. Codice (stato attuale)

Non modificati in questa sessione: `core/intro-sequence.ts`, `core/intro.config.ts`, `media-carousel.html`, `media-carousel.config.ts`, `media-lightbox/*`, `app.config.ts`.

### 6.1 File nuovi e modificati, mappa della struttura
```text
fe/ng/
├─ wrangler.jsonc                      (nuovo)
├─ public/logo-mark.png                (nuovo)
└─ src/
   ├─ styles.css
   └─ app/
      ├─ app.ts / app.html / app.css / app.routes.ts
      ├─ core/          skip-intro-guard.ts, site-link.ts      (nuovi)
      ├─ home/          home.ts / .html / .css                 (nuovo)
      ├─ hero/          hero.ts / .html / .css, hero-links.ts
      ├─ navbar/        navbar.ts / .html / .css, nav-links.ts
      ├─ media-carousel/  media-carousel.ts / .css
      ├─ shared/back-link/                                     (nuovo)
      ├─ policy/        policy.ts / .html / .css, policy-content.ts   (nuovo)
      └─ song-map/                                             (nuovo)
         ├─ song-map.ts / .html / .css
         ├─ song-zones.ts
         ├─ province-map.data.ts       (generato)
         ├─ province-map/
         ├─ song-overlay/
         └─ map-tooltip/
```

### 6.2 Root

#### `src/styles.css`
```css
:root {
  --color-bg-light: #fff;
  --color-bg-dark: #000;
  /* Larghezza della colonna hero, condivisa con la navbar */
  --hero-column-width: 50%;
}

/* Mobile: l'hero occupa tutta la larghezza */
@media (max-width: 768px) {
  :root {
    --hero-column-width: 100%;
  }
}

/* Reset globale */
*,
*::before,
*::after {
  box-sizing: border-box;
}

html,
body {
  margin: 0;
}

/* Blocca lo scroll finché l'intro o un overlay sono attivi */
html:has(.app--intro-active),
html:has(.lightbox),
html:has(.song-overlay) {
  overflow: hidden;
}
```

#### `app.ts`
```ts
import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { IntroSequence } from './core/intro-sequence';
import { INTRO_CONFIG } from './core/intro.config';
import { Navbar } from './navbar/navbar';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly intro = inject(IntroSequence);
  protected readonly backgroundTransitionMs = INTRO_CONFIG.backgroundTransitionDurationMs;
  protected readonly contentRevealDuration = `${INTRO_CONFIG.contentRevealDurationMs}ms`;
}
```

#### `app.html`
```html
<div
  class="app"
  [class.app--dark]="intro.isDark()"
  [class.app--intro-active]="intro.isActive()"
  [style.transition-duration.ms]="backgroundTransitionMs"
  [style.--content-reveal-duration]="contentRevealDuration"
>
  <app-navbar class="app__navbar" />

  <router-outlet />
</div>
```

#### `app.css`
```css
/* Sfondo pagina: bianco in partenza, nero a intro avviata */
.app {
  min-height: 100dvh;
  background-color: var(--color-bg-light);
  transition-property: background-color;
  transition-timing-function: linear;
}

.app--dark {
  background-color: var(--color-bg-dark);
}

/* Navbar: nascosta durante l'intro, compare a logo arrivato */
.app__navbar {
  transition-property: opacity, visibility;
  transition-duration: var(--content-reveal-duration);
}

.app--intro-active .app__navbar {
  opacity: 0;
  visibility: hidden;
}
```

#### `app.routes.ts`
```ts
import { Routes } from '@angular/router';
import { skipIntroGuard } from './core/skip-intro-guard';
import { Home } from './home/home';

export const routes: Routes = [
  { path: '', component: Home },
  {
    path: 'map',
    loadComponent: () => import('./song-map/song-map').then((m) => m.SongMap),
    canActivate: [skipIntroGuard],
  },
  {
    path: 'policy',
    loadComponent: () => import('./policy/policy').then((m) => m.Policy),
    canActivate: [skipIntroGuard],
  },
  // Percorsi sconosciuti: ritorno alla home
  { path: '**', redirectTo: '' },
];
```
Le pagine interne sono caricate solo quando servono, così la home non scarica i dati della mappa.

### 6.3 `core/`

#### `skip-intro-guard.ts`
```ts
import { inject } from '@angular/core';
import { CanActivateFn } from '@angular/router';
import { IntroSequence } from './intro-sequence';

/** Le pagine interne si aprono senza intro */
export const skipIntroGuard: CanActivateFn = () => {
  inject(IntroSequence).skip();
  return true;
};
```

#### `site-link.ts`
```ts
/** Collegamento a una pagina del sito o a un indirizzo esterno */
export type SiteLink =
  | { kind: 'internal'; label: string; route: string }
  | { kind: 'external'; label: string; url: string };
```

### 6.4 Home, hero, carosello

#### `home/home.ts`
```ts
import { Component, inject } from '@angular/core';
import { IntroSequence } from '../core/intro-sequence';
import { Hero } from '../hero/hero';
import { MediaCarousel } from '../media-carousel/media-carousel';

@Component({
  selector: 'app-home',
  imports: [Hero, MediaCarousel],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  protected readonly intro = inject(IntroSequence);
}
```

#### `home/home.html`
```html
<main class="layout" [class.layout--revealed]="!intro.isActive()">
  <app-hero class="layout__hero" />
  <app-media-carousel class="layout__media" />
</main>
```

#### `home/home.css`
```css
:host {
  display: block;
}

/* Desktop: due colonne affiancate a tutta altezza */
.layout {
  display: grid;
  grid-template-columns: var(--hero-column-width) 1fr;
  min-height: 100dvh;
}

/* Mobile: colonne impilate, hero a schermo intero e carosello sotto */
@media (max-width: 768px) {
  .layout {
    grid-template-columns: 1fr;
  }

  .layout__hero {
    min-height: 100dvh;
  }
}

/* Carosello: nascosto di default, rivelato a intro finita */
.layout__media {
  opacity: 0;
  visibility: hidden;
  transition-property: opacity, visibility;
  transition-duration: var(--content-reveal-duration);
}

.layout--revealed .layout__media {
  opacity: 1;
  visibility: visible;
}
```

#### `hero/hero-links.ts`
```ts
import { SiteLink } from '../core/site-link';

/** Collegamenti dell'hero, nell'ordine di visualizzazione */
export const HERO_LINKS: readonly SiteLink[] = [
  // TODO: dopo il deploy sostituire con la pagina interna delle piattaforme
  { kind: 'external', label: 'Ascolta', url: 'https://linktr.ee/purino' },
  { kind: 'external', label: 'Merch', url: '#' },
  { kind: 'internal', label: 'Esplora la mappa', route: '/map' },
];
```

#### `hero/hero.ts` (solo le differenze)
```ts
import { RouterLink } from '@angular/router';

// nel decoratore @Component
  imports: [RouterLink],
```

#### `hero/hero.html`
```html
<div
  #logo
  class="hero__logo"
  [class.hero__logo--ready]="intro.phase() !== 'idle'"
  [class.hero__logo--centered]="intro.isLogoCentered()"
  [style.transition-duration.ms]="config.logoMoveDurationMs"
>
  <img
    class="hero__logo-image"
    [class.hero__logo-image--hidden]="intro.isGifLoaded()"
    [src]="assets.firstFrame"
    alt="ViterbA"
    (load)="onFirstFrameLoad()"
    (error)="intro.skip()"
  />

  @if (intro.isGifRequested()) {
    <img
      class="hero__logo-image hero__logo-image--overlay"
      [class.hero__logo-image--hidden]="intro.isStatic()"
      [src]="assets.animation"
      alt=""
      aria-hidden="true"
      (load)="onAnimationLoad()"
      (error)="intro.skip()"
    />
  }

  <img
    class="hero__logo-image hero__logo-image--overlay"
    [class.hero__logo-image--hidden]="!intro.isStatic()"
    [src]="assets.finalFrame"
    alt="ViterbA"
  />

  <p
    class="hero__prompt"
    [class.hero__prompt--visible]="intro.phase() === 'waiting'"
    [style.transition-duration.ms]="config.contentRevealDurationMs"
  >
    Clicca ovunque per entrare in ViterbA
  </p>
</div>

<div
  class="hero__content"
  [class.hero__content--visible]="!intro.isActive()"
  [style.transition-duration.ms]="config.contentRevealDurationMs"
>
  <p class="hero__tagline">la prima e unica mappa musicale della Tuscia, segui il progetto:</p>

  <ul class="hero__links">
    @for (link of links; track link.label) {
      <li>
        @if (link.kind === 'internal') {
          <a class="hero__link" [routerLink]="link.route">{{ link.label }}</a>
        } @else {
          <a class="hero__link" [href]="link.url" target="_blank" rel="noopener noreferrer">
            {{ link.label }}
          </a>
        }
      </li>
    }
  </ul>
</div>
```

#### `hero/hero.css` (differenze rispetto al dump precedente)
Eliminate: `.hero__logo--pending`, `.hero__prompt--hidden`, `.hero__content--hidden`. Aggiunte in fondo:
```css
/* Elementi nascosti di default, rivelati dalla fase dell'intro */
.hero__logo,
.hero__prompt,
.hero__content {
  opacity: 0;
}

.hero__content {
  visibility: hidden;
}

.hero__logo--ready,
.hero__prompt--visible,
.hero__content--visible {
  opacity: 1;
}

.hero__content--visible {
  visibility: visible;
}
```

#### `media-carousel/media-carousel.css` (regola modificata)
```css
.carousel__slide {
  position: absolute;
  inset: 0;
  cursor: pointer;
  transition-property: none;
  transition-timing-function: ease-in-out;
}
```
`.carousel__slide--animated` resta subito sotto, per poterla sovrascrivere.

#### `media-carousel/media-carousel.ts` (metodo modificato)
```ts
  /** Scorrono solo le slide vicine alla vista che si spostano di una posizione; le altre si riposizionano senza transizione */
  protected isAnimated(index: number): boolean {
    const current = this.offsetFor(index, this.currentIndex());
    const previous = this.offsetFor(index, this.previousIndex());

    return Math.abs(current) <= 1 && Math.abs(previous) <= 1 && Math.abs(current - previous) <= 1;
  }
```

### 6.5 Navbar

#### `navbar/nav-links.ts`
```ts
import { SiteLink } from '../core/site-link';

/** Voci della navbar, nell'ordine di visualizzazione */
export const NAV_LINKS: readonly SiteLink[] = [
  { kind: 'external', label: 'Contatti', url: '#' },
  { kind: 'internal', label: 'Policy', route: '/policy' },
];
```

#### `navbar/navbar.ts`
```ts
import { Component, ElementRef, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IntroSequence } from '../core/intro-sequence';
import { NAV_LINKS } from './nav-links';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
  host: {
    '(document:click)': 'onDocumentClick($event)',
  },
})
export class Navbar {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  protected readonly intro = inject(IntroSequence);
  protected readonly links = NAV_LINKS;
  protected readonly logoSrc = 'logo-mark.png';
  protected readonly isOpen = signal(false);

  protected toggle(): void {
    this.isOpen.update((isOpen) => !isOpen);
  }

  /** Chiude la barra al click fuori dalla navbar */
  onDocumentClick(event: Event): void {
    if (!this.host.nativeElement.contains(event.target as Node)) {
      this.isOpen.set(false);
    }
  }
}
```

#### `navbar/navbar.html`
```html
<nav
  class="navbar"
  [class.navbar--open]="isOpen()"
  [class.navbar--ready]="!intro.isActive()"
  aria-label="Menu principale"
>
  <button
    type="button"
    class="navbar__toggle"
    aria-controls="navbar-panel"
    [attr.aria-expanded]="isOpen()"
    [attr.aria-label]="isOpen() ? 'Chiudi menu' : 'Apri menu'"
    (click)="toggle()"
  >
    <img class="navbar__logo" [src]="logoSrc" alt="" />
  </button>

  <div id="navbar-panel" class="navbar__panel">
    <ul class="navbar__links">
      @for (link of links; track link.label) {
        <li>
          @if (link.kind === 'internal') {
            <a class="navbar__link" [routerLink]="link.route">{{ link.label }}</a>
          } @else {
            <a class="navbar__link" [href]="link.url">{{ link.label }}</a>
          }
        </li>
      }
    </ul>
  </div>
</nav>
```

#### `navbar/navbar.css`
Il valore di `--navbar-logo-offset` può essere stato ritoccato dall'utente.
```css
:host {
  /* Valori provvisori, da tarare */
  --navbar-height: 4rem;
  --navbar-logo-offset: 0.25rem;
  --navbar-logo-height: 3rem;
  --navbar-bg: rgb(0 0 0 / 0.85);
  --navbar-color: #fff;
  --navbar-transition-duration: 300ms;
  --navbar-logo-enter-delay: 1s;
  --navbar-logo-enter-duration: 600ms;
  --navbar-logo-pulse-interval: 15s;
  --navbar-logo-pulse-scale: 1.18;

  position: fixed;
  inset: 0 auto auto 0;
  width: var(--hero-column-width);
  z-index: 100;
  display: block;
  height: var(--navbar-height);
  /* I click passano attraverso, tranne su logo e barra aperta */
  pointer-events: none;
}

.navbar {
  position: relative;
  height: 100%;
}

.navbar__toggle {
  position: absolute;
  top: 50%;
  left: var(--navbar-logo-offset);
  z-index: 1;
  padding: 0;
  border: 0;
  background: none;
  cursor: pointer;
  pointer-events: auto;
  transform: translateY(-50%);
  transition: scale var(--navbar-transition-duration);
}

.navbar__toggle:hover,
.navbar__toggle:focus-visible {
  scale: 1.1;
}

.navbar__logo {
  display: block;
  width: auto;
  height: var(--navbar-logo-height);
}

.navbar__panel {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  padding: 0 6rem;
  background-color: var(--navbar-bg);
  pointer-events: auto;
  opacity: 0;
  visibility: hidden;
  transform: translateY(-100%);
  transition-property: transform, opacity, visibility;
  transition-duration: var(--navbar-transition-duration);
}

/* inherit: la barra resta comunque nascosta se lo è l'host (intro) */
.navbar--open .navbar__panel {
  opacity: 1;
  visibility: inherit;
  transform: none;
}

.navbar__links {
  display: flex;
  gap: 1.5rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.navbar__link {
  color: var(--navbar-color);
  text-decoration: none;
  text-transform: uppercase;
}

/* Ingresso da sinistra a intro finita */
.navbar--ready .navbar__toggle {
  animation: navbar-logo-enter var(--navbar-logo-enter-duration) ease-out
    var(--navbar-logo-enter-delay) both;
}

/* Richiamo periodico: sull'immagine, per non interferire con l'hover del pulsante */
.navbar--ready .navbar__logo {
  animation: navbar-logo-pulse var(--navbar-logo-pulse-interval) ease-in-out
    var(--navbar-logo-enter-delay) infinite;
}

@keyframes navbar-logo-enter {
  from {
    translate: calc(-100% - var(--navbar-logo-offset)) 0;
  }
}

/* Lo zoom occupa l'ultimo 3% dell'intervallo (circa 0,45 s su 15 s) */
@keyframes navbar-logo-pulse {
  0%,
  97%,
  100% {
    scale: 1;
  }

  98.5% {
    scale: var(--navbar-logo-pulse-scale);
  }
}
```
**[non confermato]** quale durata dello zoom è in uso: in alternativa `94%` e `97%` al posto di `97%` e `98.5%` (circa 0,9 s).

### 6.6 Mappa (`song-map/`)

#### `song-map.ts`
```ts
import { Component, signal } from '@angular/core';
import { BackLink } from '../shared/back-link/back-link';
import { MapHover, MapTooltip } from './map-tooltip/map-tooltip';
import { ProvinceMap } from './province-map/province-map';
import { SongOverlay } from './song-overlay/song-overlay';
import { SongZone } from './song-zones';

@Component({
  selector: 'app-song-map',
  imports: [BackLink, ProvinceMap, SongOverlay, MapTooltip],
  templateUrl: './song-map.html',
  styleUrl: './song-map.css',
})
export class SongMap {
  protected readonly selectedZone = signal<SongZone | null>(null);
  protected readonly hover = signal<MapHover | null>(null);
}
```

#### `song-map.html`
```html
<app-back-link />

<app-province-map (zoneSelected)="selectedZone.set($event)" (hovered)="hover.set($event)" />

@if (selectedZone(); as zone) {
  <app-song-overlay [zone]="zone" (closed)="selectedZone.set(null)" />
}

@if (hover(); as current) {
  <app-map-tooltip [hover]="current" />
}
```

#### `song-map.css`
```css
:host {
  display: block;
  padding: 5rem 1.5rem;
  color: #fff;
}
```

#### `song-zones.ts`
```ts
/** Livello della mappa: provincia (e oltre) o città di Viterbo */
export type MapLevel = 'province' | 'city';

export interface GeoPoint {
  lat: number;
  lng: number;
}

/** Area di un comune oppure punto preciso */
export type ZoneLocation =
  | { kind: 'town'; town: string }
  | { kind: 'point'; position: GeoPoint };

/** Collegamenti di un brano */
export interface SongLinks {
  listen?: string;
  lyrics?: string;
}

/** Zona cliccabile della mappa, collegata a un brano */
export interface SongZone {
  id: string;
  title: string;
  level: MapLevel;
  location: ZoneLocation;
  info?: string;
  links?: SongLinks;
}

const town = (name: string): ZoneLocation => ({ kind: 'town', town: name });
const point = (lat: number, lng: number): ZoneLocation => ({ kind: 'point', position: { lat, lng } });

export const SONG_ZONES: readonly SongZone[] = [
  // Provincia e oltre
  {
    id: 'viterbo-e-provincia',
    title: 'Viterbo e provincia',
    level: 'province',
    location: town('Bolsena'),
    links: {
      listen: 'https://distrokid.com/hyperfollow/purino/viterbo-e-provincia-feat-secch--mpbig?ref=release',
      lyrics: 'https://genius.com/Purino-viterbo-e-provincia-lyrics',
    },
  },
  {
    id: 'pitigliano-51',
    title: 'Pitigliano 51',
    level: 'province',
    location: town('Pitigliano'),
    links: {
      listen: 'https://distrokid.com/hyperfollow/purino/pitigliano-51-feat-tufology-crew?ref=release',
      lyrics: 'https://genius.com/Purino-pitigliano-51-lyrics',
    },
  },

  // Città
  {
    id: 'viterba',
    title: 'ViterbA',
    level: 'city',
    location: point(42.423187, 12.093828),
    links: {
      listen: 'https://distrokid.com/hyperfollow/purino/viterba',
      lyrics: 'https://genius.com/Purino-viterba-lyrics',
    },
  },
  {
    id: 'san-pellegrino',
    title: 'San pellegrino',
    level: 'city',
    location: point(42.413736, 12.105635),
    links: {
      listen: 'https://distrokid.com/hyperfollow/purino/san-pellegrino-feat-lofo--harion?ref=release',
      lyrics: 'https://genius.com/Purino-san-pellegrino-lyrics',
    },
  },
  {
    id: 'pilastro',
    title: 'Pilastro',
    level: 'city',
    location: point(42.424169, 12.097208),
    links: {
      listen: 'https://distrokid.com/hyperfollow/purino/pilastro-feat-tezu-eroskety--phils?ref=release',
      lyrics: 'https://genius.com/Purino-pilastro-lyrics',
    },
  },
  {
    id: 'liceo-ruffini',
    title: 'Liceo Scientifico P. Ruffini',
    level: 'city',
    location: point(42.41773, 12.109616),
    links: {
      listen: 'https://distrokid.com/hyperfollow/purino/liceo-scientifico-p-ruffini-feat-fuser?ref=release',
      lyrics: 'https://genius.com/Purino-liceo-scientifico-p-ruffini-lyrics',
    },
  },
  {
    id: 'santa-rosa',
    title: 'Santa Rosa',
    level: 'city',
    location: point(42.419689, 12.108605),
    links: {
      listen: 'https://distrokid.com/hyperfollow/purino/santa-rosa?ref=release',
      lyrics: 'https://genius.com/Purino-santa-rosa-lyrics',
    },
  },
  {
    id: 'murialdo',
    title: 'Murialdo',
    level: 'city',
    location: point(42.413689, 12.120658),
    links: {
      listen: 'https://distrokid.com/hyperfollow/purino/murialdo?ref=release',
      lyrics: 'https://genius.com/Purino-murialdo-lyrics',
    },
  },
  {
    id: 'riello',
    title: 'Riello',
    level: 'city',
    location: point(42.426171, 12.095666),
    links: { lyrics: 'https://genius.com/Purino-riello-lyrics' },
  },
  {
    id: 'ponte-di-cetti',
    title: 'Ponte di Cetti',
    level: 'city',
    location: point(42.37933, 12.073572),
    links: { lyrics: 'https://genius.com/Purino-ponte-di-cetti-lyrics' },
  },
  {
    id: 'vt-terme',
    title: 'VT terme',
    level: 'city',
    location: point(42.413898, 12.064984),
    links: { lyrics: 'https://genius.com/Purino-vt-terme-lyrics' },
  },
  {
    id: 'santa-barbara',
    title: 'Santa Barbara',
    level: 'city',
    location: point(42.43928, 12.108849),
    links: {
      listen: 'https://distrokid.com/hyperfollow/purino/santa-barbara-sb-feat-mirko-mazzotta?ref=release',
      lyrics: 'https://genius.com/Purino-santa-barbara-lyrics',
    },
  },
  {
    id: 'carmine',
    title: 'Carmine',
    level: 'city',
    location: point(42.412031, 12.103208),
    links: { lyrics: 'https://genius.com/Purino-carmine-lyrics' },
  },
  {
    id: 'valle-faul',
    title: 'Valle Faul',
    level: 'city',
    location: point(42.416726, 12.102162),
    links: { lyrics: 'https://genius.com/Purino-valle-faul-lyrics' },
  },
  {
    id: 'unknown-rmx',
    title: '? RMX',
    level: 'city',
    location: point(42.442693, 12.090578),
  },
];
```

#### `province-map.data.ts` (generato, non incluso per dimensione)
- Circa 87 kB; 61 comuni (provincia di Viterbo + Pitigliano); `PROVINCE_VIEW_BOX = '0 0 1000 880'`.
- Esporta `TownShape { name; path }`, `PROVINCE_VIEW_BOX`, `PROVINCE_TOWNS`.
- Fonte: `openpolis/geojson-italy` (dati ISTAT, CC BY), file `limits_P_56_municipalities.geojson` e `limits_P_53_municipalities.geojson`.
- Il file è stato consegnato in chat. Script per rigenerarlo:

```python
import json, math, urllib.request

BASE = 'https://raw.githubusercontent.com/openpolis/geojson-italy/master/geojson/'

def load(province):
    with urllib.request.urlopen(f'{BASE}limits_P_{province}_municipalities.geojson') as response:
        return json.load(response)['features']

towns = load(56) + [f for f in load(53) if f['properties']['name'] == 'Pitigliano']

def polys(g):
    return g['coordinates'] if g['type'] == 'MultiPolygon' else [g['coordinates']]

pts = [c for f in towns for p in polys(f['geometry']) for r in p for c in r]
lng0, lng1 = min(c[0] for c in pts), max(c[0] for c in pts)
lat0, lat1 = min(c[1] for c in pts), max(c[1] for c in pts)
k = math.cos(math.radians((lat0 + lat1) / 2))
pad, width = 10, 1000
s = (width - 2 * pad) / ((lng1 - lng0) * k)
height = math.ceil((lat1 - lat0) * s + 2 * pad)

def ring(r):
    out = []
    for lng, lat, *_ in r:
        p = (round(pad + (lng - lng0) * k * s, 1), round(pad + (lat1 - lat) * s, 1))
        if not out or out[-1] != p:
            out.append(p)
    return 'M' + 'L'.join(f'{x:g} {y:g}' for x, y in out) + 'Z'

q = lambda t: "'" + t.replace('\\', '\\\\').replace("'", "\\'") + "'"
rows = []
for f in sorted(towns, key=lambda f: f['properties']['name']):
    d = ''.join(ring(r) for p in polys(f['geometry']) for r in p)
    rows.append((f['properties']['name'], d))

ts = ("// File generato dai confini ISTAT al 1/1/2026 (openpolis/geojson-italy, CC BY): non modificare a mano\n\n"
      "export interface TownShape {\n  name: string;\n  path: string;\n}\n\n"
      f"export const PROVINCE_VIEW_BOX = '0 0 {width} {height}';\n\n"
      "export const PROVINCE_TOWNS: readonly TownShape[] = [\n"
      + ''.join(f"  {{ name: {q(n)}, path: '{d}' }},\n" for n, d in rows) + "];\n")

with open('province-map.data.ts', 'w', encoding='utf-8') as out:
    out.write(ts)
```

#### `province-map/province-map.ts`
```ts
import { Component, output } from '@angular/core';
import { MapHover } from '../map-tooltip/map-tooltip';
import { PROVINCE_TOWNS, PROVINCE_VIEW_BOX } from '../province-map.data';
import { SONG_ZONES, SongZone } from '../song-zones';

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

  protected select(town: (typeof TOWNS)[number]): void {
    if (town.isCity) {
      this.citySelected.emit();
    } else if (town.zone) {
      this.zoneSelected.emit(town.zone);
    }
  }

  protected showLabel(event: PointerEvent, label: string | undefined): void {
    if (event.pointerType === 'mouse' && label) {
      this.hovered.emit({ text: label, x: event.clientX, y: event.clientY });
    }
  }

  protected hideLabel(): void {
    this.hovered.emit(null);
  }
}
```
`citySelected` è emesso ma **non ancora collegato**.

#### `province-map/province-map.html`
```html
<svg
  class="province-map"
  [attr.viewBox]="viewBox"
  role="group"
  aria-label="Mappa della provincia di Viterbo"
>
  @for (town of towns; track town.name) {
    <path
      class="province-map__town"
      [class.province-map__town--song]="town.zone"
      [class.province-map__town--city]="town.isCity"
      [attr.d]="town.path"
      [attr.role]="town.label ? 'button' : null"
      [attr.tabindex]="town.label ? 0 : null"
      [attr.aria-label]="town.label"
      (click)="select(town)"
      (keydown.enter)="select(town)"
      (keydown.space)="select(town); $event.preventDefault()"
      (pointermove)="showLabel($event, town.label)"
      (pointerleave)="hideLabel()"
    />
  }
</svg>
```

#### `province-map/province-map.css`
```css
:host {
  /* Colori provvisori */
  --town-fill: #262626;
  --town-stroke: #777;
  --town-song-fill: #6fd44a;
  --town-city-fill: #2e8b3a;

  display: block;
}

.province-map {
  display: block;
  width: 100%;
  max-height: calc(100dvh - 10rem);
}

.province-map__town {
  fill: var(--town-fill);
  stroke: var(--town-stroke);
  vector-effect: non-scaling-stroke;
}

.province-map__town--song {
  fill: var(--town-song-fill);
  cursor: pointer;
}

.province-map__town--city {
  fill: var(--town-city-fill);
  cursor: pointer;
}

.province-map__town[role='button']:hover,
.province-map__town[role='button']:focus-visible {
  outline: none;
  stroke: #fff;
  stroke-width: 2;
}
```

#### `song-overlay/song-overlay.ts`
```ts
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
```

#### `song-overlay/song-overlay.html`
```html
<div
  class="song-overlay"
  role="dialog"
  aria-modal="true"
  aria-labelledby="song-overlay-title"
  (click)="close()"
>
  <div class="song-overlay__panel" (click)="$event.stopPropagation()">
    <button type="button" class="song-overlay__close" aria-label="Chiudi" (click)="close()">
      <span aria-hidden="true">×</span>
    </button>

    <h2 id="song-overlay-title">{{ zone().title }}</h2>

    @if (zone().info; as info) {
      <p>{{ info }}</p>
    }

    <div class="song-overlay__links">
      @for (link of links(); track link.label) {
        <a class="song-overlay__link" [href]="link.url" target="_blank" rel="noopener noreferrer">
          {{ link.label }}
        </a>
      }
    </div>
  </div>
</div>
```

#### `song-overlay/song-overlay.css`
```css
.song-overlay {
  position: fixed;
  inset: 0;
  z-index: 200;
  display: grid;
  place-items: center;
  padding: 1.5rem;
  background-color: rgb(0 0 0 / 0.8);
}

.song-overlay__panel {
  position: relative;
  width: min(100%, 26rem);
  padding: 3rem 1.5rem 2rem;
  border-radius: 1rem;
  background-color: #111;
  color: #fff;
  text-align: center;
}

.song-overlay__close {
  position: absolute;
  top: 0.75rem;
  right: 0.75rem;
  border: 0;
  background: none;
  color: inherit;
  font-size: 1.75rem;
  cursor: pointer;
}

.song-overlay__link {
  display: inline-block;
  padding: 0.75rem 1.5rem;
  border-radius: 999px;
  background-color: #fff;
  color: #000;
  font-weight: 600;
  text-decoration: none;
}

.song-overlay__links {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.75rem;
}
```

#### `map-tooltip/` **[funzionamento non confermato]**
```ts
// map-tooltip.ts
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
```
```html
<!-- map-tooltip.html -->
{{ hover().text }}
```
```css
/* map-tooltip.css */
:host {
  position: fixed;
  z-index: 150;
  margin: 1rem 0 0 1rem;
  padding: 0.4rem 0.75rem;
  border-radius: 999px;
  background-color: #fff;
  color: #000;
  font-size: 0.875rem;
  font-weight: 600;
  white-space: nowrap;
  pointer-events: none;
}
```

### 6.7 `shared/back-link/`
```ts
// back-link.ts
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

/** Freccia di ritorno alla home per le pagine interne */
@Component({
  selector: 'app-back-link',
  imports: [RouterLink],
  templateUrl: './back-link.html',
  styleUrl: './back-link.css',
})
export class BackLink {}
```
```html
<!-- back-link.html -->
<a class="back-link" routerLink="/" aria-label="Torna alla home">
  <span aria-hidden="true">←</span>
</a>
```
```css
/* back-link.css */
:host {
  --back-button-top: 4.5rem;
  --back-button-left: 0.25rem;
}

/* Ritorno alla home, sotto il logo del menu */
.back-link {
  position: fixed;
  top: var(--back-button-top);
  left: var(--back-button-left);
  z-index: 10;
  display: grid;
  place-items: center;
  width: 2.75rem;
  height: 2.75rem;
  border-radius: 50%;
  background-color: rgb(255 255 255 / 0.15);
  color: #fff;
  font-size: 1.5rem;
  text-decoration: none;
}
```

### 6.8 `policy/`

#### `policy.ts`
```ts
import { Component } from '@angular/core';
import { BackLink } from '../shared/back-link/back-link';
import { POLICY_SECTIONS } from './policy-content';

@Component({
  selector: 'app-policy',
  imports: [BackLink],
  templateUrl: './policy.html',
  styleUrl: './policy.css',
})
export class Policy {
  protected readonly sections = POLICY_SECTIONS;
}
```

#### `policy.html`
```html
<app-back-link />

<main class="policy">
  <h1>Policy</h1>

  @for (section of sections; track section.title) {
    <section>
      <h2>{{ section.title }}</h2>
      @for (paragraph of section.paragraphs; track $index) {
        <p>{{ paragraph }}</p>
      }
      @if (section.link; as link) {
        <a [href]="link.url" target="_blank" rel="noopener noreferrer">{{ link.label }}</a>
      }
    </section>
  }
</main>
```

#### `policy.css`
```css
:host {
  display: block;
  color: #fff;
}

.policy {
  max-width: 40rem;
  margin: 0 auto;
  padding: 5rem 3.5rem;
}

.policy a {
  color: inherit;
}
```

#### `policy-content.ts`
Versione con `info@viterba.it` **[sostituzione dell'email non confermata: controllare il file]**.
```ts
export interface PolicySection {
  title: string;
  paragraphs: readonly string[];
  link?: { label: string; url: string };
}

/** Sezioni della pagina policy, nell'ordine di visualizzazione */
export const POLICY_SECTIONS: readonly PolicySection[] = [
  {
    title: 'Titolare del trattamento',
    paragraphs: [
      'Il titolare del trattamento è Andrea Mirto, contattabile all’indirizzo info@viterba.it.',
      'Ultimo aggiornamento: 15 dicembre 2026.',
    ],
    link: { label: 'Scrivi al titolare', url: 'mailto:info@viterba.it' },
  },
  {
    title: 'Dati trattati e finalità',
    paragraphs: [
      'Durante la navigazione vengono trattati dati tecnici, come indirizzo IP, tipo di browser, pagina richiesta e orario, necessari a mostrare il sito e a proteggerlo. La base giuridica è il legittimo interesse del titolare (art. 6, par. 1, lett. f del GDPR).',
      'Se ci scrivi via email, trattiamo il tuo indirizzo e il contenuto del messaggio solo per risponderti.',
      'Il sito non usa cookie di profilazione né strumenti di analisi delle visite.',
    ],
  },
  {
    title: 'Destinatari, trasferimenti e conservazione',
    paragraphs: [
      'Il sito è ospitato da Cloudflare, Inc., che tratta i dati tecnici per conto del titolare. I dati possono essere trasferiti negli Stati Uniti sulla base dell’EU-U.S. Data Privacy Framework e delle clausole contrattuali standard.',
      'I dati tecnici sono conservati per il tempo previsto da Cloudflare; le email per il tempo necessario a gestire la richiesta.',
      'Le email inviate a info@viterba.it sono inoltrate tramite Cloudflare a una casella Gmail, gestita da Google.',
    ],
    link: { label: 'Privacy policy di Cloudflare', url: 'https://www.cloudflare.com/privacypolicy/' },
  },
  {
    title: 'Collegamenti esterni',
    paragraphs: [
      'Il sito contiene collegamenti a servizi di terzi, come DistroKid, Genius e Linktree, che trattano i dati secondo le proprie informative.',
    ],
  },
  {
    title: 'I tuoi diritti',
    paragraphs: [
      'Puoi chiedere accesso, rettifica, cancellazione, limitazione, portabilità dei tuoi dati o opporti al trattamento, scrivendo al titolare. Puoi inoltre presentare reclamo al Garante per la protezione dei dati personali.',
    ],
    link: { label: 'Garante privacy', url: 'https://www.garanteprivacy.it' },
  },
  {
    title: 'Crediti della mappa',
    paragraphs: [
      'Confini comunali: elaborazione grafica su dati ISTAT (confini al 1° gennaio 2026), ottenuti tramite il progetto openpolis/geojson-italy.',
    ],
    link: { label: 'Licenza CC BY 4.0', url: 'https://creativecommons.org/licenses/by/4.0/deed.it' },
  },
];
```
Il testo è una base ragionevole, non una consulenza legale.

---

## 7. Promemoria richiesti dall'utente

- **Ricordargli assolutamente le cose della policy.**
  - Quando si farà la vista città con dati OpenStreetMap, aggiungere l'attribuzione **© OpenStreetMap contributors** (policy e mappa).
  - Verificare la frase su cookie e analisi: *Web Analytics* di Cloudflare disattivato e nessun cookie in F12 → Application → Cookies **[non verificato]**.
  - Aggiornare la data e il testo se si aggiungono R2, moduli, backend o analisi.

---

## 8. Prossimo lavoro: vista città di Viterbo

Deciso:
- Sfondo con mura e strade principali da OpenStreetMap; punti dalle coordinate di `song-zones.ts`; stesso overlay ed etichetta della vista provincia.
- Su telefono **zoom e trascinamento** (i punti più vicini distano circa 230 m).

Proposto, senza risposta:
- Indirizzo dedicato **`/map/viterbo`**, così il tasto indietro torna alla provincia.
- Zoom con la rotellina anche su desktop?

Manca: il **GeoJSON** esportato da overpass-turbo.eu (Esegui → Esporta → GeoJSON). Query:
```
[out:json][timeout:60][bbox:42.370,12.055,42.450,12.130];
(
  way["barrier"="city_wall"];
  way["historic"="citywalls"];
  way["highway"~"^(motorway|trunk|primary|secondary|tertiary)$"];
);
out geom;
```

Il lavoro è stato sospeso qui per fare il dump.

---

## 9. Cose da fare (elenco aperto)

1. Vista città della mappa (§8) e collegamento di `citySelected`.
2. Sistemare la grafica della mappa; eventuale lago di Bolsena.
3. Link mancanti dei brani ed eventuali descrizioni.
4. Video: comprimere, scegliere tra R2 e `public/media/`, verificare `media-items.ts`.
5. Pagina con i collegamenti alle piattaforme per "Ascolta".
6. Overlay "Contatti"; URL di "Merch".
7. Navbar: decidere Esc e comportamento del click fuori.
8. `www.viterba.it`, se voluto.
9. Verifiche: flash al ricaricamento, etichetta della mappa, email nella policy, cookie.
10. Git: l'utente fa i commit per conto suo. Ricordato che `fe/ng` aveva un repository annidato (`.git`): senza rimuoverlo il repository principale non salva i file del frontend **[non confermato]**.
11. Ancora aperti dal dump precedente: GIF definitiva (con nuovi primo e ultimo frame e tempi), font, valori provvisori del CSS, `*.spec.ts`.
