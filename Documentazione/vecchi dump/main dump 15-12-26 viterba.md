# ViterbA sito — Main dump (accumulato)

- **Data main dump:** 2026-12-15
- **Tipo:** merge di `ViterbA_dump_11-12-2026.md` (sessione dal 2026-12-05 al 2026-12-11) e `ViterbA_dump_15-12-2026.md` (sessione dal 2026-12-12 al 2026-12-15). Archivio esteso, non riassunto.
- **Regola di merge:** dove i due dump si contraddicono vince il più recente; le correzioni sono elencate in §2. Il codice è lo stato finale di ogni file, con le modifiche del secondo dump già applicate.
- **Attendibilità del codice:** ricostruito da quanto scritto in chat e applicato dall'utente; i file reali non sono stati letti (tranne `intro-sequence.ts`, `app.html`, `app.css`, incollati all'inizio della sessione 12–15/12). Dove un punto non è stato confermato è indicato con **[non confermato]**.
- **Ambiente:** Windows, VS Code, PowerShell. Radice del repository git: cartella `ViterbA sito`.
- **Convenzioni di lavoro:** nomi di classi, file e variabili in inglese, commenti in italiano e asciutti. Componenti e servizi Angular sempre generati da terminale con `ng generate`.

---

## 1. Stato attuale (al 2026-12-15)


- Sito **online** su `https://viterba.it` (Cloudflare Workers, solo frontend statico).
- Routing attivo: `/` (home), `/map`, `/policy`.
- Mappa: vista **provincia** funzionante con overlay dei brani; vista **città di Viterbo non ancora fatta** (prossimo lavoro).
- Navbar a comparsa completa, pagina policy online, email `info@viterba.it` inoltrata.
- Video su R2: rimandato.

---

## 2. Correzioni rispetto al dump dell'11-12

- **Routing:** il dump precedente indicava pagina singola «senza routing per ora» e router «configurato ma inutilizzato». Ora il routing è attivo (`/`, `/map`, `/policy`) e la pagina principale vive nel componente `Home`.
- **Carosello, numero minimo di elementi:** il dump precedente diceva che 3 elementi bastano. Era sbagliato: con 3 una slide attraversava la vista; corretto con `transition-property: none` e il nuovo `isAnimated()`. Con 2 elementi la direzione di entrata resta invertita (non modificato).
- **Carosello visibile troppo presto:** il problema aperto nel dump precedente è risolto (causa: regole di `app.css` finite dentro la media query mobile).
- **Navbar:** nel dump precedente era un contenitore vuoto in overlay trasparente; ora è una barra a comparsa aperta dal logo VT (§4.5).
- **Layout:** la griglia a due colonne e il carosello nascosto non stanno più in `app.html`/`app.css` ma in `home/`. `app.css` tiene solo sfondo e navbar.
- **Classi dell'hero:** `.hero__logo--pending`, `.hero__prompt--hidden`, `.hero__content--hidden` sostituite da `--ready` / `--visible` (elementi nascosti di default).
- **Collegamenti:** il tipo `HeroLink` (solo `label` e `url`) è sostituito dal tipo condiviso `SiteLink` (interno o esterno), usato anche dalla navbar.
- **Nome del dump:** il dump 15-12 citava come precedente `ViterbA_dump_12-11-2026.md`: il nome corretto è `ViterbA_dump_11-12-2026.md`.

---

## 3. Informazioni di progetto ricevute

### 3.1 Progetto
- Sito di un album musicale chiamato **ViterbA**, con riferimenti all'artista e ad altri progetti correlati.
- Sito di riferimento per struttura, animazione d'ingresso e layout: **fabrifibra.it**. Si riprendono struttura e comportamento; artwork, loghi, testi e brand restano propri di ViterbA (contenuti forniti dall'utente).
- Tagline dell'hero (testo dell'utente): "la prima e unica mappa musicale della Tuscia, segui il progetto:".

### 3.2 Backend (da `pom.xml` ricevuto)
- Maven, Spring Boot 4.2.0, Java 21, packaging `war`, groupId `com.purino`, artifactId `viterba`.
- Dipendenze: `spring-boot-starter-web`, springdoc-openapi (`webmvc-ui` 3.0.3), `data-jpa`, `validation`, MySQL (`mysql-connector-j`), MapStruct 1.6.3, Lombok 1.18.36, JJWT 0.11.5, devtools, `starter-test`.
- `security` e `data-rest` sono commentati nel pom (security "da attivare", data-rest solo se serve).
- In questa sessione il backend non è stato toccato.

### 3.3 Frontend creato
- Progetto Angular creato con `ng new`: **CSS** (no SCSS), **SSR/SSG disattivato**, nessun AI tool configurato.
- Versioni: Angular CLI 21.2.32, Node.js 24.13.0, npm 11.21.3.
- La cartella generata si chiama `ng` ed è dentro `fe`: il progetto sta in **`ViterbA sito\fe\ng`**. Tutti i comandi `ng` vanno lanciati da lì.
- `ng new` ha inizializzato un repository git anche dentro `fe/ng` (repository annidato rispetto a quello in `ViterbA sito`). Se si vuole un solo repository, va eliminata la cartella `.git` dentro `fe/ng`.

---

## 4. Decisioni di prodotto

### 4.1 Layout
- Pagina singola in origine; dal 12/12 routing attivo (vedi §4.6): la home sta in `Home`, le altre pagine sono `/map` e `/policy`.
- Desktop: due colonne affiancate 50/50 a tutta altezza. Sinistra: hero. Destra: carosello di foto e video (al posto della foto statica del riferimento).
- Navbar in **overlay trasparente** sopra le due colonne (le colonne partono dal bordo alto). Voci della navbar: vedi §4.5 (superata la versione vuota).
- Breakpoint mobile: **768px**. Sotto, le colonne si impilano con **hero sopra e carosello sotto**; la pagina scorre in verticale, hero a schermo intero (`100dvh`), carosello che compare scrollando.
- Pagina responsive anche per mobile.
### 4.2 Intro (versione attuale)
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
### 4.3 Hero
- Logo come titolo, in alto al centro; sotto la tagline; poi i pulsanti a pillola (Ascolta, Merch, più eventuali altri collegamenti).
- I collegamenti stanno in un file di dati (`hero-links.ts`): aggiungerne uno è una riga. Gli URL sono segnaposto `#`.
- Aggiornamento 12–15/12: «Ascolta» porta per ora a `https://linktr.ee/purino`; **dopo il deploy** dovrà portare a una pagina del sito con i collegamenti a tutte le piattaforme digitali (il deploy è avvenuto, la pagina è da fare). Nuovo pulsante **«Esplora la mappa»** verso `/map`. «Merch» è ancora `#`.
- Stile pulsanti provvisorio (pillole bianche con testo nero, invertito rispetto al riferimento perché la pagina è nera). **Il font non piace all'utente: da rivedere più avanti.**
### 4.4 Carosello (decisioni)
- Media (foto e video) da un **file di dati locale** nel progetto, non dal backend. Perché: contenuti che cambiano di rado, nessuna dipendenza dal backend, passare al backend dopo significherebbe cambiare solo il servizio/dato e non il componente.
- Cambio slide **sia automatico sia manuale**: frecce ai lati su desktop, solo swipe su mobile, pallini come indicatori.
- Avanzamento automatico ogni **5 secondi**, scorrimento orizzontale, **loop infinito**. Dopo un cambio manuale l'avanzamento automatico continua dalla nuova slide.
- Le slide video usano lo stesso intervallo delle foto. I video partono in muto quando la slide è visibile e si fermano quando esce (i browser non permettono l'audio automatico).
- **Primo click** su una slide: ferma l'avanzamento automatico (il video continua). **Secondo click**: apre un **overlay a schermo intero** con il player (audio e controlli per i video), anche per le foto. **Alla chiusura dell'overlay lo scorrimento automatico riparte.**
- Scelte mie da conoscere: video in `loop`; i pallini fanno un salto netto senza scorrimento; per scorrere bene servono almeno 3 elementi (corretto il 12–15/12: con 3 c'era un bug, risolto; con 2 la direzione di entrata resta invertita); il carosello parte a intro finita, non durante; su mobile occupa una schermata intera (`--carousel-min-height`, tarabile).

---
### 4.5 Navbar
- Si apre cliccando il logo "VT" con foglia in alto a sinistra (`public/logo-mark.png`, presente nel deploy).
- Barra orizzontale in alto, larga quanto la colonna hero (50% desktop, 100% mobile): non copre il carosello.
- Si chiude ricliccando il VT o con click fuori. **Esc non scelto** (consigliato, da decidere). Scegliendo una voce **resta aperta**.
- Il click fuori agisce anche su ciò che sta sotto (es. mette in pausa il carosello): segnalato, nessuna decisione.
- Il VT entra scorrendo da sinistra 1 s dopo la fine dell'intro e ogni **15 s** fa un piccolo zoom avanti e indietro.
- Voci provvisorie: "Contatti" (ancora `#`, in futuro un overlay) e "Policy" (pagina `/policy`).

### 4.6 Pagine interne
- Chi apre il link diretto va subito alla pagina, senza intro (guard riusabile).
- Ritorno alla home: pulsante con **sola freccia**, in alto a sinistra sotto il VT. La posizione della freccia **non deve essere legata** a quella del VT (l'utente non ha voluto variabili condivise).

### 4.7 Mappa
- **SVG** disegnato, non mappa reale: stile proprio, zone cliccabili, nessun servizio esterno.
- **Due livelli:** "provincia e oltre" e "Viterbo". La mappa unica è stata scartata perché quasi tutti i punti sono in città e Bolsena/Pitigliano sono lontane: su telefono i punti sarebbero stati incliccabili.
- Zone di tipo diverso: comuni interi, quartieri, punti specifici. Quartieri e frazioni come punti.
- Base: confini comunali ISTAT stilizzati. Territorio: provincia di Viterbo + Pitigliano, **nessun altro comune di confine per ora**.
- Click su una zona: **overlay** con titolo, link al brano e link al testo (il testo è un link esterno, non testo in pagina).
- Etichetta al passaggio del mouse: **titolo del brano**; niente sui comuni senza brano; sul comune di Viterbo **"ViterbA"**. Su telefono nessuna etichetta: il tocco apre direttamente.
- La grafica della mappa **va sistemata meglio** in seguito (richiesta dell'utente). Colori attuali provvisori.
- Il lago di Bolsena non si vede (i confini ISTAT includono l'acqua): eventualmente da aggiungere da OpenStreetMap.

### 4.8 Zone e brani (artista: Purino)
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

Coordinate (scelte dall'utente su OpenStreetMap) e link sono in `song-zones.ts` (§9.7). Mancano: link di ascolto per Riello, Ponte di Cetti, VT terme, Carmine, Valle Faul; entrambi i link per "? RMX"; eventuali descrizioni (`info`).

---

## 5. Asset

Cartella `public/` del progetto Angular:

| File | Descrizione |
|---|---|
| `logo-first-frame.png` | Primo frame della GIF, trasparente, 510×339. Schermata d'attesa. |
| `logo-intro.gif` | La GIF dell'animazione (file originale "Evoluzione_animata_del_logo_VITERB_con_fumo_verde.gif" rinominato): 510×339, 9 frame da 180 ms (1620 ms totali), sfondo trasparente, loop infinito, 235 KB. VT con foglia → fumo verde → lettere bianche → "VITERB" con foglia. |
| `logo-final.png` | Ultimo frame della GIF, trasparente, 510×339. Immagine statica finale. |
| `media/` | Foto e video del carosello (da riempire; nomi referenziati in `media-items.ts`). |

I tre file del logo **devono avere la stessa tela** (stesse dimensioni e logo nella stessa posizione), altrimenti allo scambio il logo salta. Quando la GIF verrà sostituita con quella upscalata/modificata (l'utente la farà aggiustare con Google Flow), vanno rigenerati primo e ultimo frame dalla nuova GIF.

### 5.1 Storia degli asset (scartati, per non riproporli)
- Prima GIF "Rivelazione animata" (378×337, 12 frame da 220 ms, sfondo opaco con passaggio bianco→nero dentro l'animazione): sostituita.
- GIF 4K trasparente (3840×3423, 12 frame, 31 MB): inutilizzabile sul web (decodifica in memoria nell'ordine delle centinaia di MB). Ridimensionarla in GIF distrugge il fumo, perché la trasparenza GIF è a 1 bit e il fumo era fatto di pixel retinati. Ho preparato una WebP animata 900×802 (3,6 MB) con trasparenza a 8 bit, **non adottata** (si è passati alla GIF nuova, leggera e trasparente).
- Se serve una versione più fedele: formato consigliato **WebP animata con trasparenza**, larghezza 1000–1200 px, 24 fps (15 se pesante), sotto i 3 secondi, qualità lossy 80–90 con alpha al massimo, peso sotto 3–4 MB, stesso canvas su tutti i frame. Il video con trasparenza richiederebbe due file (WebM e HEVC) e un lettore video: complicazione non necessaria per ora.
- Con 510 px di larghezza il logo si sfoca se mostrato molto più grande.
- La trasparenza a 1 bit della GIF può dare bordi scalettati.

### 5.2 Lavoro su Google Flow (nuova animazione, in corso)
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

Aggiunta del 12–15/12: `public/logo-mark.png` (logo «VT» con foglia della navbar, presente nel deploy).

---

## 6. Infrastruttura e pubblicazione

### 6.1 Scelta dell'hosting
- **Cloudflare Workers, static assets:** file statici gratuiti, via consigliata da Cloudflare per i progetti nuovi. Vercel gratuito scartato perché vieta l'uso commerciale (c'è il merch).
- Limite: **25 MiB per singolo file**.
- Worker: `viterba`. Cartella pubblicata: `fe/ng/dist/ng/browser`.

### 6.2 Comandi di deploy (da `fe/ng`)
```powershell
ng build
npx wrangler deploy
```
- L'avviso su `cf` 1.0 come nuova CLI consigliata è stato ignorato.
- Ultimo deploy riuscito: 2026-12-15, 12 file, `viterba.it (custom domain)`, nessun media.
- Ultimo build: iniziale 247 kB (67 kB trasferiti); chunk pigri `song-map` 96 kB e `policy` 3 kB.

### 6.3 `fe/ng/wrangler.jsonc`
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

### 6.4 Dominio
- `viterba.com` non disponibile. Comprato **`viterba.it` su Netsons** (rinnovo visto: 8,35 € + IVA/anno).
- Nameserver sostituiti con quelli di Cloudflare; dominio attivo. Cloudflare non aveva record DNS importati.
- `www.viterba.it` **non configurato**.

### 6.5 Email
- **Cloudflare Email Routing:** `info@viterba.it` → `andrea.mirto1997@gmail.com` (l'utente ha risposto "funziona" **[dettaglio non confermato]**).
- Solo inoltro: le risposte partono dall'indirizzo Gmail.

### 6.6 Video (rimandato)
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

### 6.7 Backend (in futuro, solo discussione)
Deploy separato dal frontend: hosting Java 21 + MySQL (Workers non esegue Spring Boot), `api.viterba.it` con CORS, URL delle API negli environment (`ng generate environments`), segreti fuori dal repository, security da attivare. Alternativa (Angular dentro Spring) sconsigliata senza un server proprio. Resta da definire cosa dovrà fare il backend.

---

## 7. Comandi eseguiti / indicati

Da `ViterbA sito\fe\ng`:

```powershell
ng generate component navbar
ng generate component intro          # poi eliminato
ng generate component hero
ng generate component media-carousel
Remove-Item -Recurse src/app/intro
ng generate service core/intro-sequence
ng generate component media-carousel/media-lightbox
ng generate component home
ng generate component song-map
ng generate guard core/skip-intro              # CanActivate
ng generate component song-map/province-map
ng generate component song-map/song-overlay
ng generate component song-map/map-tooltip
ng generate component policy
ng generate component shared/back-link
```

Verifica versione CLI: `ng version` (dentro `fe/ng` mostra anche i pacchetti Angular del progetto; da `fe` mostra solo la CLI). Deploy: vedi §6.2.

---

## 8. Struttura dei file (stato attuale)

```text
fe/ng/
├─ wrangler.jsonc
├─ public/
│  ├─ logo-first-frame.png
│  ├─ logo-intro.gif
│  ├─ logo-final.png
│  ├─ logo-mark.png
│  └─ media/                       (foto del carosello, da riempire; i video sono fuori dal build)
└─ src/
   ├─ styles.css
   └─ app/
      ├─ app.ts / app.html / app.css / app.routes.ts / app.config.ts
      ├─ core/
      │  ├─ intro.config.ts
      │  ├─ intro-sequence.ts
      │  ├─ skip-intro-guard.ts
      │  └─ site-link.ts
      ├─ home/          (home.ts / .html / .css)
      ├─ navbar/        (navbar.ts / .html / .css, nav-links.ts)
      ├─ hero/          (hero.ts / .html / .css, hero-links.ts)
      ├─ media-carousel/
      │  ├─ media-carousel.ts / .html / .css
      │  ├─ media-carousel.config.ts
      │  ├─ media-items.ts
      │  └─ media-lightbox/ (media-lightbox.ts / .html / .css)
      ├─ shared/back-link/   (back-link.ts / .html / .css)
      ├─ policy/        (policy.ts / .html / .css, policy-content.ts)
      └─ song-map/
         ├─ song-map.ts / .html / .css
         ├─ song-zones.ts
         ├─ province-map.data.ts       (generato)
         ├─ province-map/
         ├─ song-overlay/
         └─ map-tooltip/
```

`app.config.ts` non toccato. I file `*.spec.ts` generati non sono stati toccati né adeguati.

---

## 9. Codice (stato attuale)

Stato finale di ogni file. Dove la numerazione cita «dump 15-12» il file era già stato consegnato come differenza: qui è riportato intero.

### 9.1 Root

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

### 9.2 `core/`

#### `core/intro.config.ts`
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

#### `core/intro-sequence.ts`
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

### 9.3 Home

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

### 9.4 Hero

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

#### `hero/hero.ts`
```ts
import { Component, ElementRef, inject, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IntroSequence } from '../core/intro-sequence';
import { INTRO_ASSETS, INTRO_CONFIG } from '../core/intro.config';
import { HERO_LINKS } from './hero-links';

@Component({
  selector: 'app-hero',
  imports: [RouterLink],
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

#### `hero/hero.css`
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

Meccanismo dello spostamento del logo: all'evento `load` del primo frame si misura la posizione a riposo del logo nell'hero e si calcola lo scarto per portarlo al centro del viewport (`--logo-shift-x/y`). Finché la fase è `idle`, `waiting` o `playing` la classe `hero__logo--centered` applica la `transform` (senza transizione, per non animare il posizionamento iniziale). Alla fase `moving` la classe sparisce e la `transform` torna a `none` con una transizione di `logoMoveDurationMs`. L'hero ha `z-index: 1` perché, su desktop, il logo centrato passa sopra la colonna del carosello.

### 9.5 Navbar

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

### 9.6 Carosello

#### `media-carousel/media-carousel.config.ts`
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

#### `media-carousel/media-items.ts`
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

#### `media-carousel/media-carousel.ts`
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

  /** Scorrono solo le slide vicine alla vista che si spostano di una posizione; le altre si riposizionano senza transizione */
  protected isAnimated(index: number): boolean {
    const current = this.offsetFor(index, this.currentIndex());
    const previous = this.offsetFor(index, this.previousIndex());

    return Math.abs(current) <= 1 && Math.abs(previous) <= 1 && Math.abs(current - previous) <= 1;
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

#### `media-carousel/media-carousel.html`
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

#### `media-carousel/media-carousel.css`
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
  transition-property: none;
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

#### `media-carousel/media-lightbox/media-lightbox.ts`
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

#### `media-carousel/media-lightbox/media-lightbox.html`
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

#### `media-carousel/media-lightbox/media-lightbox.css`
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

**[non confermato]** contenuto attuale di `media-items.ts`: l'elenco `MEDIA_ITEMS` nel dump 11-12 era vuoto; il video da 468 MiB è stato tolto dal build. Se ora punta a file locali rimossi o al segnaposto `VIDEO_BASE_URL`, il carosello online è rotto.

### 9.7 Mappa (`song-map/`)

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

### 9.8 `shared/back-link/`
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

### 9.9 `policy/`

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

## 10. Git (sistemato nella sessione 05–11/12)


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

Aggiornamento 12–15/12: l'utente fa i commit per conto suo. Resta da verificare se il repository annidato in `fe/ng` (`.git`) è stato rimosso: senza rimuoverlo il repository principale non salva i file del frontend **[non confermato]**. GitHub rifiuta file oltre 100 MB: il video originale da 468 MiB non deve finire in un commit.

---

## 11. Sito di riferimento (osservato, fabrifibra.it)


Analizzato da contenuto testuale e poi da un video di registrazione schermo dell'utente.
- Sequenza: intro su sfondo bianco con la firma/logo al centro, poi entra il testo con scorrimento, poi la foto scorre da destra.
- Layout finale (schermata unica, senza scroll): due colonne 50/50 a tutta altezza. Sinistra bianca con blocco centrato (nome artista, logo scritto a mano, "Il nuovo album fuori ora"), due pulsanti neri a pillola con testo bianco maiuscolo ("Ascolta", "Merch"), footer con loghi dell'etichetta a sinistra e copyright / Privacy Policy / Crediti sito a destra. Destra: foto a tutta colonna.
- Il rendering visivo (colori, font, animazioni) non è leggibile dal solo markup: serve uno screenshot o un video.

---

## 12. Problemi emersi, risolti e aperti

### Risolti
- **GIF ripetuta due volte** (11/12): nel file di configurazione c'erano ancora i tempi della GIF vecchia; con la nuova durata la GIF finiva, ripartiva (loop infinito) e veniva sostituita dopo. Con i valori di `intro.config.ts` non succede più (verificato dall'utente).
- **Carosello visibile prima del click / prima della fine dell'animazione** (12/12): regole dentro la media query mobile in `app.css`. Confermato.
- **Transizioni delle slide del carosello** (12/12): vedi §2. Confermato.
- **Mappa: file video troppo grande per il deploy** (13/12): `video-01.mp4` da 468 MiB oltre il limite di 25 MiB per file; tolto dal build.

### Da verificare
- **Flash di carosello e pulsanti al ricaricamento** (causato dal routing): codice consegnato, non confermato esplicitamente.
- **Etichetta al passaggio del mouse sulla mappa:** funzionamento non confermato.
- **Email nella policy** (`info@viterba.it`) e frase su cookie/analisi: da controllare nel file e nel sito.

### Da rifare quando arriva la nuova animazione
Rigenerare `logo-first-frame.png` e `logo-final.png` dalla nuova GIF (stessa tela), ritarare `INTRO_CONFIG` (durata, scambio statico, tempi dello sfondo, che dipendono dai frame), verificare che il logo non risulti sfocato a larghezza `--logo-width`.

---

## 13. Promemoria richiesti dall'utente


- **Ricordargli assolutamente le cose della policy.**
  - Quando si farà la vista città con dati OpenStreetMap, aggiungere l'attribuzione **© OpenStreetMap contributors** (policy e mappa).
  - Verificare la frase su cookie e analisi: *Web Analytics* di Cloudflare disattivato e nessun cookie in F12 → Application → Cookies **[non verificato]**.
  - Aggiornare la data e il testo se si aggiungono R2, moduli, backend o analisi.

---

## 14. Prossimo lavoro: vista città di Viterbo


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

## 15. Cose da fare (elenco aperto)

1. Vista città della mappa (§14) e collegamento di `citySelected`.
2. Sistemare la grafica della mappa; eventuale lago di Bolsena.
3. Link mancanti dei brani ed eventuali descrizioni (`info`).
4. Video: comprimere, scegliere tra R2 e `public/media/`, verificare `media-items.ts`; inserire i media nel carosello.
5. Pagina con i collegamenti alle piattaforme per «Ascolta».
6. Overlay «Contatti»; URL di «Merch».
7. Navbar: decidere Esc e comportamento del click fuori; la barra resta aperta dopo aver scelto una voce.
8. `www.viterba.it`, se voluto.
9. Verifiche: flash al ricaricamento, etichetta della mappa, email nella policy, cookie e Web Analytics.
10. Git: verificare il repository annidato in `fe/ng`.
11. GIF definitiva (Google Flow, upscalata) con nuovi primo e ultimo frame e tempi; decidere la gestione dello sfondo se la nuova animazione uscirà opaca (video).
12. Font (hero e resto del sito).
13. Tarare i valori provvisori: `--hero-padding-top`, `--hero-content-gap`, `--logo-width`, `--carousel-min-height`, stile dei pulsanti, `contentRevealDurationMs`, valori della navbar.
14. Adeguare o eliminare i `*.spec.ts` generati.
15. Backend: definire cosa dovrà fare, poi hosting Java 21 + MySQL, CORS, environment, segreti, security (vedi §6.7).
