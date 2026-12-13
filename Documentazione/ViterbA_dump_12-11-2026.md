# ViterbA sito — Dump di sessione

- **Data dump:** 2026-12-11 (sessione iniziata il 2026-12-05)
- **Tipo:** solo delta di questa conversazione, non l'accumulato. Nessun dump precedente esisteva nel progetto: questo è il primo.
- **Ambiente:** Windows, VS Code, PowerShell. Radice del repository git: cartella `ViterbA sito`.
- **Convenzioni di lavoro:** nomi di classi, file e variabili in inglese, commenti in italiano e asciutti. Componenti e servizi Angular sempre generati da terminale con `ng generate`.

---

## 1. Informazioni di progetto ricevute

### 1.1 Progetto
- Sito di un album musicale chiamato **ViterbA**, con riferimenti all'artista e ad altri progetti correlati.
- Sito di riferimento per struttura, animazione d'ingresso e layout: **fabrifibra.it**. Si riprendono struttura e comportamento; artwork, loghi, testi e brand restano propri di ViterbA (contenuti forniti dall'utente).
- Tagline dell'hero (testo dell'utente): "la prima e unica mappa musicale della Tuscia, segui il progetto:".

### 1.2 Backend (da `pom.xml` ricevuto)
- Maven, Spring Boot 4.2.0, Java 21, packaging `war`, groupId `com.purino`, artifactId `viterba`.
- Dipendenze: `spring-boot-starter-web`, springdoc-openapi (`webmvc-ui` 3.0.3), `data-jpa`, `validation`, MySQL (`mysql-connector-j`), MapStruct 1.6.3, Lombok 1.18.36, JJWT 0.11.5, devtools, `starter-test`.
- `security` e `data-rest` sono commentati nel pom (security "da attivare", data-rest solo se serve).
- In questa sessione il backend non è stato toccato.

### 1.3 Frontend creato
- Progetto Angular creato con `ng new`: **CSS** (no SCSS), **SSR/SSG disattivato**, nessun AI tool configurato.
- Versioni: Angular CLI 21.2.32, Node.js 24.13.0, npm 11.21.3.
- La cartella generata si chiama `ng` ed è dentro `fe`: il progetto sta in **`ViterbA sito\fe\ng`**. Tutti i comandi `ng` vanno lanciati da lì.
- `ng new` ha inizializzato un repository git anche dentro `fe/ng` (repository annidato rispetto a quello in `ViterbA sito`). Se si vuole un solo repository, va eliminata la cartella `.git` dentro `fe/ng`.

---

## 2. Decisioni di prodotto

### 2.1 Layout
- Pagina singola, senza routing per ora.
- Desktop: due colonne affiancate 50/50 a tutta altezza. Sinistra: hero. Destra: carosello di foto e video (al posto della foto statica del riferimento).
- Navbar in **overlay trasparente** sopra le due colonne (le colonne partono dal bordo alto). Voci della navbar ancora da decidere: per ora è vuota.
- Breakpoint mobile: **768px**. Sotto, le colonne si impilano con **hero sopra e carosello sotto**; la pagina scorre in verticale, hero a schermo intero (`100dvh`), carosello che compare scrollando.
- Pagina responsive anche per mobile.

### 2.2 Intro (versione attuale)
Flusso deciso con l'utente:
1. Ingresso nel sito: sfondo **bianco**, solo il **primo frame** della GIF al centro del viewport, con sotto la scritta "Clicca ovunque per entrare in ViterbA".
2. Al click (o Invio / Spazio, aggiunta mia per la tastiera) parte l'animazione GIF; lo sfondo diventa **nero** in sincronia.
3. Finita la GIF, viene sostituita dall'ultimo frame statico, poi il logo **si sposta in modo fluido (circa 1 secondo)** dal centro del viewport alla sua posizione in alto al centro dell'hero, come titolo. Il logo non lascia mai la vista.
4. Solo a spostamento finito compaiono, con dissolvenza, **navbar, carosello e contenuti dell'hero** (tagline e pulsanti). Durante l'intro sono nascosti.
5. Durante l'intro lo scroll è bloccato.

Perché questa struttura:
- Il logo è un unico elemento che vive nell'hero e si sposta con una `transform`; l'intro non ha UI propria, quindi serve una logica condivisa fra `app` e `hero`: è un **servizio** (`IntroSequence`) e non un componente. Il componente `intro` generato all'inizio è stato eliminato.
- Con il click l'animazione parte quando decidiamo noi e non da un timer legato al caricamento; durante l'attesa la GIF viene precaricata.
- Una GIF non si può mettere in pausa: per questo l'attesa è un'immagine statica (primo frame) e la GIF compare solo al click, sulla stessa tela, così non c'è scatto.
- Lo stato finale ha `transform: none`, quindi il layout dell'hero resta responsive senza calcoli dopo l'intro.
- Tutti i tempi stanno in un file di configurazione, perché cambiano a ogni nuova GIF.

### 2.3 Hero
- Logo come titolo, in alto al centro; sotto la tagline; poi i pulsanti a pillola (Ascolta, Merch, più eventuali altri collegamenti).
- I collegamenti stanno in un file di dati (`hero-links.ts`): aggiungerne uno è una riga. Gli URL sono segnaposto `#`.
- Stile pulsanti provvisorio (pillole bianche con testo nero, invertito rispetto al riferimento perché la pagina è nera). **Il font non piace all'utente: da rivedere più avanti.**

### 2.4 Carosello (decisioni)
- Media (foto e video) da un **file di dati locale** nel progetto, non dal backend. Perché: contenuti che cambiano di rado, nessuna dipendenza dal backend, passare al backend dopo significherebbe cambiare solo il servizio/dato e non il componente.
- Cambio slide **sia automatico sia manuale**: frecce ai lati su desktop, solo swipe su mobile, pallini come indicatori.
- Avanzamento automatico ogni **5 secondi**, scorrimento orizzontale, **loop infinito**. Dopo un cambio manuale l'avanzamento automatico continua dalla nuova slide.
- Le slide video usano lo stesso intervallo delle foto. I video partono in muto quando la slide è visibile e si fermano quando esce (i browser non permettono l'audio automatico).
- **Primo click** su una slide: ferma l'avanzamento automatico (il video continua). **Secondo click**: apre un **overlay a schermo intero** con il player (audio e controlli per i video), anche per le foto. **Alla chiusura dell'overlay lo scorrimento automatico riparte.**
- Scelte mie da conoscere: video in `loop`; i pallini fanno un salto netto senza scorrimento; per scorrere bene servono almeno 3 elementi; il carosello parte a intro finita, non durante; su mobile occupa una schermata intera (`--carousel-min-height`, tarabile).

---

## 3. Asset

Cartella `public/` del progetto Angular:

| File | Descrizione |
|---|---|
| `logo-first-frame.png` | Primo frame della GIF, trasparente, 510×339. Schermata d'attesa. |
| `logo-intro.gif` | La GIF dell'animazione (file originale "Evoluzione_animata_del_logo_VITERB_con_fumo_verde.gif" rinominato): 510×339, 9 frame da 180 ms (1620 ms totali), sfondo trasparente, loop infinito, 235 KB. VT con foglia → fumo verde → lettere bianche → "VITERB" con foglia. |
| `logo-final.png` | Ultimo frame della GIF, trasparente, 510×339. Immagine statica finale. |
| `media/` | Foto e video del carosello (da riempire; nomi referenziati in `media-items.ts`). |

I tre file del logo **devono avere la stessa tela** (stesse dimensioni e logo nella stessa posizione), altrimenti allo scambio il logo salta. Quando la GIF verrà sostituita con quella upscalata/modificata (l'utente la farà aggiustare con Google Flow), vanno rigenerati primo e ultimo frame dalla nuova GIF.

### 3.1 Storia degli asset (scartati, per non riproporli)
- Prima GIF "Rivelazione animata" (378×337, 12 frame da 220 ms, sfondo opaco con passaggio bianco→nero dentro l'animazione): sostituita.
- GIF 4K trasparente (3840×3423, 12 frame, 31 MB): inutilizzabile sul web (decodifica in memoria nell'ordine delle centinaia di MB). Ridimensionarla in GIF distrugge il fumo, perché la trasparenza GIF è a 1 bit e il fumo era fatto di pixel retinati. Ho preparato una WebP animata 900×802 (3,6 MB) con trasparenza a 8 bit, **non adottata** (si è passati alla GIF nuova, leggera e trasparente).
- Se serve una versione più fedele: formato consigliato **WebP animata con trasparenza**, larghezza 1000–1200 px, 24 fps (15 se pesante), sotto i 3 secondi, qualità lossy 80–90 con alpha al massimo, peso sotto 3–4 MB, stesso canvas su tutti i frame. Il video con trasparenza richiederebbe due file (WebM e HEVC) e un lettore video: complicazione non necessaria per ora.
- Con 510 px di larghezza il logo si sfoca se mostrato molto più grande.
- La trasparenza a 1 bit della GIF può dare bordi scalettati.

### 3.2 Lavoro su Google Flow (nuova animazione, in corso)
Idea dell'utente: animazione che parte dal frame 1 (`IMG_4396.PNG`, "VT" con foglia, sfondo bianco) e termina sul frame 2 (`IMG_4397_1.PNG`, "VITERB" con foglia).
- Entrambi i PNG sono 1000×1000 con sfondo bianco opaco (vanno rifatti trasparenti per l'uso nel sito). Nel frame 2 il logo occupa circa 888×248 dentro la tela (molto vuoto attorno: va ritagliato o compensato in CSS).
- Generato `frame-2-black.png`: frame 2 su sfondo nero, stessa tela e stessa posizione, spazi interni delle lettere (tra E ed R, tra R e B, buchi di R e B) trasformati in nero, riempimenti bianchi di I, E, R, B e verde di V, T e foglia intatti. Serve perché la pagina finisce nera.
- Se Flow richiede il formato 16:9, vanno preparati entrambi i frame su quella tela.
- Se l'animazione di Flow esce opaca (video), lo sfondo della pagina deve combaciare con quello del video e cambia la gestione del passaggio bianco→nero.
- Prompt finale (con la I bianca tra V e T senza separarle e il riscalamento del logo):

```text
Animate a logo reveal between the provided start frame and end frame.

Start frame: a large green graffiti-style monogram "VT" next to a cannabis leaf, thick black outline, on a pure white background. The V and the T are joined together, touching each other.
End frame: the full wordmark "VITERB" followed by the cannabis leaf, which acts as the final letter "A", on a pure black background. The V and the T are bright green, the letters I, E, R, B are white with black outlines. The white I sits between the V and the T, layered in front of the point where they touch.

Camera: completely static. No zoom, no pan, no rotation, no camera shake.

Logo motion: the logo smoothly rescales and re-spaces from the large monogram of the start frame to the wide wordmark of the end frame, and the leaf glides to the right end of the word. The V and the T stay joined and never move apart from each other at any moment: no gap ever opens between them. The white I does not push them apart: it appears in place, emerging from the smoke at the junction between the V and the T, in front of them, overlapping their touching edges. Then the E, R and B appear one after another from left to right, emerging from the smoke.

Background and smoke: wisps of green and black smoke begin to rise around the logo on the white background and quickly spread until they fill the frame. As the smoke thickens, the white background darkens into black, filled with neon green electric smoke and glowing tendrils. The animation ends with a soft green glow and a subtle light flare behind the logo, then holds still exactly on the end frame.

Keep the shapes, colors and outlines of the logo unchanged. Do not add any extra text, objects, characters or logos.
```

---

## 4. Comandi eseguiti (da `ViterbA sito\fe\ng`)

```powershell
ng generate component navbar
ng generate component intro          # poi eliminato
ng generate component hero
ng generate component media-carousel
Remove-Item -Recurse src/app/intro
ng generate service core/intro-sequence
ng generate component media-carousel/media-lightbox
```

Verifica versione CLI: `ng version` (dentro `fe/ng` mostra anche i pacchetti Angular del progetto; da `fe` mostra solo la CLI).

---

## 5. Struttura dei file (stato attuale)

```text
fe/ng/
├─ public/
│  ├─ logo-first-frame.png
│  ├─ logo-intro.gif
│  ├─ logo-final.png
│  └─ media/                       (foto e video del carosello)
└─ src/
   ├─ styles.css
   └─ app/
      ├─ app.ts / app.html / app.css
      ├─ core/
      │  ├─ intro.config.ts
      │  └─ intro-sequence.ts
      ├─ navbar/        (navbar.html, navbar.css)
      ├─ hero/          (hero.ts, hero.html, hero.css, hero-links.ts)
      └─ media-carousel/
         ├─ media-carousel.ts / .html / .css
         ├─ media-carousel.config.ts
         ├─ media-items.ts
         └─ media-lightbox/ (media-lightbox.ts / .html / .css)
```

`app.config.ts` e `app.routes.ts` non toccati (il router resta configurato ma inutilizzato). I file `*.spec.ts` generati non sono stati toccati né adeguati.

---

## 6. Codice (stato attuale)

### `src/styles.css`
```css
:root {
  --color-bg-light: #fff;
  --color-bg-dark: #000;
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

/* Blocca lo scroll finché l'intro o l'overlay del carosello sono attivi */
html:has(.app--intro-active),
html:has(.lightbox) {
  overflow: hidden;
}
```

### `src/app/core/intro.config.ts`
```ts
/** Temporizzazioni della sequenza d'intro, in ms dal caricamento della GIF */
export const INTRO_CONFIG = {
  /** Durata complessiva della GIF */
  gifDurationMs: 1620,
  /** Istante in cui lo sfondo inizia a passare da bianco a nero */
  backgroundTransitionStartMs: 180,
  /** Durata del passaggio dello sfondo */
  backgroundTransitionDurationMs: 360,
  /** Istante in cui la GIF viene sostituita dall'immagine statica (inizio ultimo frame) */
  staticSwapMs: 1440,
  /** Durata dello spostamento del logo verso la posizione nell'hero */
  logoMoveDurationMs: 1000,
  /** Durata della comparsa di navbar, carosello e contenuti dell'hero a logo arrivato */
  contentRevealDurationMs: 500,
} as const;

/** File dell'intro in public/; vanno tutti sulla stessa tela */
export const INTRO_ASSETS = {
  firstFrame: 'logo-first-frame.png',
  animation: 'logo-intro.gif',
  finalFrame: 'logo-final.png',
} as const;
```

Perché questi tempi: la GIF nuova dura 9 × 180 ms = 1620 ms. Essendo trasparente, il passaggio dello sfondo non è più dentro la GIF e lo guida la pagina. Le lettere bianche compaiono dal quarto frame (540 ms) e su sfondo bianco non si vedrebbero, quindi lo sfondo parte a 180 ms e arriva al nero pieno a 540 ms (**valori proposti e usati, da ritoccare quando si vede girare**). Lo scambio GIF→immagine statica avviene all'inizio dell'ultimo frame (1620 − 180 = 1440 ms), che coincide con l'immagine statica: così un ritardo del timer non fa ripartire il loop infinito della GIF.

### `src/app/core/intro-sequence.ts`
```ts
import { Injectable, computed, signal } from '@angular/core';
import { INTRO_CONFIG } from './intro.config';

export type IntroPhase = 'idle' | 'waiting' | 'playing' | 'moving' | 'done';

/** Gestisce la sequenza d'intro condivisa fra app e hero */
@Injectable({ providedIn: 'root' })
export class IntroSequence {
  private readonly phaseState = signal<IntroPhase>('idle');
  private readonly darkState = signal(false);
  private readonly gifLoadedState = signal(false);
  private readonly staticState = signal(false);

  readonly phase = this.phaseState.asReadonly();
  /** Sfondo pagina nero */
  readonly isDark = this.darkState.asReadonly();
  /** GIF caricata e in riproduzione: il primo frame statico non serve più */
  readonly isGifLoaded = this.gifLoadedState.asReadonly();
  /** GIF sostituita dall'immagine finale statica */
  readonly isStatic = this.staticState.asReadonly();
  /** Intro in corso (scroll bloccato, contenuti nascosti) */
  readonly isActive = computed(() => this.phaseState() !== 'done');
  /** La GIF va caricata e mostrata */
  readonly isGifRequested = computed(
    () => this.phaseState() === 'playing' || this.phaseState() === 'moving',
  );
  /** Logo ancora al centro del viewport */
  readonly isLogoCentered = computed(() => {
    const phase = this.phaseState();
    return phase === 'idle' || phase === 'waiting' || phase === 'playing';
  });

  /** Primo frame caricato e logo posizionato: la pagina attende l'utente */
  ready(): void {
    if (this.phaseState() === 'idle') {
      this.phaseState.set('waiting');
    }
  }

  /** Azione dell'utente: richiede la GIF */
  begin(): void {
    if (this.phaseState() === 'waiting') {
      this.phaseState.set('playing');
    }
  }

  /** GIF caricata: parte la sequenza temporizzata */
  startTimeline(): void {
    if (this.phaseState() !== 'playing' || this.gifLoadedState()) {
      return;
    }
    this.gifLoadedState.set(true);
    this.schedule(INTRO_CONFIG.backgroundTransitionStartMs, () => this.darkState.set(true));
    this.schedule(INTRO_CONFIG.staticSwapMs, () => this.staticState.set(true));
    this.schedule(INTRO_CONFIG.gifDurationMs, () => this.phaseState.set('moving'));
    this.schedule(INTRO_CONFIG.gifDurationMs + INTRO_CONFIG.logoMoveDurationMs, () =>
      this.phaseState.set('done'),
    );
  }

  /** Salta l'intro (es. file non caricato) portando la pagina allo stato finale */
  skip(): void {
    this.darkState.set(true);
    this.gifLoadedState.set(true);
    this.staticState.set(true);
    this.phaseState.set('done');
  }

  private schedule(delayMs: number, action: () => void): void {
    setTimeout(action, delayMs);
  }
}
```

Fasi: `idle` (primo frame in caricamento) → `waiting` (attesa del click) → `playing` (GIF richiesta; timer dalla fine del caricamento della GIF) → `moving` (spostamento del logo) → `done`.

### `src/app/app.ts`
```ts
import { Component, inject } from '@angular/core';
import { IntroSequence } from './core/intro-sequence';
import { INTRO_CONFIG } from './core/intro.config';
import { Navbar } from './navbar/navbar';
import { Hero } from './hero/hero';
import { MediaCarousel } from './media-carousel/media-carousel';

@Component({
  selector: 'app-root',
  imports: [Navbar, Hero, MediaCarousel],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly intro = inject(IntroSequence);
  protected readonly backgroundTransitionMs = INTRO_CONFIG.backgroundTransitionDurationMs;
  protected readonly contentRevealDuration = `${INTRO_CONFIG.contentRevealDurationMs}ms`;
}
```

### `src/app/app.html`
```html
<div
  class="app"
  [class.app--dark]="intro.isDark()"
  [class.app--intro-active]="intro.isActive()"
  [style.transition-duration.ms]="backgroundTransitionMs"
  [style.--content-reveal-duration]="contentRevealDuration"
>
  <app-navbar class="app__navbar" />

  <main class="layout">
    <app-hero class="layout__hero" />
    <app-media-carousel class="layout__media" />
  </main>
</div>
```

### `src/app/app.css`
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

/* Desktop: due colonne affiancate a tutta altezza */
.layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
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

/* Navbar e carosello: nascosti durante l'intro, compaiono a logo arrivato */
.app__navbar,
.layout__media {
  transition-property: opacity, visibility;
  transition-duration: var(--content-reveal-duration);
}

.app--intro-active .app__navbar,
.app--intro-active .layout__media {
  opacity: 0;
  visibility: hidden;
}
```

### `src/app/navbar/navbar.html`
```html
<nav class="navbar"></nav>
```

### `src/app/navbar/navbar.css`
```css
/* Overlay trasparente fissato sopra le due colonne */
:host {
  position: fixed;
  inset: 0 0 auto 0;
  z-index: 100;
  display: block;
}
```

### `src/app/hero/hero-links.ts`
```ts
/** Collegamento mostrato come pulsante nell'hero */
export interface HeroLink {
  label: string;
  url: string;
}

/** Collegamenti dell'hero, nell'ordine di visualizzazione */
export const HERO_LINKS: readonly HeroLink[] = [
  { label: 'Ascolta', url: '#' },
  { label: 'Merch', url: '#' },
];
```

### `src/app/hero/hero.ts`
```ts
import { Component, ElementRef, inject, viewChild } from '@angular/core';
import { IntroSequence } from '../core/intro-sequence';
import { INTRO_ASSETS, INTRO_CONFIG } from '../core/intro.config';
import { HERO_LINKS } from './hero-links';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.html',
  styleUrl: './hero.css',
  host: {
    '(document:click)': 'onUserAction()',
    '(document:keydown.enter)': 'onUserAction()',
    '(document:keydown.space)': 'onUserAction()',
  },
})
export class Hero {
  protected readonly intro = inject(IntroSequence);
  protected readonly config = INTRO_CONFIG;
  protected readonly assets = INTRO_ASSETS;
  protected readonly links = HERO_LINKS;

  private readonly logo = viewChild.required<ElementRef<HTMLElement>>('logo');

  /** Qualsiasi click o tasto di conferma avvia l'intro, ma solo durante l'attesa */
  onUserAction(): void {
    this.intro.begin();
  }

  /** Primo frame caricato: centra il logo, precarica la GIF e passa all'attesa */
  protected onFirstFrameLoad(): void {
    this.setCenterShift();
    this.preloadAnimation();
    this.intro.ready();
  }

  protected onAnimationLoad(): void {
    this.intro.startTimeline();
  }

  private preloadAnimation(): void {
    new Image().src = INTRO_ASSETS.animation;
  }

  private setCenterShift(): void {
    const element = this.logo().nativeElement;
    const rect = element.getBoundingClientRect();
    const viewport = document.documentElement;
    const shiftX = viewport.clientWidth / 2 - (rect.left + rect.width / 2);
    const shiftY = viewport.clientHeight / 2 - (rect.top + rect.height / 2);

    element.style.setProperty('--logo-shift-x', `${shiftX}px`);
    element.style.setProperty('--logo-shift-y', `${shiftY}px`);
  }
}
```

Note: i metodi referenziati da `host` (`onUserAction`) sono pubblici per sicurezza con i listener dichiarati nel metadata.

### `src/app/hero/hero.html`
```html
<div
  #logo
  class="hero__logo"
  [class.hero__logo--pending]="intro.phase() === 'idle'"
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
    [class.hero__prompt--hidden]="intro.phase() !== 'waiting'"
    [style.transition-duration.ms]="config.contentRevealDurationMs"
  >
    Clicca ovunque per entrare in ViterbA
  </p>
</div>

<div
  class="hero__content"
  [class.hero__content--hidden]="intro.isActive()"
  [style.transition-duration.ms]="config.contentRevealDurationMs"
>
  <p class="hero__tagline">la prima e unica mappa musicale della Tuscia, segui il progetto:</p>

  <ul class="hero__links">
    @for (link of links; track link.label) {
      <li>
        <a class="hero__link" [href]="link.url" target="_blank" rel="noopener noreferrer">
          {{ link.label }}
        </a>
      </li>
    }
  </ul>
</div>
```

### `src/app/hero/hero.css`
```css
:host {
  /* Valori provvisori, da tarare con navbar e contenuti */
  --hero-padding-top: 4rem;
  --hero-content-gap: 2rem;
  --hero-text-color: #fff;
  --hero-prompt-color: #000;
  --hero-button-bg: #fff;
  --hero-button-color: #000;
  --logo-width: 378px;

  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: var(--hero-padding-top) 1.5rem 0;
}

.hero__logo {
  position: relative;
  width: var(--logo-width);
  max-width: 100%;
  transition-property: transform;
  transition-timing-function: ease-in-out;
}

/* In attesa della misura: logo invisibile */
.hero__logo--pending {
  opacity: 0;
}

/* Logo centrato nel viewport; senza transizione per non animare il posizionamento iniziale */
.hero__logo--centered {
  transform: translate(var(--logo-shift-x, 0px), var(--logo-shift-y, 0px));
  transition: none;
}

.hero__logo-image {
  display: block;
  width: 100%;
  height: auto;
}

/* GIF e immagine finale sovrapposte al primo frame, stesso riquadro */
.hero__logo-image--overlay {
  position: absolute;
  inset: 0;
  height: 100%;
}

.hero__logo-image--hidden {
  visibility: hidden;
}

/* Invito sotto il logo, visibile solo durante l'attesa */
.hero__prompt {
  position: absolute;
  top: 100%;
  left: 50%;
  width: max-content;
  max-width: 90vw;
  margin: 1rem 0 0;
  color: var(--hero-prompt-color);
  text-align: center;
  transform: translateX(-50%);
  transition-property: opacity;
}

.hero__prompt--hidden {
  opacity: 0;
}

/* Contenuti sotto il logo: nascosti durante l'intro, compaiono a logo arrivato */
.hero__content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.5rem;
  margin-top: var(--hero-content-gap);
  text-align: center;
  transition-property: opacity, visibility;
}

.hero__content--hidden {
  opacity: 0;
  visibility: hidden;
}

.hero__tagline {
  max-width: 28ch;
  margin: 0;
  color: var(--hero-text-color);
}

.hero__links {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.75rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.hero__link {
  display: inline-block;
  padding: 0.75rem 1.5rem;
  border-radius: 999px;
  background-color: var(--hero-button-bg);
  color: var(--hero-button-color);
  font-size: 0.875rem;
  font-weight: 600;
  letter-spacing: 0.05em;
  text-decoration: none;
  text-transform: uppercase;
}

.hero__link:hover,
.hero__link:focus-visible {
  opacity: 0.85;
}
```

Meccanismo dello spostamento del logo: all'evento `load` del primo frame si misura la posizione a riposo del logo nell'hero e si calcola lo scarto per portarlo al centro del viewport (`--logo-shift-x/y`). Finché la fase è `idle`, `waiting` o `playing` la classe `hero__logo--centered` applica la `transform` (senza transizione, per non animare il posizionamento iniziale). Alla fase `moving` la classe sparisce e la `transform` torna a `none` con una transizione di `logoMoveDurationMs`. L'hero ha `z-index: 1` perché, su desktop, il logo centrato passa sopra la colonna del carosello.

### `src/app/media-carousel/media-carousel.config.ts`
```ts
/** Parametri del carosello */
export const CAROUSEL_CONFIG = {
  /** Intervallo dell'avanzamento automatico */
  autoplayIntervalMs: 5000,
  /** Durata dello scorrimento fra due slide */
  transitionDurationMs: 500,
  /** Distanza minima dello swipe per cambiare slide */
  swipeThresholdPx: 50,
} as const;
```

### `src/app/media-carousel/media-items.ts`
```ts
export type MediaType = 'image' | 'video';

/** Elemento del carosello; i file stanno in public/media */
export interface MediaItem {
  type: MediaType;
  src: string;
  alt: string;
}

/** Media del carosello, nell'ordine di visualizzazione */
export const MEDIA_ITEMS: readonly MediaItem[] = [
  // { type: 'image', src: 'media/foto-01.jpg', alt: 'Descrizione della foto' },
  // { type: 'video', src: 'media/video-01.mp4', alt: 'Descrizione del video' },
];
```

### `src/app/media-carousel/media-carousel.ts`
```ts
import { Component, ElementRef, effect, inject, signal, viewChildren } from '@angular/core';
import { IntroSequence } from '../core/intro-sequence';
import { CAROUSEL_CONFIG } from './media-carousel.config';
import { MEDIA_ITEMS, MediaItem } from './media-items';
import { MediaLightbox } from './media-lightbox/media-lightbox';

@Component({
  selector: 'app-media-carousel',
  imports: [MediaLightbox],
  templateUrl: './media-carousel.html',
  styleUrl: './media-carousel.css',
})
export class MediaCarousel {
  private readonly intro = inject(IntroSequence);

  protected readonly items = MEDIA_ITEMS;
  protected readonly transitionMs = CAROUSEL_CONFIG.transitionDurationMs;

  protected readonly currentIndex = signal(0);
  protected readonly previousIndex = signal(0);
  protected readonly lightboxItem = signal<MediaItem | null>(null);

  /** Avanzamento automatico fermato dal primo click sulla slide */
  private readonly isPaused = signal(false);
  private readonly videos = viewChildren<ElementRef<HTMLVideoElement>>('video');
  private swipeStartX: number | null = null;

  constructor() {
    effect(() => this.syncVideos());

    // Avanzamento automatico: il timer riparte a ogni cambio di slide
    effect((onCleanup) => {
      this.currentIndex();
      const canAutoplay =
        this.items.length > 1 &&
        !this.isPaused() &&
        !this.lightboxItem() &&
        !this.intro.isActive();
      if (!canAutoplay) {
        return;
      }
      const timer = setTimeout(() => this.move(1), CAROUSEL_CONFIG.autoplayIntervalMs);
      onCleanup(() => clearTimeout(timer));
    });
  }

  protected showNext(): void {
    this.isPaused.set(false);
    this.move(1);
  }

  protected showPrevious(): void {
    this.isPaused.set(false);
    this.move(-1);
  }

  protected goTo(index: number): void {
    this.isPaused.set(false);
    this.setIndex(index);
  }

  /** Primo click: ferma lo scorrimento; secondo click: apre l'overlay */
  protected onSlideClick(index: number): void {
    if (index !== this.currentIndex()) {
      return;
    }
    if (!this.isPaused()) {
      this.isPaused.set(true);
      return;
    }
    this.lightboxItem.set(this.items[index]);
  }

  protected closeLightbox(): void {
    this.lightboxItem.set(null);
    this.isPaused.set(false);
  }

  protected onPointerDown(event: PointerEvent): void {
    if (event.pointerType === 'touch') {
      this.swipeStartX = event.clientX;
    }
  }

  protected onPointerUp(event: PointerEvent): void {
    if (this.swipeStartX === null) {
      return;
    }
    const deltaX = event.clientX - this.swipeStartX;
    this.swipeStartX = null;
    if (Math.abs(deltaX) < CAROUSEL_CONFIG.swipeThresholdPx) {
      return;
    }
    if (deltaX < 0) {
      this.showNext();
    } else {
      this.showPrevious();
    }
  }

  protected onPointerCancel(): void {
    this.swipeStartX = null;
  }

  protected slideTransform(index: number): string {
    return `translateX(${this.offsetFor(index, this.currentIndex()) * 100}%)`;
  }

  /** Solo le slide che restano vicine alla vista scorrono; le altre si riposizionano senza transizione */
  protected isAnimated(index: number): boolean {
    return (
      Math.abs(this.offsetFor(index, this.currentIndex())) <= 1 &&
      Math.abs(this.offsetFor(index, this.previousIndex())) <= 1
    );
  }

  protected isHidden(index: number): boolean {
    return Math.abs(this.offsetFor(index, this.currentIndex())) > 1;
  }

  private move(step: number): void {
    const total = this.items.length;
    this.setIndex((this.currentIndex() + step + total) % total);
  }

  private setIndex(index: number): void {
    this.previousIndex.set(this.currentIndex());
    this.currentIndex.set(index);
  }

  /** Posizione circolare della slide rispetto a quella corrente (0 = corrente, 1 = successiva) */
  private offsetFor(index: number, current: number): number {
    const total = this.items.length;
    const half = Math.floor(total / 2);
    return ((((index - current + half) % total) + total) % total) - half;
  }

  /** Riproduce solo il video della slide corrente, in muto; gli altri si fermano */
  private syncVideos(): void {
    const activeIndex = this.currentIndex();
    const canPlay = !this.intro.isActive() && !this.lightboxItem();

    for (const videoRef of this.videos()) {
      const video = videoRef.nativeElement;
      const isActive = Number(video.dataset['index']) === activeIndex;

      if (isActive && canPlay) {
        video.muted = true;
        video.play().catch(() => undefined);
      } else {
        video.pause();
        if (!isActive) {
          video.currentTime = 0;
        }
      }
    }
  }
}
```

Logica dello scorrimento: ogni slide ha una posizione circolare rispetto a quella corrente (`offsetFor`) e una `translateX` di conseguenza. Solo le slide che restano entro una posizione dalla vista scorrono con transizione; le altre si riposizionano senza transizione (fuori vista) per evitare che attraversino la vista. Con due soli elementi la direzione di entrata risulta invertita: servono almeno 3 elementi.

### `src/app/media-carousel/media-carousel.html`
```html
@if (items.length > 0) {
  <section class="carousel" aria-roledescription="carousel" aria-label="Galleria ViterbA">
    <div
      class="carousel__viewport"
      (pointerdown)="onPointerDown($event)"
      (pointerup)="onPointerUp($event)"
      (pointercancel)="onPointerCancel()"
    >
      @for (item of items; track $index; let i = $index) {
        <div
          class="carousel__slide"
          [class.carousel__slide--animated]="isAnimated(i)"
          [class.carousel__slide--hidden]="isHidden(i)"
          [style.transform]="slideTransform(i)"
          [style.transition-duration.ms]="transitionMs"
          [attr.aria-hidden]="i !== currentIndex()"
          (click)="onSlideClick(i)"
        >
          @switch (item.type) {
            @case ('image') {
              <img class="carousel__media" [src]="item.src" [alt]="item.alt" draggable="false" />
            }
            @case ('video') {
              <video
                #video
                class="carousel__media"
                [src]="item.src"
                [attr.data-index]="i"
                [attr.aria-label]="item.alt"
                muted
                loop
                playsinline
                preload="metadata"
              ></video>
            }
          }
        </div>
      }
    </div>

    @if (items.length > 1) {
      <button
        type="button"
        class="carousel__arrow carousel__arrow--previous"
        aria-label="Slide precedente"
        (click)="showPrevious()"
      >
        <span aria-hidden="true">‹</span>
      </button>
      <button
        type="button"
        class="carousel__arrow carousel__arrow--next"
        aria-label="Slide successiva"
        (click)="showNext()"
      >
        <span aria-hidden="true">›</span>
      </button>

      <div class="carousel__dots">
        @for (item of items; track $index; let i = $index) {
          <button
            type="button"
            class="carousel__dot"
            [class.carousel__dot--active]="i === currentIndex()"
            [attr.aria-label]="'Vai alla slide ' + (i + 1)"
            [attr.aria-current]="i === currentIndex()"
            (click)="goTo(i)"
          ></button>
        }
      </div>
    }
  </section>
}

@if (lightboxItem(); as item) {
  <app-media-lightbox [item]="item" (closed)="closeLightbox()" />
}
```

### `src/app/media-carousel/media-carousel.css`
```css
:host {
  /* Valori provvisori, da tarare */
  --carousel-min-height: 100dvh;
  --carousel-control-color: #fff;
  --carousel-control-bg: rgb(0 0 0 / 0.4);

  display: block;
}

.carousel {
  position: relative;
  height: 100%;
  min-height: var(--carousel-min-height);
  overflow: hidden;
}

/* pan-y: lo scroll verticale resta al browser, lo swipe orizzontale lo gestiamo noi */
.carousel__viewport {
  position: absolute;
  inset: 0;
  touch-action: pan-y;
}

.carousel__slide {
  position: absolute;
  inset: 0;
  cursor: pointer;
  transition-timing-function: ease-in-out;
}

.carousel__slide--animated {
  transition-property: transform;
}

.carousel__slide--hidden {
  visibility: hidden;
}

.carousel__media {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  user-select: none;
}

/* Frecce: solo desktop, su mobile si usa lo swipe */
.carousel__arrow {
  position: absolute;
  top: 50%;
  z-index: 1;
  display: none;
  width: 3rem;
  height: 3rem;
  padding: 0;
  place-items: center;
  border: 0;
  border-radius: 50%;
  background-color: var(--carousel-control-bg);
  color: var(--carousel-control-color);
  font-size: 1.75rem;
  line-height: 1;
  cursor: pointer;
  transform: translateY(-50%);
}

.carousel__arrow--previous {
  left: 1rem;
}

.carousel__arrow--next {
  right: 1rem;
}

@media (min-width: 769px) {
  .carousel__arrow {
    display: grid;
  }
}

.carousel__dots {
  position: absolute;
  bottom: 1.5rem;
  left: 50%;
  z-index: 1;
  display: flex;
  gap: 0.5rem;
  transform: translateX(-50%);
}

.carousel__dot {
  width: 0.625rem;
  height: 0.625rem;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background-color: rgb(255 255 255 / 0.4);
  cursor: pointer;
}

.carousel__dot--active {
  background-color: var(--carousel-control-color);
}
```

### `src/app/media-carousel/media-lightbox/media-lightbox.ts`
```ts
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
```

### `src/app/media-carousel/media-lightbox/media-lightbox.html`
```html
<div class="lightbox" role="dialog" aria-modal="true" [attr.aria-label]="item().alt" (click)="close()">
  <button
    type="button"
    class="lightbox__close"
    aria-label="Chiudi"
    (click)="close(); $event.stopPropagation()"
  >
    <span aria-hidden="true">×</span>
  </button>

  @switch (item().type) {
    @case ('image') {
      <img
        class="lightbox__media"
        [src]="item().src"
        [alt]="item().alt"
        (click)="$event.stopPropagation()"
      />
    }
    @case ('video') {
      <video
        class="lightbox__media"
        [src]="item().src"
        controls
        autoplay
        playsinline
        (click)="$event.stopPropagation()"
      ></video>
    }
  }
</div>
```

### `src/app/media-carousel/media-lightbox/media-lightbox.css`
```css
.lightbox {
  position: fixed;
  inset: 0;
  z-index: 200;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
  background-color: rgb(0 0 0 / 0.92);
}

.lightbox__media {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
}

.lightbox__close {
  position: absolute;
  top: 1rem;
  right: 1rem;
  width: 2.75rem;
  height: 2.75rem;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background-color: rgb(255 255 255 / 0.15);
  color: #fff;
  font-size: 1.75rem;
  line-height: 1;
  cursor: pointer;
}
```

Chiusura overlay: pulsante, click sullo sfondo o tasto Esc. Z-index dell'overlay 200, sopra la navbar (100) e l'hero (1).

---

## 7. Git (sistemato nella sessione)

- Radice del repository principale: `ViterbA sito` (verificata con `git rev-parse --show-toplevel`). Il `.gitignore` giusto è quello direttamente lì, allo stesso livello di `be` e `Documentazione`; quelli dentro `.github\modernize\...` e `java-upgrade` appartengono a strumenti e non vanno toccati.
- Regole inserite nel `.gitignore` di radice (con jolly perché il nome reale della cartella non combaciava con quello digitato, probabile differenza invisibile):
```text
Documentazione/viterba*/
Documentazione/video/
```
- Le cartelle erano già tracciate: tolte dal tracciamento senza cancellarle dal disco con `git rm -r --cached "Documentazione/viterba*"`. Con `git rm --cached` i file restano sul computer; `Documentazione/video` non era tracciata. Se un percorso non corrisponde, git annulla l'intero comando: meglio rimuovere una cartella alla volta.
- Controlli utili: `git status`, `git check-ignore -v <percorso>`, `git ls-files Documentazione`.
- Problema segnalato come risolto dall'utente.

---

## 8. Sito di riferimento (osservato, fabrifibra.it)

Analizzato da contenuto testuale e poi da un video di registrazione schermo dell'utente.
- Sequenza: intro su sfondo bianco con la firma/logo al centro, poi entra il testo con scorrimento, poi la foto scorre da destra.
- Layout finale (schermata unica, senza scroll): due colonne 50/50 a tutta altezza. Sinistra bianca con blocco centrato (nome artista, logo scritto a mano, "Il nuovo album fuori ora"), due pulsanti neri a pillola con testo bianco maiuscolo ("Ascolta", "Merch"), footer con loghi dell'etichetta a sinistra e copyright / Privacy Policy / Crediti sito a destra. Destra: foto a tutta colonna.
- Il rendering visivo (colori, font, animazioni) non è leggibile dal solo markup: serve uno screenshot o un video.

---

## 9. Problemi emersi e risolti / aperti

- **Risolto:** la GIF si ripeteva due volte. Causa: nel file di configurazione c'erano ancora i tempi della GIF vecchia, con la nuova durata la GIF finiva, ripartiva (loop infinito) e veniva sostituita dopo. Con i valori della sezione 6 non succede più (verificato dall'utente).
- **Aperto:** il carosello compariva ancora prima che finisse l'animazione. Causa non chiarita. Nel flusso attuale la sua comparsa dipende solo dalla fase `done`; da verificare di nuovo e, se si ripete, capire in che momento esatto compare (all'inizio, durante la GIF, durante lo spostamento).
- **Da rifare quando arriva la nuova animazione:** rigenerare `logo-first-frame.png` e `logo-final.png` dalla nuova GIF (stessa tela), ritarare `INTRO_CONFIG` (durata, scambio statico, tempi dello sfondo, che dipendono dai frame), verificare che il logo non risulti sfocato a larghezza `--logo-width`.

---

## 10. Cose da fare (elenco aperto)

1. Verificare di nuovo il problema del carosello che compare presto.
2. Sostituire la GIF con la versione definitiva (Google Flow, upscalata) e rigenerare primo e ultimo frame.
3. Rivedere il font (hero e resto del sito).
4. Decidere le voci della navbar.
5. Sostituire gli URL segnaposto `#` dei pulsanti dell'hero e decidere i collegamenti aggiuntivi.
6. Inserire i media in `public/media/` e in `media-items.ts`.
7. Tarare i valori provvisori: `--hero-padding-top`, `--hero-content-gap`, `--logo-width`, `--carousel-min-height`, stile dei pulsanti, durata di `contentRevealDurationMs`.
8. Adeguare o eliminare i `*.spec.ts` generati.
9. Decidere la gestione definitiva dello sfondo se la nuova animazione uscirà opaca (video).
