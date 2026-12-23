# ViterbA · Main dump del 23 dicembre 2026

**Archivio tecnico consolidato · 5–23 dicembre 2026**  
Progetto musicale di Purino · Frontend Angular in `ViterbA sito/fe/ng` · [viterba.it](https://viterba.it)

**Punto di ripresa.** Accertare l’esito di build e deploy. L’ultimo messaggio tecnico riporta il superamento della soglia di avviso di `hero.css`. Verificare su Edge la versione della provincia con `province-context.svg#context` e su telefono lo scorrimento verso il carosello. La revisione grafica provinciale è già stata affrontata.

<a id="indice"></a>

### Indice

| Percorso | Contenuto |
|---|---|
| [01 · Stato e decisioni](#stato) | Fonti, precedenze, convenzioni, rotte e stato delle verifiche |
| [02 · Progetto e pubblicazione](#progetto) | Stack, albero, comandi, Git, Cloudflare, video, backend |
| [03 · Asset e intro](#asset) | Loghi, GIF senza loop, font, riferimenti grafici e Flow |
| [04 · Applicazione e servizi](#app) | Stili globali, shell, router, guard, stato e tempi dell’intro |
| [05 · Home e hero](#home) | Griglia, inattività, testo, link, vignetta Social, CSS finale |
| [06 · Navigazione](#nav) | Navbar, Contatti e freccia condivisa |
| [07 · Media](#media) | Carosello, swipe, video e lightbox |
| [08 · Mappa musicale](#mappa) | Contenitore, zone, coordinate e link, overlay, tooltip |
| [09 · Provincia](#provincia) | Versione approvata, CSS, contesto e generatore Node.js |
| [10 · Città](#citta) | Componente, zoom, OpenStreetMap, query e rigenerazione |
| [11 · Policy](#policy) | Versione pubblica osservata, bozza del 22, questioni aperte e fonti |
| [12 · Link esterni](#link) | Controlli iframe, decisioni su Ascolta e servizi terzi |
| [13 · Verifiche e TODO](#todo) | Attività residue e criteri di verifica |
| [Appendice · Tracciati](#tracciati) | `province-map.data.ts` integrale e script storico di generazione |

<a id="stato"></a>

## 01. Stato di riferimento

### Ordine delle fonti

| Ordine | Documento | Contributo |
|---|---|---|
| 1 | `main dump 15-12-26 viterba.md` | Riuniva le sessioni 5–11 e 12–15 dicembre. Base del sito, deploy, dati della provincia e componenti. |
| 2 | `dump_17-12-26_ViterbA.md` | Vista città, nuova rotta, back link, font e pulsanti, crediti e link esterni. |
| 3 | `dump_23-12-26_ViterbA.md` | Sessione 20–23. Navbar, hero a gruppi, Social, Contatti e Policy. |
| 4 | `dump_23-12-26_ViterbA_2.md` | Seconda sessione del 23. GIF, mobile, Kalam, inattività, spazi, sfondo provinciale, zoom e warning. |

Per ogni file si applicano le modifiche in questo ordine. Le versioni storiche servono a spiegare le scelte. I blocchi completi riuniscono i frammenti consegnati e le correzioni successive. Per riprendere il lavoro si può usare questo documento da solo. Si conservano separatamente gli asset e il repository locale.

**Attendibilità.** L’archivio ricostruisce le consegne in chat. Le intestazioni con il percorso identificano 55 file o estratti, inclusi il modello di `media-items.ts`, la bozza Policy e le sole righe documentate di `index.html`. Per il 12–15 dicembre risultano incollati `intro-sequence.ts`, `app.html` e `app.css`. Per la provincia sono stati forniti CSS, schermate e l’intero file dei 61 tracciati. Non è stato confrontato l’intero albero di VS Code. Una conferma visiva locale non attesta la pubblicazione. Le indicazioni su hosting, font, licenze e Privacy registrano le verifiche di dicembre, senza un nuovo controllo esterno durante il consolidamento.

### Stato per area

| Area | Ultimo dato utilizzabile |
|---|---|
| Produzione | Dominio e Worker attivi nelle verifiche precedenti. Il 22 dicembre online erano ancora visibili testi della vecchia home, Merch inattivo, Contatti con `#`, provincia precedente e Policy del 16. |
| Intro | GIF senza loop con riscontro positivo provvisorio. Alcuni dispositivi mostravano un’anomalia rara. |
| Home | Corretti lo sforamento mobile e la centratura. Kalam approvato. Social confermato localmente. Ultimo adeguamento degli spazi e scorrimento da verificare su dispositivi. |
| Navbar | VT abbassato, pulsante della freccia spostato, barra intera sulle rotte interne. Contatti consegnato come dialogo email. |
| Provincia | Scelta finale confermata per il generatore `context`. Da verificare resa completa dopo l’ultima modifica. |
| Città | Vista a tutto schermo approvata. Il 22 dicembre erano pubblici l’attribuzione OSM e il ritorno alla provincia. |
| Policy | Indirizzo email e crediti ISTAT/OSM verificati online. Ultimo testo consegnato il 22, copia locale e pubblicazione da confermare. |
| Media e backend | Contenuto di `MEDIA_ITEMS` e scelta R2 ancora da accertare. Nessuna nuova funzionalità backend documentata. |

### Metodo di lavoro

L’utente decide funzionalità e direzione grafica. Prima di scrivere codice chiarire i punti incerti. Risposte brevi e dirette in italiano, con il motivo prima dei dettagli tecnici. Identificatori e nomi dei file in inglese, commenti tecnici asciutti in italiano. Generare componenti e servizi con Angular CLI. L’utente gestisce i commit.

Per il codice ordinario usare blocchi inline. Quando si consegna un singolo file di codice, usare `.txt` da rinominare con l’estensione corretta. Per più file usare uno ZIP. La preferenza nasce dalle difficoltà incontrate scaricando un allegato `.mjs`. I dump restano file Markdown. Il delta di fine conversazione contiene esclusivamente la sessione corrente. Il main si crea su richiesta, mantenendo l’archivio esteso e la precedenza delle decisioni più recenti.

### Rotte e comportamento

| Rotta | Componente | Entrata e ritorno |
|---|---|---|
| `/` | `Home` | Intro all’ingresso iniziale. Il servizio root conserva la fase passando tra le rotte. |
| `/map` | `SongMap` | Provincia e Pitigliano. La freccia torna alla home. Il capoluogo entra in città. |
| `/map/viterbo` | `SongMap` con `data.level = 'city'` | Accesso diretto senza intro. Freccia verso `/map`. Navigazione normale per lo storico del browser. |
| `/policy` | `Policy` | Accesso diretto senza intro e freccia verso la home. |
| `**` | Redirect | Ritorno a `/`. |

Le pagine interne sono caricate su richiesta e passano per `skipIntroGuard`. Social, Contatti e i pannelli dei brani sono interazioni locali. Ascolta apre Linktree. Non sono state introdotte rotte per ascolto o negozio.

### Evoluzione della base originaria

Il primo archivio accorpava `ViterbA_dump_11-12-2026.md` e `ViterbA_dump_15-12-2026.md`. Il riferimento storico a `ViterbA_dump_12-11-2026.md` era un refuso. Dalla pagina inizialmente singola si è passati al router. La griglia e la visibilità del carosello sono state spostate in Home. La shell mantiene lo sfondo e la navbar. I vecchi stati CSS `--pending` e `--hidden` dei contenuti sono stati sostituiti da elementi nascosti di default e da `--ready` e `--visible`. Il tipo condiviso `SiteLink` è la base delle estensioni locali `HeroLink` e `NavLink`.

<a id="progetto"></a>

## 02. Progetto, ambiente e distribuzione

Sito dell’album musicale **ViterbA**, con una mappa musicale della Tuscia. Il sito fabrifibra.it è stato usato come riferimento di struttura e animazione. Identità, loghi e contenuti sono quelli forniti per ViterbA. Ambiente locale Windows, VS Code, PowerShell. Radice Git `ViterbA sito`, frontend in `fe/ng`, backend in `be`.

### Stack registrato

Le versioni derivano dal `pom.xml` ricevuto e dall’ambiente Angular indicato dall’utente.

- Maven, Spring Boot 4.2.0, Java 21, packaging `war`, groupId `com.purino`, artifactId `viterba`.
- Dipendenze: `spring-boot-starter-web`, springdoc-openapi (`webmvc-ui` 3.0.3), `data-jpa`, `validation`, MySQL (`mysql-connector-j`), MapStruct 1.6.3, Lombok 1.18.36, JJWT 0.11.5, devtools, `starter-test`.
- `security` e `data-rest` sono commentati nel pom (security "da attivare", data-rest solo se serve).

- Progetto Angular creato con `ng new`: **CSS** (no SCSS), **SSR/SSG disattivato**, nessun AI tool configurato.
- Versioni: Angular CLI 21.2.32, Node.js 24.13.0, npm 11.21.3.
- La cartella generata si chiama `ng` ed è dentro `fe`: il progetto sta in **`ViterbA sito\fe\ng`**. Tutti i comandi `ng` vanno lanciati da lì.

Il backend è rimasto invariato. La creazione del frontend con `ng new` aveva inizializzato un secondo repository Git in `fe/ng`. La struttura seguente elenca i file di interesse e gli asset previsti dalla versione scelta. I file generati da Angular non descritti restano quelli del progetto. `app.config.ts` e gli spec generati non risultano modificati.

```text
fe/ng/
├─ wrangler.jsonc
├─ generate-province-context.mjs
├─ public/
│  ├─ logo-first-frame.png
│  ├─ logo-intro.gif                (sorgente storica, se conservata)
│  ├─ logo-intro-once.gif          (asset usato)
│  ├─ province-context.svg
│  ├─ fonts/                       (Kalam, Knewave e licenze)
│  ├─ icons/social/                (instagram.svg e tiktok.svg)
│  ├─ logo-final.png
│  ├─ logo-mark.png
│  └─ media/                       (contenuti da verificare)
└─ src/
   ├─ index.html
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
         ├─ city-map.data.ts           (generato)
         ├─ city-map/
         ├─ province-map/
         ├─ song-overlay/
         └─ map-tooltip/
```

### Comandi Angular storici

Eseguiti o indicati durante la costruzione del progetto, da `fe/ng`. Sono qui come riferimento storico. Il componente intro è stato rimosso dopo aver spostato la logica nel servizio condiviso.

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
ng generate component song-map/city-map
```

Per controllare la CLI e i pacchetti del progetto eseguire `ng version` in `fe/ng`. Dalla cartella superiore si vede solo la CLI.

### Git

- Radice del repository principale: `ViterbA sito` (verificata con `git rev-parse --show-toplevel`). Il `.gitignore` giusto è quello direttamente lì, allo stesso livello di `be` e `Documentazione`; quelli dentro `.github\modernize\...` e `java-upgrade` appartengono a strumenti e non vanno toccati.
- Regole inserite nel `.gitignore` di radice (con jolly perché il nome reale della cartella non combaciava con quello digitato, probabile differenza invisibile):
```text
Documentazione/viterba*/
Documentazione/video/
```
- Le cartelle erano già tracciate: tolte dal tracciamento senza cancellarle dal disco con `git rm -r --cached "Documentazione/viterba*"`. Con `git rm --cached` i file restano sul computer; `Documentazione/video` non era tracciata. Se un percorso non corrisponde, git annulla l'intero comando: meglio rimuovere una cartella alla volta.
- Controlli utili: `git status`, `git check-ignore -v <percorso>`, `git ls-files Documentazione`.
- Problema segnalato come risolto dall'utente.

Aggiornamento 12–15/12: l'utente fa i commit per conto suo. Resta da verificare se il repository annidato in `fe/ng` (`.git`) è stato rimosso: senza rimuoverlo il repository principale non salva i file del frontend **[non confermato]**. GitHub rifiuta file oltre 100 MB: il video originale da 468 MiB non deve finire in un commit.

### Hosting e pubblicazione

La scelta iniziale è ricaduta sugli asset statici di Cloudflare Workers. Vercel gratuito era stato scartato per le limitazioni d’uso commerciale considerate in quella sessione. Limite per asset registrato nel progetto, 25 MiB. Il Worker si chiama `viterba` e pubblica `fe/ng/dist/ng/browser`. Configurazione di riferimento invariata.

#### `wrangler.jsonc`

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

Da `ViterbA sito/fe/ng`, dopo il salvataggio dei file, eseguire la build. Procedere alla seconda riga solo se la prima termina con successo.

```powershell
ng build
npx wrangler deploy
```

Il 15 dicembre risulta un deploy riuscito con 12 file, dominio personalizzato e nessun media. In quella build il bundle iniziale era 247 kB, 67 kB trasferiti, i chunk differiti `song-map` e `policy` erano rispettivamente 96 e 3 kB. Il suggerimento CLI relativo a `cf` 1.0 non ha modificato la procedura con Wrangler. I successivi riscontri pubblici del 22 documentano almeno una versione successiva. Non cambiare DNS o Wrangler per un normale aggiornamento dei contenuti.

### Build e pubblicazione del 23 dicembre

L’utente ha richiesto il deploy e ha comunicato questo avviso di Angular.

```text
▲ [WARNING] src/app/hero/hero.css exceeded maximum budget. Budget 4.00 kB was not met by 141 bytes with a total of 4.14 kB.
```

È un avviso sulla soglia di dimensione del CSS di un componente. Da solo non documenta l’esito dell’intera build. È stato indicato di proseguire con `npx wrangler deploy` in caso di build riuscita. Non sono stati ricevuti il riepilogo finale della build, l’output di Wrangler o una conferma della pubblicazione. Nessuna modifica documentata ad `angular.json`, Wrangler, DNS o backend. Resta da ottimizzare `hero.css` e valutare il budget Angular, mantenendo distinti il limite di avviso e l’eventuale limite di errore.

### Dominio
- `viterba.com` non disponibile. Comprato **`viterba.it` su Netsons** (rinnovo visto: 8,35 € + IVA/anno).
- Nameserver sostituiti con quelli di Cloudflare; dominio attivo. Cloudflare non aveva record DNS importati.
- `www.viterba.it` **non configurato**.

### Email
- **Cloudflare Email Routing:** `info@viterba.it` → `andrea.mirto1997@gmail.com` (l'utente ha risposto "funziona" **[dettaglio non confermato]**).
- Solo inoltro: le risposte partono dall'indirizzo Gmail.

### Video (rimandato)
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

### Backend (in futuro, solo discussione)
Deploy separato dal frontend: hosting Java 21 + MySQL (Workers non esegue Spring Boot), `api.viterba.it` con CORS, URL delle API negli environment (`ng generate environments`), segreti fuori dal repository, security da attivare. Alternativa (Angular dentro Spring) sconsigliata senza un server proprio. Resta da definire cosa dovrà fare il backend.

<a id="asset"></a>

## 03. Asset, font e sequenza iniziale

### Identità visiva e ingresso

1. Ingresso nel sito: sfondo **bianco**, solo il **primo frame** della GIF al centro del viewport, con sotto la scritta "Clicca ovunque per entrare in ViterbA".
2. Al click, con Invio o con Spazio parte l'animazione GIF; lo sfondo diventa **nero** in sincronia.
3. All’inizio dell’ultimo frame la GIF viene sostituita dal PNG finale. A fine sequenza il logo **si sposta in modo fluido (circa 1 secondo)** dal centro del viewport alla sua posizione in alto al centro dell'hero, come titolo. Il logo non lascia mai la vista.
4. Solo a spostamento finito compaiono, con dissolvenza, **navbar, carosello e contenuti dell'hero** (tagline e pulsanti). Durante l'intro sono nascosti.
5. Durante l'intro lo scroll è bloccato.

- Il logo è un unico elemento che vive nell'hero e si sposta con una `transform`; l'intro non ha UI propria, quindi serve una logica condivisa fra `app` e `hero`: è un **servizio** (`IntroSequence`) e non un componente. Il componente `intro` generato all'inizio è stato eliminato.
- Con il click l'animazione parte quando decidiamo noi e non da un timer legato al caricamento; durante l'attesa la GIF viene precaricata.
- Una GIF non si può mettere in pausa: per questo l'attesa è un'immagine statica (primo frame) e la GIF compare solo al click, sulla stessa tela, così non c'è scatto.
- Lo stato finale ha `transform: none`, quindi il layout dell'hero resta responsive senza calcoli dopo l'intro.
- Tutti i tempi stanno in un file di configurazione, perché cambiano a ogni nuova GIF.

### Asset dell’intro

| File in `public/` | Funzione |
|---|---|
| `logo-first-frame.png` | Immagine trasparente di attesa, 510 × 339. |
| `logo-intro.gif` | Sorgente storica `Evoluzione_animata_del_logo_VITERB_con_fumo_verde.gif`, circa 235 kB, trasparente, 510 × 339, 9 frame da 180 ms. VT con foglia, fumo verde, lettere bianche e VITERB con foglia. |
| `logo-intro-once.gif` | Copia senza ripetizioni caricata da `INTRO_ASSETS`. |
| `logo-final.png` | Ultimo frame statico trasparente, 510 × 339. |
| `logo-mark.png` | Logo VT con foglia della navbar e favicon. |

I due PNG e l’animazione devono avere la stessa tela e la stessa posizione del logo. La prima correzione di dicembre riallineava tempi di una GIF precedente. L’episodio intermittente successivo ha portato a rimuovere anche il loop dal file.

La ripetizione sporadica interessava la GIF iniziale al centro, soprattutto su alcuni dispositivi. La sorgente `public/logo-intro.gif` ha il loop infinito. Lo scambio con il PNG finale a 1.440 ms precede di soli 180 ms la durata totale di 1.620 ms. Un ritardo del timer poteva rendere visibile un secondo passaggio. Per eliminare la ripetizione incorporata nel file si è scelta una copia senza loop, con lo stesso flusso video e lo stesso formato.

Per generare la copia una sola volta, eseguire il comando da `fe/ng` con FFmpeg disponibile.

```powershell
ffmpeg -ignore_loop 1 -i public/logo-intro.gif -c:v copy -loop -1 public/logo-intro-once.gif
```

La sequenza Angular continua a usare le stesse temporizzazioni, il precaricamento e i due PNG sulla stessa tela. Il test eseguito su una GIF campione di nove frame da 180 ms ha confermato la rimozione dell’estensione di loop e l’identità dei frame decodificati e delle durate. L’utente riferisce che per ora funziona bene. La rarità del problema e la differenza tra dispositivi richiedono ancora monitoraggio. Nessun test conclusivo sulla GIF locale dell’utente.

### Font locali

L’utente cercava un tratto meno rotondo e meno pesante di Chewy. Ha scaricato e approvato **Kalam**. I tre pesi locali sono Light 300, Regular 400 e Bold 700. Il testo base, incluso l’invito iniziale, usa Regular. Le parole verdi nella frase principale usano Bold. **Knewave 400 resta sui pulsanti della home**. L’ambito è stato esteso a entrambe le mappe, inclusi tooltip, pannello del brano, link, pulsante di chiusura e crediti. La navbar e la pagina Policy mantengono lo stile precedente.

Alternative apprezzate da ricordare per il futuro, senza installazione o adozione documentata, [Boogaloo](https://fonts.google.com/specimen/Boogaloo) e [Neucha](https://fonts.google.com/specimen/Neucha). Font scelto su [Google Fonts](https://fonts.google.com/specimen/Kalam). Conservare i file di licenza con i TTF. La rimozione fisica dei vecchi file Chewy non è confermata.

Il 17 dicembre era stato esaminato anche `logo-final.webp` da 510 × 339 per confrontare il lettering graffiti. Le proposte comprendevano Chewy, Knewave e Gochi Hand. La prima combinazione usava Chewy Regular per le scritte e Knewave per i pulsanti. Con Chewy a peso unico il grassetto poteva risultare sintetico. La scelta successiva di Kalam supera quella combinazione. Il file statico usato dalla configurazione dell’intro resta il PNG. Gli SVG Social sono elencati nella sezione Home.

### Storia degli asset (scartati, per non riproporli)
- Prima GIF "Rivelazione animata" (378×337, 12 frame da 220 ms, sfondo opaco con passaggio bianco→nero dentro l'animazione): sostituita.
- GIF 4K trasparente (3840×3423, 12 frame, 31 MB): inutilizzabile sul web (decodifica in memoria nell'ordine delle centinaia di MB). Ridimensionarla in GIF distrugge il fumo, perché la trasparenza GIF è a 1 bit e il fumo era fatto di pixel retinati. È stata preparata una WebP animata 900×802 (3,6 MB) con trasparenza a 8 bit, **non adottata** (si è passati alla GIF nuova, leggera e trasparente).
- Se serve una versione più fedele: formato consigliato **WebP animata con trasparenza**, larghezza 1000–1200 px, 24 fps (15 se pesante), sotto i 3 secondi, qualità lossy 80–90 con alpha al massimo, peso sotto 3–4 MB, stesso canvas su tutti i frame. Il video con trasparenza richiederebbe due file (WebM e HEVC) e un lettore video: complicazione non necessaria per ora.
- Con 510 px di larghezza il logo si sfoca se mostrato molto più grande.
- La trasparenza a 1 bit della GIF può dare bordi scalettati.

### Google Flow · proposta di animazione futura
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

### Riferimento iniziale di layout · fabrifibra.it

Analizzato da contenuto testuale e poi da un video di registrazione schermo dell'utente.
- Sequenza: intro su sfondo bianco con la firma/logo al centro, poi entra il testo con scorrimento, poi la foto scorre da destra.
- Layout finale (schermata unica, senza scroll): due colonne 50/50 a tutta altezza. Sinistra bianca con blocco centrato (nome artista, logo scritto a mano, "Il nuovo album fuori ora"), due pulsanti neri a pillola con testo bianco maiuscolo ("Ascolta", "Merch"), footer con loghi dell'etichetta a sinistra e copyright / Privacy Policy / Crediti sito a destra. Destra: foto a tutta colonna.
- Il rendering visivo (colori, font, animazioni) non è leggibile dal solo markup: serve uno screenshot o un video.

<a id="app"></a>

## 04. Shell Angular, routing e servizi condivisi

Il CSS globale registra i font, imposta il reset e blocca lo scroll per intro e finestre modali. La vignetta Social lascia scorrere la pagina. La regola della navbar in home dipende da `app-home` come figlio diretto di `.app`. Rivedere questo selettore se la struttura cambia.

#### `src/index.html`

Estratto documentato per titolo e favicon. Il resto del file resta quello Angular. La rimozione dell’eventuale `public/favicon.ico` originario non è confermata. Con cache vecchia era stato suggerito Ctrl+F5.

```html
<title>ViterbA</title>
<link rel="icon" type="image/png" href="logo-mark.png">
```

#### `src/styles.css`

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

@font-face {
  font-family: 'Knewave';
  src: url('/fonts/Knewave-Regular.ttf') format('truetype');
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}

:root {
  --font-text: 'Kalam', sans-serif;
  --font-button: 'Knewave', sans-serif;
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

/* Nella home la navbar segue la larghezza della colonna hero */
.app:has(> app-home) {
  --navbar-width: var(--hero-column-width);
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

/* Blocca lo scroll durante l'intro e gli overlay */
html:has(.app--intro-active),
html:has(.lightbox),
html:has(.song-overlay),
html:has(.contact-dialog[open]) {
  overflow: hidden;
}
```

#### `src/app/app.ts`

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

#### `src/app/app.html`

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

#### `src/app/app.css`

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

#### `src/app/app.routes.ts`

```ts
import { Routes } from '@angular/router';
import { skipIntroGuard } from './core/skip-intro-guard';
import { Home } from './home/home';

export const routes: Routes = [
  { path: '', component: Home },
  {
    path: 'map/viterbo',
    loadComponent: () => import('./song-map/song-map').then((m) => m.SongMap),
    canActivate: [skipIntroGuard],
    data: { level: 'city' },
  },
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

### Sequenza di ingresso

La transizione al nero parte a 180 ms e dura 360 ms. Al quarto frame, a 540 ms, il nero rende visibili le lettere bianche. Il PNG finale sostituisce la GIF all’inizio del nono frame. A 1.620 ms il logo si muove per 1.000 ms. La comparsa degli altri contenuti dura 500 ms. Le fasi sono `idle`, `waiting`, `playing`, `moving`, `done`. La timeline temporizzata parte al caricamento dell’animazione. Le rotte interne richiamano `skip()`.

#### `src/app/core/intro.config.ts`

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
  animation: 'logo-intro-once.gif',
  finalFrame: 'logo-final.png',
} as const;
```

#### `src/app/core/intro-sequence.ts`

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

#### `src/app/core/skip-intro-guard.ts`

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

#### `src/app/core/site-link.ts`

```ts
/** Collegamento a una pagina del sito o a un indirizzo esterno */
export type SiteLink =
  | { kind: 'internal'; label: string; route: string }
  | { kind: 'external'; label: string; url: string };
```

<a id="home"></a>

## 05. Home e hero

### Griglia e caricamento

Desktop a due colonne da 50% a tutta altezza. L’hero occupa la sinistra, il carosello la destra. Il menu è in sovrimpressione. Fino a 768 px compresi l’hero ha un’altezza minima di 100dvh e il carosello viene dopo. Le regole di visibilità sono esterne alla media query. Quando erano finite nella query mobile, il carosello diventava visibile prematuramente. La correzione è stata confermata. Resta distinto il controllo sul possibile flash al refresh con il router.

Solo in home su mobile i contenuti apparivano spostati verso destra. Trascinando lateralmente si scopriva una fascia bianca. La colonna `1fr` della griglia poteva mantenere un minimo intrinseco eccessivo. Logo da 378 px e padding laterali da 1,5 rem ciascuno suggerivano un ingombro di 426 px con radice da 16 px. Si tratta di una stima. La colonna mobile ora usa `minmax(0, 1fr)`, che permette all’hero di restringersi. Nessun `overflow-x: hidden` globale. L’utente ha confermato il buon esito della centratura. Il test automatico iniziale nel browser locale non era riuscito.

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

#### `src/app/home/home.html`

```html
<main class="layout" [class.layout--revealed]="!intro.isActive()">
  <app-hero class="layout__hero" />
  <app-media-carousel class="layout__media" />
</main>
```

#### `src/app/home/home.css`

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

/* Mobile: hero e carosello a tutta larghezza */
@media (max-width: 768px) {
  .layout {
    grid-template-columns: minmax(0, 1fr);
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

### Testi, azioni e stile

La prima frase del progetto era «la prima e unica mappa musicale della Tuscia, segui il progetto:». La versione a due gruppi la sostituisce. Le pillole originarie sono state sostituite da pulsanti stile adesivo, leggermente ruotati, con bordi asimmetrici, ombra bianca, Knewave e verde `#6fd44a` per l’accesso alla mappa. Lo stile resta circoscritto alla home.

| Gruppo | Testo | Azioni |
|---|---|---|
| `primary` | La prima e unica **mappa musicale** della **Tuscia** | Ascolta su Linktree, Esplora la mappa verso `/map`. |
| `support` | Segui e supporta il progetto: | Social apre la vignetta. Merch rimane disabilitato. |

Merch viene reso con uno `span` al 50% di opacità, `role="link"` e `aria-disabled="true"`. Il segnaposto nei dati non produce un link cliccabile. Quando l’URL sarà disponibile occorrerà sostituirlo e togliere il flag. I profili si estendono da `SOCIAL_LINKS`.

Prima regolazione per evitare che Social e Merch toccassero il carosello impilato. Il gap base tra i gruppi in `.hero__content` passa da `clamp(3rem, 12dvh, 6rem)` a `clamp(2rem, 8dvh, 4rem)`. A 768 px o meno il fondo dell’hero ha 2 rem di padding.

Il riferimento successivo inviato dall’utente (`Screenshot 2026-12-23 042404.webp`) mostra il logo sopra la frase principale, la prima fila Ascolta ed Esplora la mappa, più spazio libero prima del gruppo di supporto e distanze ridotte tra scritta, Social e Merch. Le regole finali compattano il gruppo secondario su tutte le larghezze. Da 769 px l’area dei contenuti cresce con `flex: 1 0 auto` e distribuisce i gruppi con `space-between`. Il gap desktop funge da minimo. Si conservano griglia mobile, animazione, ordine dei link e stile adesivo. Il riferimento è l’obiettivo visivo. Manca una conferma puntuale del risultato finale alle diverse altezze.

### Social · comportamento e risorse

- La prima proposta era un `<dialog #socialDialog>` con `showModal()`, pulsante ×, sfondo oscurato e messaggio «Prossimamente» a elenco vuoto. L’utente ha chiarito di volere una vignetta sopra il pulsante. Rimuovere il vecchio dialogo Social, le regole `.social-dialog` e relative sottoclassi. Il dialogo Contatti rimane.
- Seconda proposta con `popovertarget="social-popover"`, `popover="auto"`, `:popover-open`, `position: fixed`, `anchor(top)` e `anchor(center)`. Nello screenshot locale la vignetta finiva tagliata nell’angolo superiore sinistro con un’immagine non caricata. Non è stato isolato il dettaglio della mancata associazione dell’ancora. Non conservare il blocco `@supports (bottom: anchor(top))` o le regole native insieme alla soluzione Angular.
- Versione confermata dall’utente. Il contenitore `.hero__social` è relativo e la vignetta assoluta. Il pulsante alterna il signal. La vignetta compare sopra il pulsante, senza oscurare la pagina. Il normale scorrimento trascina insieme pulsante e vignetta. Click o focus esterno chiudono la vignetta. Esc all’interno del gruppo la chiude e restituisce il focus al pulsante. L’animazione di ingresso dura 200 ms e rispetta la preferenza di movimento ridotto.
- Le icone vengono richieste dal dominio del sito. I due link aprono nuove schede con `noopener noreferrer`. Per aggiungere profili in futuro, inserire gli SVG locali e aggiungere un oggetto per profilo in `SOCIAL_LINKS`. Nessuna modifica al template.
- Per la diagnosi delle icone non caricate è stato suggerito di aprire direttamente `http://localhost:4200/icons/social/instagram.svg` e `http://localhost:4200/icons/social/tiktok.svg`. Dopo la correzione l’utente ha confermato il funzionamento complessivo. La causa esatta dell’errore degli asset e la presenza delle licenze nel repository non sono state verificate separatamente.

| Asset suggerito | File locale previsto | Fonte indicata nella sessione |
|---|---|---|
| Instagram | `public/icons/social/instagram.svg` | [SVG Repo · Instagram 1](https://www.svgrepo.com/svg/452229/instagram-1) |
| TikTok | `public/icons/social/tiktok.svg` | [SVG Repo · TikTok](https://www.svgrepo.com/svg/452114/tiktok) |

Le schede citate indicano Garuda Technology e licenza MIT. Conservare attribuzione e licenza associate ai file effettivamente utilizzati. Non sono stati aggiunti widget, iframe o SDK dei social.

### Logo nell’hero

Meccanismo dello spostamento del logo: all'evento `load` del primo frame si misura la posizione a riposo del logo nell'hero e si calcola lo scarto per portarlo al centro del viewport (`--logo-shift-x/y`). Finché la fase è `idle`, `waiting` o `playing` la classe `hero__logo--centered` applica la `transform` (senza transizione, per non animare il posizionamento iniziale). Alla fase `moving` la classe sparisce e la `transform` torna a `none` con una transizione di `logoMoveDurationMs`. L'hero ha `z-index: 1` perché, su desktop, il logo centrato passa sopra la colonna del carosello.

Il metodo `onUserAction` è pubblico per i listener nei metadati `host`. L’invito, il logo e i gruppi usano gli stati di visibilità definiti nel CSS. Il blocco seguente ne riunisce i selettori già consegnati. Formattazione e commenti possono differire dalla copia locale.

#### `src/app/hero/hero-links.ts`

```ts
import { SiteLink } from '../core/site-link';

export type HeroLink = (
  | SiteLink
  | { kind: 'social'; label: string }
) & {
  highlighted?: boolean;
  disabled?: boolean;
};

interface HeroLinkGroup {
  id: 'primary' | 'support';
  links: readonly HeroLink[];
}

/** Gruppi di collegamenti dell'hero */
export const HERO_LINK_GROUPS: readonly HeroLinkGroup[] = [
  {
    id: 'primary',
    links: [
      { kind: 'external', label: 'Ascolta', url: 'https://linktr.ee/purino' },
      { kind: 'internal', label: 'Esplora la mappa', route: '/map', highlighted: true },
    ],
  },
  {
    id: 'support',
    links: [
      { kind: 'social', label: 'Social' },
      { kind: 'external', label: 'Merch', url: '#', disabled: true },
    ],
  },
];

interface SocialLink {
  label: string;
  url: string;
  icon: string;
}

/** Profili social del progetto */
export const SOCIAL_LINKS: readonly SocialLink[] = [
  {
    label: 'Instagram',
    url: 'https://www.instagram.com/viterba420/',
    icon: 'icons/social/instagram.svg',
  },
  {
    label: 'TikTok',
    url: 'https://www.tiktok.com/@viterba420',
    icon: 'icons/social/tiktok.svg',
  },
];
```

#### `src/app/hero/hero.ts`

```ts
import { Component, ElementRef, inject, signal, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IntroSequence } from '../core/intro-sequence';
import { INTRO_ASSETS, INTRO_CONFIG } from '../core/intro.config';
import { HERO_LINK_GROUPS, SOCIAL_LINKS } from './hero-links';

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
  protected readonly linkGroups = HERO_LINK_GROUPS;
  protected readonly socialLinks = SOCIAL_LINKS;
  protected readonly socialOpen = signal(false);

  /** Chiude la vignetta al click esterno */
  protected closeSocialOutside(event: Event, container: HTMLElement): void {
    if (!event.composedPath().includes(container)) {
      this.socialOpen.set(false);
    }
  }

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

#### `src/app/hero/hero.html`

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
  @for (group of linkGroups; track group.id) {
    <div
      class="hero__group"
      [class.hero__group--primary]="group.id === 'primary'"
    >
      @if (group.id === 'primary') {
        <p class="hero__tagline">
          La prima e unica <strong>mappa musicale</strong> della <strong>Tuscia</strong>
        </p>
      } @else {
        <p class="hero__tagline">Segui e supporta il progetto:</p>
      }

      <ul class="hero__links">
        @for (link of group.links; track link.label) {
          <li>
            @if (link.disabled) {
              <span
                class="hero__link"
                [class.hero__link--highlighted]="link.highlighted"
                role="link"
                aria-disabled="true"
              >
                {{ link.label }}
              </span>
            } @else if (link.kind === 'social') {
              <div
                #socialContainer
                class="hero__social"
                (keydown.escape)="socialOpen.set(false); socialButton.focus()"
              >
                <button
                  #socialButton
                  type="button"
                  class="hero__link"
                  [attr.aria-expanded]="socialOpen()"
                  (click)="socialOpen.set(!socialOpen())"
                >
                  {{ link.label }}
                </button>

                @if (socialOpen()) {
                  <div
                    class="social-popover"
                    role="group"
                    aria-label="Profili social"
                    (document:click)="closeSocialOutside($event, socialContainer)"
                    (document:focusin)="closeSocialOutside($event, socialContainer)"
                  >
                    @for (social of socialLinks; track social.url) {
                      <a
                        class="social-popover__link"
                        [href]="social.url"
                        [attr.aria-label]="social.label"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <img
                          class="social-popover__icon"
                          [src]="social.icon"
                          [alt]="social.label"
                        />
                      </a>
                    }
                  </div>
                }
              </div>
            } @else if (link.kind === 'internal') {
              <a
                class="hero__link"
                [class.hero__link--highlighted]="link.highlighted"
                [routerLink]="link.route"
              >
                {{ link.label }}
              </a>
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
    </div>
  }
</div>
```

#### `src/app/hero/hero.css`

```css
:host {
  /* Valori provvisori, da tarare con navbar e contenuti */
  --hero-padding-top: 4rem;
  --hero-content-gap: 2rem;
  --hero-text-color: #fff;
  --hero-prompt-color: #000;
  --hero-button-bg: #fff;
  --hero-button-color: #000;
  --hero-button-accent: #6fd44a;
  --hero-button-border: #000;
  --hero-button-shadow: #fff;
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
  font-family: var(--font-text);
  text-align: center;
  transform: translateX(-50%);
  transition-property: opacity;
}

/* Contenuti sotto il logo */
.hero__content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: clamp(2rem, 8dvh, 4rem);
  margin-top: var(--hero-content-gap);
  text-align: center;
  transition-property: opacity, visibility;
}

/* Gruppi di testo e pulsanti */
.hero__group {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: clamp(1.5rem, 6dvh, 3rem);
}

/* Testo secondario */
.hero__tagline {
  margin: 0;
  color: var(--hero-text-color);
  font-family: var(--font-text);
  font-size: 1.25rem;
  text-wrap: balance;
}

/* Testo principale */
.hero__group--primary .hero__tagline {
  font-size: clamp(1.5rem, 2vw, 2rem);
}

.hero__tagline strong {
  color: var(--hero-button-accent);
  font-weight: 700;
}

/* Collegamenti */
.hero__links {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  column-gap: clamp(1rem, 5vw, 4.5rem);
  row-gap: 1.5rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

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

.hero__link:hover,
.hero__link:focus-visible {
  opacity: 0.85;
}

/* Collegamenti temporaneamente disabilitati */
.hero__link[aria-disabled="true"] {
  opacity: 0.5;
  cursor: not-allowed;
}

/* Pulsanti interattivi */
button.hero__link {
  cursor: pointer;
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

/* Riferimento per il posizionamento della vignetta */
.hero__social {
  position: relative;
  display: inline-block;
}

/* Vignetta dei profili social */
.social-popover {
  position: absolute;
  z-index: 10;
  bottom: calc(100% + 1.25rem);
  left: 50%;
  translate: -50% 0;

  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 0.75rem;

  width: max-content;
  max-width: min(16rem, 45vw);
  padding: 0.75rem;

  background-color: #fff;
  border: 2px solid #000;
  border-radius: 12px 8px 14px 10px;
  box-shadow: 3px 4px 0 #fff;

  transform-origin: bottom center;
  animation: social-popover-enter 200ms ease-out;
}

/* Punta della vignetta */
.social-popover::after {
  content: '';
  position: absolute;
  top: 100%;
  left: 50%;
  width: 1rem;
  height: 1rem;
  background-color: #fff;
  border-right: 2px solid #000;
  border-bottom: 2px solid #000;
  transform: translate(-50%, -50%) rotate(45deg);
}

/* Collegamenti social */
.social-popover__link {
  display: grid;
  place-items: center;
  width: 2.75rem;
  height: 2.75rem;
  transition: scale 180ms ease-out;
}

.social-popover__link:hover,
.social-popover__link:focus-visible {
  scale: 1.15;
}

.social-popover__icon {
  display: block;
  width: 2.25rem;
  height: 2.25rem;
}

@keyframes social-popover-enter {
  from {
    opacity: 0;
    scale: 0.4;
  }

  to {
    opacity: 1;
    scale: 1;
  }
}

@media (prefers-reduced-motion: reduce) {
  .social-popover {
    animation: none;
  }

  .social-popover__link {
    transition: none;
  }
}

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

<a id="nav"></a>

## 06. Navbar, Contatti e freccia di ritorno

Il pulsante VT apre e chiude la navbar. Un click esterno chiude la barra e può anche agire sul contenuto sottostante. La selezione di una voce non forza la chiusura. La decisione su Esc per il menu resta aperta. L’ingresso da sinistra parte un secondo dopo l’intro. Il richiamo periodico usa la scala sull’immagine ogni 15 secondi. Il codice archiviato concentra lo zoom nell’ultimo 3% del ciclo, circa 0,45 s. L’alternativa al 94% e 97% durava circa 0,9 s. Il valore esatto usato localmente e il margine orizzontale del VT non sono stati riletti.

L’offset verticale del VT è di 0,25 rem. La posizione della freccia resta autonoma, con distanza sinistra passata da 0,25 a 0,75 rem. La larghezza della barra è al 100% salvo la home a due colonne.

| Rotta | Desktop | Fino a 768 px |
|---|---:|---:|
| `/` | 50% | 100% |
| `/map` | 100% | 100% |
| `/map/viterbo` | 100% | 100% |
| `/policy` e future pagine | 100% | 100% |

### Contatti

Il dialogo nativo `showModal()` è temporaneo. Espone `info@viterba.it` con `mailto:`. L’invio è gestito dal client di posta. Sono previsti pulsante ×, Esc e click sullo sfondo per chiudere. Il click sul pannello non si propaga. Il dialogo ripristina gli eventi del puntatore perché il suo host li disabilita. Non sono state aggiunte rotte, form o API. `contactEmail` in Navbar e `CONTACT_EMAIL` in Policy sono due valori separati da mantenere allineati.

#### `src/app/navbar/nav-links.ts`

```ts
import { SiteLink } from '../core/site-link';

export type NavLink = SiteLink | {
  kind: 'contact';
  label: string;
};

/** Voci della navbar, nell'ordine di visualizzazione */
export const NAV_LINKS: readonly NavLink[] = [
  { kind: 'contact', label: 'Contatti' },
  { kind: 'internal', label: 'Policy', route: '/policy' },
];
```

#### `src/app/navbar/navbar.ts`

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
  protected readonly contactEmail = 'info@viterba.it';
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

#### `src/app/navbar/navbar.html`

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
          @if (link.kind === 'contact') {
            <button
              type="button"
              class="navbar__link"
              aria-haspopup="dialog"
              (click)="contactDialog.showModal()"
            >
              {{ link.label }}
            </button>
          } @else if (link.kind === 'internal') {
            <a class="navbar__link" [routerLink]="link.route">{{ link.label }}</a>
          } @else {
            <a class="navbar__link" [href]="link.url">{{ link.label }}</a>
          }
        </li>
      }
    </ul>
  </div>
</nav>

<!-- Overlay contatti -->
<dialog
  #contactDialog
  class="contact-dialog"
  aria-labelledby="contact-title"
  (click)="contactDialog.close()"
>
  <div class="contact-dialog__panel" (click)="$event.stopPropagation()">
    <button
      type="button"
      class="contact-dialog__close"
      aria-label="Chiudi"
      (click)="contactDialog.close()"
    >
      ×
    </button>

    <h2 id="contact-title" class="contact-dialog__title">
      Contatti
    </h2>

    <a
      class="contact-dialog__email"
      [href]="'mailto:' + contactEmail"
    >
      {{ contactEmail }}
    </a>
  </div>
</dialog>
```

#### `src/app/navbar/navbar.css`

```css
:host {
  /* Valori provvisori, da tarare */
  --navbar-height: 4rem;
  --navbar-logo-offset-y: 0.25rem;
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
  width: var(--navbar-width, 100%);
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
  top: calc(50% + var(--navbar-logo-offset-y));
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

/* Uniforma i pulsanti alle altre voci della navbar */
button.navbar__link {
  padding: 0;
  border: 0;
  background: none;
  font: inherit;
  cursor: pointer;
}

/* Overlay contatti */
.contact-dialog {
  width: min(26rem, 100% - 3rem);
  padding: 0;
  border: 0;
  border-radius: 1rem;
  background-color: #111;
  color: #fff;
  text-align: center;
  pointer-events: auto;
}

.contact-dialog::backdrop {
  background-color: rgb(0 0 0 / 0.8);
}

.contact-dialog__panel {
  position: relative;
  padding: 3rem 1.5rem;
}

.contact-dialog__close {
  position: absolute;
  top: 0.75rem;
  right: 0.75rem;
  border: 0;
  background: none;
  color: inherit;
  font-size: 1.75rem;
  cursor: pointer;
}

.contact-dialog__title {
  margin: 0 0 1.5rem;
}

.contact-dialog__email {
  color: #6fd44a;
  font-size: 1.25rem;
  text-decoration: none;
}

.contact-dialog__email:hover,
.contact-dialog__email:focus-visible {
  text-decoration: underline;
}
```

#### `src/app/shared/back-link/back-link.ts`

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

#### `src/app/shared/back-link/back-link.html`

```html
<a class="back-link" [routerLink]="route()" [attr.aria-label]="label()">
  <span aria-hidden="true">←</span>
</a>
```

#### `src/app/shared/back-link/back-link.css`

```css
/* back-link.css */
:host {
  --back-button-top: 4.5rem;
  --back-button-left: 0.75rem;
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

<a id="media"></a>

## 07. Carosello e lightbox

- Media (foto e video) da un **file di dati locale** nel progetto, non dal backend. Perché: contenuti che cambiano di rado, nessuna dipendenza dal backend, passare al backend dopo significherebbe cambiare solo il servizio/dato e non il componente.
- Cambio slide **sia automatico sia manuale**: frecce ai lati su desktop, solo swipe su mobile, pallini come indicatori.
- Avanzamento automatico ogni **5 secondi**, scorrimento orizzontale, **loop infinito**. Dopo un cambio manuale l'avanzamento automatico continua dalla nuova slide.
- Le slide video usano lo stesso intervallo delle foto. I video partono in muto quando la slide è visibile e si fermano quando esce (i browser non permettono l'audio automatico).
- **Primo click** su una slide: ferma l'avanzamento automatico (il video continua). **Secondo click**: apre un **overlay a schermo intero** con il player (audio e controlli per i video), anche per le foto. **Alla chiusura dell'overlay lo scorrimento automatico riparte.**
- Dettagli della versione documentata — video in `loop`; i pallini fanno un salto netto senza scorrimento; per scorrere bene servono almeno 3 elementi (corretto il 12–15/12: con 3 c'era un bug, risolto; con 2 la direzione di entrata resta invertita); il carosello parte a intro finita, non durante; su mobile occupa una schermata intera (`--carousel-min-height`, tarabile).

Logica dello scorrimento: ogni slide ha una posizione circolare rispetto a quella corrente (`offsetFor`) e una `translateX` di conseguenza. Solo le slide che restano entro una posizione dalla vista scorrono con transizione; le altre si riposizionano senza transizione (fuori vista) per evitare che attraversino la vista. Con due soli elementi la direzione di entrata risulta invertita: servono almeno 3 elementi.

Chiusura overlay: pulsante, click sullo sfondo o tasto Esc. Z-index dell'overlay 200, sopra la navbar (100) e l'hero (1).

La correzione del salto con tre slide combinava `transition-property: none` di base e il controllo `isAnimated()`. Lo scorrimento verticale automatico dopo inattività è gestito da Home. Il carosello conserva la propria configurazione.

#### `src/app/media-carousel/media-carousel.config.ts`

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

#### `src/app/media-carousel/media-items.ts`

**Solo modello storico.** Questo è l’ultimo elenco contenuto nei dump, con esempi commentati. Non sostituire un elenco locale popolato con questo modello. Verificare nomi e URL effettivi. Se l’array è vuoto il template non crea `.carousel` e Home interrompe lo scorrimento automatico.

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

#### `src/app/media-carousel/media-carousel.ts`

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

#### `src/app/media-carousel/media-carousel.html`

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

#### `src/app/media-carousel/media-carousel.css`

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

#### `src/app/media-carousel/media-lightbox/media-lightbox.ts`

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

#### `src/app/media-carousel/media-lightbox/media-lightbox.html`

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

#### `src/app/media-carousel/media-lightbox/media-lightbox.css`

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

<a id="mappa"></a>

## 08. Mappa musicale, brani e componenti comuni

Due viste SVG locali mantengono utilizzabili su telefono i punti cittadini, molto più ravvicinati di Bolsena e Pitigliano. I quartieri e le frazioni sono punti. Le zone provinciali sono comuni interi. Nessun servizio cartografico viene chiamato a ogni apertura. Il comune di Viterbo mostra «ViterbA» al passaggio del mouse e apre la vista città. I due comuni legati a brani mostrano il titolo. I comuni privi di brano rimangono senza etichetta. Su touch si apre direttamente il contenuto. L’overlay riusa titolo, descrizione facoltativa e link esterni al brano e al testo.

`SongMap` legge il livello dalla rotta. Il collegamento `citySelected` è attivo dal 17 dicembre. Il contenitore con griglia e padding di 1 rem era stato introdotto per correggere la centratura verticale con il componente figlio alto `calc(100dvh - 10rem)`. Quel calcolo del figlio è stato successivamente sostituito dalla superficie fissa del contesto. Il contenitore comune conserva il font Kalam. Il tasto di chiusura lo eredita esplicitamente. Link e tooltip passano da 600 a 700.

#### `src/app/song-map/song-map.ts`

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

#### `src/app/song-map/song-map.html`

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

### Zone di Purino

I titoli e le posizioni seguenti sono quelli richiesti. Le coordinate scelte dall’utente su OpenStreetMap e gli URL sono nel codice subito sotto.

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

#### `src/app/song-map/song-zones.ts`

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

#### `src/app/song-map/song-overlay/song-overlay.ts`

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

#### `src/app/song-map/song-overlay/song-overlay.html`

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

#### `src/app/song-map/song-overlay/song-overlay.css`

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
  font-family: inherit;
  font-size: 1.75rem;
  cursor: pointer;
}

.song-overlay__link {
  display: inline-block;
  padding: 0.75rem 1.5rem;
  border-radius: 999px;
  background-color: #fff;
  color: #000;
  font-weight: 700;
  text-decoration: none;
}

.song-overlay__links {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.75rem;
}
```

#### `src/app/song-map/map-tooltip/map-tooltip.ts`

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

#### `src/app/song-map/map-tooltip/map-tooltip.html`

```html
<!-- map-tooltip.html -->
{{ hover().text }}
```

#### `src/app/song-map/map-tooltip/map-tooltip.css`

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
  font-weight: 700;
  white-space: nowrap;
  pointer-events: none;
}
```

<a id="provincia"></a>

## 09. Provincia e contesto geografico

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

### Componente provinciale

Il file dati importato in questo componente è incluso integralmente [in appendice](#tracciati). Gli altri tracciati appartengono allo sfondo decorativo senza eventi.

#### `src/app/song-map/province-map/province-map.ts`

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

#### `src/app/song-map/province-map/province-map.html`

```html
<svg
  class="province-map"
  [attr.viewBox]="viewBox"
  role="group"
  aria-label="Mappa della provincia di Viterbo"
>
  <!-- Contesto geografico non interattivo -->
  <use
    class="province-map__background"
    href="province-context.svg#context"
    aria-hidden="true"
  />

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

<a id="citta"></a>

## 10. Viterbo città · vista, gesti e dati OSM

### Scelte e correzioni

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

Il contenuto strade/mura/punti deve rimanere dentro l'SVG. L'utente ha chiesto conferma esplicita, dopo aver rimosso soltanto i tag g: eliminare anche defs/clipPath. Nessun gruppo di trasformazione è necessario. Attribuzione fuori dal contenitore viewport, ma dentro il componente.

Palette approvata dall'utente come «stile ViterbA». I valori esadecimali e gli spessori specifici sono stati proposti dall'assistente, da tarare se l'utente lo desidera. Verde acceso riservato ai punti interattivi. La rete stradale usa `vector-effect: non-scaling-stroke` così gli spessori rimangono inalterati con lo zoom; i punti invece si ingrandiscono. Nessuna modifica alla mappa provinciale per uniformarne la palette in questa sessione.

#### `src/app/song-map/city-map/city-map.ts`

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

#### `src/app/song-map/city-map/city-map.html`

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

#### `src/app/song-map/city-map/city-map.css`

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

### Estrazioni OpenStreetMap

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

### Proiezione e file generato

Proiezione locale equirettangolare con correzione della longitudine mediante il coseno della latitudine media; bounding box immutato:

- sud 42.370, ovest 12.055, nord 42.450, est 12.130;
- `CITY_WIDTH = 1000`, `CITY_HEIGHT = 1445`;
- `CITY_VIEW_BOX = '0 0 1000 1445'` rimane esportato per compatibilità, ma la vista ora calcola il proprio viewBox;
- `CITY_WIDTH` e `CITY_HEIGHT` devono essere esportate (lo erano nella seconda consegna);
- `projectCityPoint()` è riutilizzata per punti dei brani e centro geografico.

### Ricostruzione di `src/app/song-map/city-map.data.ts`

Conservare il file generato da **217.251 byte** e i due export originari. La prima versione da 52.362 byte aveva una rete stradale meno completa. L’archivio del 17 dicembre riportava intestazione e procedura, senza gli array completi. Qui l’intestazione compare una sola volta nella stringa `header` dello script, insieme a `projectCityPoint`. Il codice scrive `CITY_ROADS` con le strade originarie seguite dalle nuove e `CITY_WALLS` con i 132 tracciati delle mura. I punti consecutivi identici sono eliminati e le coordinate arrotondate a un decimale. La stessa proiezione deve restare condivisa tra geometrie e punti musicali. Le query eseguite in un secondo momento possono restituire dati diversi da quelli di dicembre.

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

<a id="policy"></a>

## 11. Policy, riscontri in produzione e riferimenti

Gli elementi seguenti conservano lo stato osservato e il testo proposto nella conversazione precedente. La nuova sessione ha riguardato il frontend. Non risulta una nuova approvazione o verifica della Policy.

### Riscontri della sessione del 22 dicembre

- [Policy pubblicata](https://viterba.it/policy) — indicati Andrea Mirto, `info@viterba.it` e link `mailto:info@viterba.it`. Data visualizzata **16 dicembre 2026**. Confermati i crediti ISTAT con link CC BY 4.0 e la sezione OpenStreetMap con link al copyright. Sono quindi risolti i dubbi del dump precedente sull’effettiva pubblicazione dell’indirizzo e dei crediti OSM.
- [Mappa cittadina](https://viterba.it/map/viterbo) — osservata la dicitura © OpenStreetMap contributors con link al copyright. Il ritorno alla provincia conduce a [`/map`](https://viterba.it/map).
- [Home pubblicata](https://viterba.it/) — al momento della verifica riportava ancora la precedente frase unica e le voci Ascolta, Merch disattivato, Esplora la mappa. Social non era presente e Contatti puntava ancora a `#`. Non usare questa osservazione per dedurre che le modifiche locali siano state perse. Anche la provincia online mostrava l’ingombro precedente.
- La Policy pubblicata conteneva ancora la frase «Il sito non usa cookie di profilazione né strumenti di analisi delle visite». La parte relativa all’assenza di analytics è incompatibile con la configurazione vista nella schermata di Cloudflare.

### Cloudflare e cookie

| Evidenza | Risultato e limiti |
|---|---|
| Pannello Cloudflare → Web Analytics → Manage viterba.it → General → Real User Measurements (RUM) | Nello screenshot dell’utente era selezionato `Enable, excluding visitor data in the EU (EEA, GB, CH)`. Non è stato richiesto né eseguito alcun cambio di impostazione. |
| Esclusione geografica | Esclusa l’iniezione automatica dello script RUM per Spazio economico europeo, Regno Unito e Svizzera. L’Italia rientra nell’esclusione. Fuori da queste aree il servizio è abilitato. Le statistiche dell’infrastruttura Cloudflare sono distinte dal beacon eseguito nel browser. |
| Diagnostica discussa | In DevTools → Network i riferimenti del beacon sono `static.cloudflareinsights.com/beacon.min.js` e `/cdn-cgi/rum`. In questa sessione non è stata prodotta una traccia di rete completa. |
| DevTools → Application → Cookies → `https://viterba.it` | Nello screenshot dell’utente era visibile solo `cf_clearance`. Risultavano HttpOnly, Secure e SameSite=None. La scadenza era tagliata a «2027-…». Non si può ricavare una durata esatta. Per riservatezza il valore del cookie e lo screenshot non sono inclusi. |
| Finalità di `cf_clearance` | Cookie di sicurezza che memorizza l’esito di verifiche anti-bot. Non attribuirlo a Web Analytics. Quest’ultimo dichiara di non usare cookie, localStorage o fingerprinting per le metriche. |
| Consenso | Per il solo cookie strettamente tecnico rilevato si è indicata l’informativa senza banner di consenso. Nessun banner implementato. Un’unica sessione non esclude altri cookie o strumenti di tracciamento in condizioni differenti. |
| Conservazione | Il pannello Web Analytics permette di consultare i sei mesi precedenti. Questa finestra di consultazione non dimostra i tempi di cancellazione di tutti i log. La durata di `cf_clearance` e la conservazione dei log e della posta rimangono da precisare. |

#### `src/app/policy/policy.ts`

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

#### `src/app/policy/policy.html`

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

#### `src/app/policy/policy.css`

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

#### `src/app/policy/policy-content.ts`

**Bozza del 22 dicembre 2026.** Il testo integrale seguente è l’ultima proposta. La data resta quella della proposta. La copia locale e il deploy restano da accertare. La pagina osservata in precedenza riportava il 16 dicembre. La bozza non certifica la conformità e non sostituisce le verifiche del titolare.

```ts
export interface PolicySection {
  title: string;
  paragraphs: readonly string[];
  link?: { label: string; url: string };
}

/** Contatti del titolare */
const CONTACT_EMAIL = 'info@viterba.it';

/** Sezioni della pagina policy, nell'ordine di visualizzazione */
export const POLICY_SECTIONS: readonly PolicySection[] = [
  {
    title: 'Titolare del trattamento',
    paragraphs: [
      `Il titolare del trattamento dei dati personali è Andrea Mirto, contattabile all’indirizzo ${CONTACT_EMAIL}.`,
      'Ultimo aggiornamento: 22 dicembre 2026.',
    ],
    link: {
      label: 'Scrivi al titolare',
      url: `mailto:${CONTACT_EMAIL}`,
    },
  },
  {
    title: 'Dati di navigazione',
    paragraphs: [
      'Durante la navigazione vengono trattati dati tecnici quali indirizzo IP, tipo di browser, dispositivo utilizzato, pagine richieste, data e ora di accesso.',
      'Questi dati sono necessari per garantire il funzionamento, la disponibilità e la sicurezza del sito, nonché per prevenire abusi e accessi automatizzati dannosi.',
      'La base giuridica del trattamento è il legittimo interesse del titolare a garantire il corretto funzionamento e la sicurezza del sito, ai sensi dell’art. 6, par. 1, lett. f del GDPR.',
    ],
  },
  {
    title: 'Contatti via email',
    paragraphs: [
      'L’invio volontario di un messaggio di posta elettronica comporta il trattamento dell’indirizzo email del mittente e delle informazioni contenute nella comunicazione.',
      'I dati sono utilizzati per rispondere alle richieste ricevute e gestire le relative comunicazioni.',
      'Il conferimento dei dati è facoltativo, ma la loro mancata comunicazione può impedire di fornire una risposta.',
      'La base giuridica è il legittimo interesse del titolare a gestire le comunicazioni ricevute, ai sensi dell’art. 6, par. 1, lett. f del GDPR, oppure l’esecuzione di misure precontrattuali richieste dall’interessato, ove applicabile, ai sensi della lett. b del medesimo articolo.',
    ],
  },
  {
    title: 'Cookie tecnici',
    paragraphs: [
      'Il sito utilizza cookie tecnici necessari al funzionamento e alla sicurezza dei servizi.',
      'In particolare, Cloudflare può installare il cookie cf_clearance per memorizzare l’esito delle verifiche di sicurezza e distinguere il traffico legittimo da quello automatizzato potenzialmente dannoso.',
      'La durata del cookie dipende dalle impostazioni di sicurezza applicate da Cloudflare.',
      'Il sito non utilizza cookie di profilazione pubblicitaria.',
      'È possibile eliminare o bloccare i cookie attraverso le impostazioni del browser. La disattivazione dei cookie tecnici potrebbe compromettere il corretto funzionamento del sito.',
    ],
    link: {
      label: 'Informazioni sui cookie di Cloudflare',
      url: 'https://developers.cloudflare.com/fundamentals/reference/policies-compliances/cloudflare-cookies/',
    },
  },
  {
    title: 'Statistiche e prestazioni',
    paragraphs: [
      'Il sito utilizza Cloudflare Web Analytics per raccogliere statistiche sulle visite e sulle prestazioni delle pagine.',
      'Il servizio è configurato per escludere dalla raccolta tramite script i visitatori dello Spazio economico europeo, del Regno Unito e della Svizzera.',
      'Cloudflare Web Analytics non utilizza cookie, localStorage o tecniche di fingerprinting per raccogliere queste statistiche.',
      'Cloudflare può inoltre elaborare statistiche sul traffico a livello della propria infrastruttura.',
      'Il trattamento degli eventuali dati personali è basato sul legittimo interesse del titolare a monitorare e migliorare le prestazioni del sito, ai sensi dell’art. 6, par. 1, lett. f del GDPR.',
    ],
    link: {
      label: 'Cloudflare Web Analytics',
      url: 'https://www.cloudflare.com/web-analytics/',
    },
  },
  {
    title: 'Destinatari dei dati',
    paragraphs: [
      'Il sito è ospitato tramite i servizi di Cloudflare, Inc., utilizzati per la distribuzione dei contenuti, la gestione del traffico e la sicurezza.',
      `Le comunicazioni inviate a ${CONTACT_EMAIL} vengono inoltrate tramite Cloudflare Email Routing a una casella Gmail gestita da Google.`,
      'I dati personali possono essere trattati dai fornitori dei servizi tecnici nella misura necessaria allo svolgimento delle rispettive attività.',
    ],
    link: {
      label: 'Informativa sulla privacy di Cloudflare',
      url: 'https://www.cloudflare.com/privacypolicy/',
    },
  },
  {
    title: 'Trasferimento dei dati',
    paragraphs: [
      'L’utilizzo dei servizi di Cloudflare e Google può comportare il trasferimento di dati personali verso Paesi esterni allo Spazio economico europeo, inclusi gli Stati Uniti.',
      'I trasferimenti avvengono, ove applicabile, sulla base di decisioni di adeguatezza della Commissione europea, incluso l’EU-U.S. Data Privacy Framework per i soggetti aderenti, oppure mediante clausole contrattuali standard e ulteriori garanzie previste dal GDPR.',
      'È possibile richiedere al titolare maggiori informazioni sulle garanzie applicabili e sulle modalità per ottenerne una copia.',
    ],
    link: {
      label: 'Informazioni sui trasferimenti di dati di Google',
      url: 'https://policies.google.com/privacy/frameworks?hl=it',
    },
  },
  {
    title: 'Conservazione dei dati',
    paragraphs: [
      'I dati tecnici sono conservati per il tempo necessario al funzionamento del servizio, alla prevenzione degli abusi e alla gestione di eventuali incidenti di sicurezza, secondo le modalità dei servizi utilizzati.',
      'Le statistiche di Cloudflare Web Analytics sono consultabili per i sei mesi precedenti.',
      'Le comunicazioni email vengono conservate per il tempo necessario a gestire la richiesta e le eventuali comunicazioni successive, fatti salvi gli obblighi di legge e le esigenze di tutela dei diritti.',
    ],
  },
  {
    title: 'Collegamenti esterni',
    paragraphs: [
      'Il sito contiene collegamenti a piattaforme e servizi esterni, tra cui Instagram, TikTok, Linktree, DistroKid e Genius.',
      'Le icone dei social network sono ospitate localmente e non comportano il caricamento automatico di contenuti dalle rispettive piattaforme.',
      'Accedendo ai collegamenti esterni, l’utente è soggetto alle informative sulla privacy e alle politiche sui cookie dei rispettivi servizi.',
    ],
  },
  {
    title: 'Diritti dell’interessato',
    paragraphs: [
      'Nei casi previsti dal GDPR, puoi richiedere l’accesso ai tuoi dati personali, la rettifica, la cancellazione, la limitazione del trattamento e la portabilità dei dati.',
      `Puoi esercitare i tuoi diritti scrivendo a ${CONTACT_EMAIL}.`,
      'Hai inoltre il diritto di presentare un reclamo al Garante per la protezione dei dati personali.',
    ],
    link: {
      label: 'Garante per la protezione dei dati personali',
      url: 'https://www.garanteprivacy.it/',
    },
  },
  {
    title: 'Diritto di opposizione',
    paragraphs: [
      'Hai il diritto di opporti in qualsiasi momento, per motivi connessi alla tua situazione particolare, ai trattamenti basati sul legittimo interesse del titolare.',
      'Il titolare si asterrà dal trattare ulteriormente i dati, salvo che dimostri l’esistenza di motivi legittimi cogenti prevalenti oppure la necessità di accertare, esercitare o difendere un diritto in sede giudiziaria.',
    ],
  },
  {
    title: 'Crediti della mappa provinciale',
    paragraphs: [
      'Confini comunali elaborati graficamente a partire dai dati ISTAT relativi ai confini amministrativi al 1° gennaio 2026, ottenuti tramite il progetto openpolis/geojson-italy e distribuiti con licenza Creative Commons Attribution 4.0.',
    ],
    link: {
      label: 'Licenza CC BY 4.0',
      url: 'https://creativecommons.org/licenses/by/4.0/deed.it',
    },
  },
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
];
```

### Motivazioni e questioni aperte della bozza

- La sezione Contatti distingue la gestione delle richieste ordinarie dalle eventuali misure precontrattuali richieste dall’interessato. Sono state esplicitate la facoltatività dell’invio e la conseguenza di non comunicare i dati necessari alla risposta.
- Il legittimo interesse è una base proposta. Il titolare deve valutare e documentare il bilanciamento per i trattamenti a cui intende applicarla. La sezione autonoma sul diritto di opposizione è stata aggiunta in riferimento all’art. 21 GDPR. La portabilità è indicata nei casi previsti.
- Distinti i fornitori tecnici, l’inoltro della posta verso Gmail e le garanzie applicabili ai trasferimenti. Occorre verificare le condizioni effettive dei servizi utilizzati. Non è stato svolto un esame dei contratti dell’account.
- Non confondere la durata osservabile del cookie con la finestra di validità di una singola verifica di sicurezza. Per una verifica successiva basta la colonna di scadenza, oscurando il valore. Verificare anche la conservazione dei log e la gestione effettiva delle email.
- La bozza comprende il testo previsto per le icone Social ospitate localmente. Ricontrollare la corrispondenza tra quanto dichiarato e il sito quando si pubblicano le modifiche. Riesaminare l’informativa se si introducono servizi esterni, embed, nuovi sistemi di analisi, merchandising attivo, backend o ulteriori trattamenti.

### Riferimenti consultati nella sessione del 22 dicembre

- [Garante · FAQ sui cookie](https://www.garanteprivacy.it/faq/cookie) e [Linee guida sui cookie e altri strumenti di tracciamento](https://www.garanteprivacy.it/home/docweb/-/docweb-display/docweb/9677876).
- [Garante · Principi fondamentali del trattamento](https://www.garanteprivacy.it/home/principi-fondamentali-del-trattamento) e [Regolamento UE 2016/679](https://eur-lex.europa.eu/legal-content/IT/TXT/?uri=CELEX:32016R0679), in particolare artt. 6, 13, 20 e 21.
- [Cloudflare · Gestione di Web Analytics](https://developers.cloudflare.com/web-analytics/get-started/), [origine e raccolta dei dati](https://developers.cloudflare.com/web-analytics/data-metrics/data-origin-and-collection/), [FAQ](https://developers.cloudflare.com/web-analytics/faq/) e [informazioni sulle metriche](https://www.cloudflare.com/web-analytics/).
- [Cloudflare · Cookie](https://developers.cloudflare.com/fundamentals/reference/policies-compliances/cloudflare-cookies/) e [Challenge Passage](https://developers.cloudflare.com/cloudflare-challenges/challenge-types/challenge-pages/challenge-passage/).
- [Cloudflare · Data Processing Addendum](https://www.cloudflare.com/cloudflare-customer-dpa/) e [Google · Trasferimento dei dati](https://policies.google.com/privacy/frameworks?hl=it).
- [GeoJSON Italy · Licenza e attribuzione](https://github.com/openpolis/geojson-italy#license-and-attribution), [OpenStreetMap · Copyright](https://www.openstreetmap.org/copyright) e [OSMF · Attribuzione per mappe interattive](https://osmfoundation.org/wiki/Licence/Attribution_Guidelines#Interactive_maps).

<a id="link"></a>

## 12. Collegamenti esterni e ipotesi sospese

Il progetto iniziale di sostituire Linktree con una pagina interna dopo il primo deploy è stato rinviato. Gli esiti tecnici seguenti appartengono alla verifica del 17 dicembre.

### Comportamento desiderato

L'assistente aveva proposto una pagina interna `/listen` con logo/copertina e lista link Spotify, Apple Music e altri. L'utente ha risposto di no, preferendo che tutti i link esterni aprissero un overlay prima della navigazione.

È stato inizialmente proposto un `ExternalLinkOverlay` condiviso e una direttiva Angular, per confermare l'uscita in nuova scheda. L'utente ha chiarito con selezione esplicita di testo che desidera **visualizzare direttamente il sito esterno dentro l'overlay**, non un popup di conferma. Modalità ipotizzata: iframe a tutto schermo, X per tornare a ViterbA; embed ufficiale se disponibile, apertura nuova scheda per i servizi incompatibili.

Perché non basta un iframe generico: il sito terzo può vietarne il caricamento con header `X-Frame-Options: SAMEORIGIN` oppure `Content-Security-Policy: frame-ancestors`. Il browser applica questa protezione; non aggirarla dal frontend. Non ricorrere a proxy per rimuovere limitazioni. Anche l'evento load su un iframe non garantisce che una pagina terza sia stata renderizzata con successo.

Fonti tecniche della verifica del 17 dicembre

- https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/frame-ancestors
- https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/X-Frame-Options
- https://developer.spotify.com/business/documentation/embeds
- https://support.distrokid.com/hc/en-us/articles/360013647913-What-Is-HyperFollow

### Verifica del 17 dicembre 2026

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

### Stato finale e limiti

Per ora lasciare i link attuali così come sono. Nessun iframe, nessun servizio, direttiva o componente ExternalLinkOverlay è stato generato. Non è stato implementato neppure l'overlay di conferma dell'uscita. Nessun proxy o estrazione di pagine terze. Nessuna pagina `/listen` creata. Se la questione viene ripresa, chiedere prima che UX vuole ottenere tenendo conto dei blocchi. Valutare anche le conseguenze per privacy/cookie di embed di terze parti e aggiornare la policy secondo le scelte e i dati effettivi; non attivare servizi terzi di propria iniziativa.

<a id="todo"></a>

## 13. Verifiche e TODO

### Ripresa immediata

- [ ] Acquisire l’esito di `ng build` e di `npx wrangler deploy`. Nel caso in cui il deploy sia già stato eseguito, verificare prima la versione pubblicata. Non presupporre che serva ripeterlo.
- [ ] Esaminare il warning di `hero.css`. Cercare regole ripetute o superate e valutare separatamente il budget di Angular. Non è stato deciso un nuovo limite.
- [ ] Aprire [home](https://viterba.it/), [provincia](https://viterba.it/map), [città](https://viterba.it/map/viterbo) e [Policy](https://viterba.it/policy) anche come URL diretti. Verificare che il fallback SPA salti l’intro nelle pagine interne, che la freccia e il tasto indietro funzionino e che la navbar abbia la larghezza prevista.
- [ ] Controllare che il server restituisca l’SVG reale per `/province-context.svg`, inclusa la destinazione `#context`. Verificare continuità del perimetro, mare, gerarchia di confini, zoom browser al 100% e al 400% su Edge e uso mobile. Valutare a parte l’ingombro di VT e freccia agli ingrandimenti elevati.
- [ ] Solo dopo la verifica della versione attiva, controllare i riferimenti e l’eventuale eliminazione dei vecchi generatori `background` e `layers` e dei rispettivi SVG. Tenere il generatore Context, l’SVG finale e i dati in primo piano.

### Home, navigazione e media

- [ ] Monitorare la GIF iniziale su dispositivi diversi e dopo ricarica. Se si ripete, verificare file richiesto, precaricamento, tempi, scambio col PNG e trasformazione del logo. Controllare anche l’eventuale flash di contenuti durante il refresh.
- [ ] Verificare i file TTF, i pesi di Kalam, Knewave, favicon, titolo e licenze dei font. Confermare la resa dello stile adesivo. Non estendere i font ad altre parti senza decisione dell’utente.
- [ ] Controllare l’ultima spaziatura dell’hero su desktop basso, schermo alto, layout a 768 px e sotto. Mantenere centratura mobile e margine dal carosello. Tarare all’occorrenza `--hero-padding-top`, `--hero-content-gap`, `--logo-width`, `--carousel-min-height`, `contentRevealDurationMs` e tempi della navbar.
- [ ] Provare con contenuti reali lo scorrimento verticale dopo 30 secondi e l’arrivo in 3 secondi. Controllare interruzione, mancata ripetizione, schermo nascosto, menu e dialoghi aperti, cambio orientamento e ritorno alla home.
- [ ] Verificare la vignetta Social online, i due SVG, le licenze, click e focus esterno ed Esc. Verificare Contatti, invocazione di `mailto:`, chiusura e ripristino dello scroll. Decidere se cambiare Esc, propagazione del click esterno e permanenza del menu dopo la selezione.
- [ ] Verificare la lista reale in `media-items.ts`, i percorsi e l’assenza di riferimenti al video rimosso o a placeholder. Comprimere e caricare i media. Decidere tra R2 e file locali. Verificare swipe, riproduzione, pausa, audio nel lightbox e ripresa. Correggere la direzione invertita se si usano due sole slide.
- [ ] Quando arriverà l’animazione definitiva, preparare i nuovi PNG sulla stessa tela, ricontrollare nitidezza e trasparenza, sincronizzare lo sfondo e ritarare tutte le temporizzazioni.
- [ ] Ascolta resta su Linktree finché non si decide come trattare le piattaforme. Nessuna implementazione automatica di `/listen` o iframe. Riattivare Merch soltanto con una destinazione reale.

### Mappe e canzoni

- [ ] Verificare la versione da 217.251 byte di `city-map.data.ts` e conservare entrambi i GeoJSON. Provare centratura iniziale sulle mura, resize, rotazione, zoom intorno al cursore, pinch e trascinamento entro i limiti.
- [ ] Verificare titolo al passaggio del mouse, tap e attivazione da tastiera, focus visibile, apertura dei pannelli corretti e assenza di aperture accidentali dopo drag o pinch. Mantenere la dimensione dei punti in coordinate SVG come approvato.
- [ ] Aggiungere i link di ascolto per Riello, Ponte di Cetti, VT terme, Carmine e Valle Faul. Per `? RMX` mancano sia ascolto sia testo. Descrizioni `info` opzionali.
- [ ] Valutare l’aggiunta del lago di Bolsena da un dato idrografico separato. I confini comunali comprendono l’acqua e lo sfondo del mare non risolve questo punto.

### Policy, asset e infrastruttura

- [ ] Verificare il recepimento della bozza del 22 dicembre. La frase pubblica osservata sull’assenza di strumenti di analisi era incompatibile con la configurazione vista. Confermare basi giuridiche, conservazione di log ed email, fornitori, trasferimenti e durata del cookie senza esporne il valore.
- [ ] Al deploy ricontrollare informative e attribuzioni, in particolare dopo cambi a media, R2, embed, analytics, merchandising, moduli o backend. L’indirizzo e i crediti OSM/ISTAT risultavano già pubblicati il 22.
- [ ] Valutare `www.viterba.it` se desiderato. Verificare lo stato del repository annidato in `fe/ng` e degli spec Angular generati. Adeguare o eliminare quelli non pertinenti dopo la decisione dell’utente.
- [ ] Definire le responsabilità del backend prima di decidere hosting Java 21 e MySQL, API, CORS, environment, gestione segreti e attivazione della sicurezza.

### Materiale da conservare a parte

Il codice riportato qui permette di recuperare le decisioni e i componenti documentati. Per una build riproducibile servono anche il progetto locale con configurazione Angular e dipendenze, gli asset originali, i media e l’elenco aggiornato, il file dati cittadino o gli export OSM del 16 dicembre e il contesto generato a partire dal GeoJSON nazionale. Le schermate di riferimento sono descritte nel testo. Gli asset binari non sono incorporati nel Markdown.

<a id="tracciati"></a>

## Appendice · Dati della provincia

### Provenienza e procedura originale

I dati applicativi usano `TownShape`, `PROVINCE_VIEW_BOX` e `PROVINCE_TOWNS`. Fonte originaria ISTAT, 1° gennaio 2026, CC BY, progetto openpolis/geojson-italy. La prima estrazione comprendeva `limits_P_56_municipalities.geojson` e il solo comune di Pitigliano da `limits_P_53_municipalities.geojson`. Il seguente script Python è conservato nella forma storica, inclusi URL e ramo usati allora. Il repository è stato successivamente indicato come guglielmo/geojson-italy. Per ripristinare la geometria di questa sessione usare la copia integrale più sotto. Il generatore Node.js della sezione 09 svolge un lavoro distinto sullo sfondo.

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

#### `src/app/song-map/province-map.data.ts`

Contenuto dell’allegato utente riportato una sola volta. Interruzioni di riga normalizzate in LF. Conservare tutti i 61 tracciati. Non sono stati aggiunti comuni interattivi in questa sessione.

```ts
// File generato dai confini ISTAT al 1/1/2026 (openpolis/geojson-italy, CC BY): non modificare a mano

export interface TownShape {
  name: string;
  path: string;
}

export const PROVINCE_VIEW_BOX = '0 0 1000 880';

export const PROVINCE_TOWNS: readonly TownShape[] = [
  { name: 'Acquapendente', path: 'M340.8 48.2L343.3 42L344.1 38.6L344.1 36.8L343 32.6L342.9 32.4L342.8 32L342.8 30L343.3 28.8L343.3 28.6L344.1 27.8L344.3 27.7L344.9 27.3L351 24.5L354.9 24.4L360.9 22.7L369.3 16.3L374.2 10L383 11.4L387.1 12.6L392.9 13.6L411 13.5L412.9 14.3L414.2 14.7L416.2 14.5L417 14.3L417.3 14.2L417.4 14.2L417.8 13.7L421.6 16.5L426 16.8L427.5 20.1L428 27.1L429.6 35.9L429.9 36.6L430.1 37.2L431.2 39.1L434.3 43.7L435 44.5L440.2 57.9L445.6 76.9L447.5 80.5L447.7 80.7L448.2 81.3L448.5 81.6L449.7 82.7L451.1 83.6L452.8 84.1L462.9 86.1L467.8 86.5L477.9 92.5L478.4 93.4L479.6 95.4L480.9 96.5L482.3 97.6L483.2 98L492.9 100.3L493.8 100.5L495.2 100.8L494.9 107.6L494.1 117.1L488.3 128.7L486.5 132.9L485.8 133.9L477.9 146L470.1 148L467.4 147L464 149.6L458.5 158.7L450 165.3L448.2 171.3L446.5 175.1L440.9 175L436.4 174.2L434.4 173.6L431.7 174.5L427.5 175.8L420.3 178.6L417.4 180.1L416.5 179.2L415.7 178.1L415.2 177.6L415.2 176.5L415.1 174.3L413.1 173.7L403.6 172L403 172.2L399.2 173.8L387.2 174.6L379.6 176.8L370.2 180.4L367.1 180.8L361.9 178.8L353.8 172.8L353.2 172.3L352.4 171.3L348.8 166.6L346.1 162.6L345.8 160.5L344.7 156.7L340 145.4L339.1 143.9L338.6 143.5L338.8 142.1L342.2 136.8L348.1 127.7L348.3 127.2L348.6 126L348.6 125.6L348.7 125.1L348.6 124.6L348.3 124.3L347.9 124.2L347.9 123.4L348.1 123L348.5 122.6L352.1 120.9L353.8 120.6L357.1 120L360.4 120.3L361.6 119.8L366.4 117.3L368 116.4L369.3 115.7L370.3 115.1L372.2 113.8L372.8 113.2L373 113L373.7 112.3L373.7 112L373.7 111.9L372.4 104.5L371.3 91.1L371.3 89L371.2 87L371.2 86.9L371.4 85.7L371.4 85.6L371.8 84.4L372.1 77.7L367.7 61.1L364.5 50.4L361.9 45L361.6 44.5L360.8 44.1L355.2 42.2L354.6 42L353.8 41.9L352.9 41.9L351.4 42.1L349.4 42.5L347.3 43.4L347.1 43.6L346.9 43.8L346.7 44.3L346.1 45.5L340.8 48.2Z' },
  { name: 'Arlena di Castro', path: 'M365.6 455.4L368.6 466.9L372.8 478.7L373.1 479.3L373.2 480.3L372.6 483.4L370.1 490.6L367.4 494.8L366.7 495.4L362.4 498.5L354.7 503.7L348.5 506.9L345.6 507.6L342.8 508.8L337.2 511.7L335.4 515.6L326.4 519.2L323.5 518.1L321 517.5L317.2 516.7L316.5 516.6L311.9 516.7L305.5 516.9L306 515.2L309.8 505.3L311.7 501.4L312.3 500.4L312.4 500.3L313.5 499.9L314.8 500L323.9 493.3L330.7 481.8L331.2 480.7L333.3 476.3L333.7 475.3L333.5 474.3L332.9 472.8L333.3 463.3L335.7 450.5L335.2 446.2L348.8 439.7L348.5 442.4L348.5 443L349.4 446L349.5 446.3L349.7 446.6L350.1 447.1L350.5 447.2L350.8 447.3L351.1 446.9L351.1 446.8L351.1 446.7L351.2 446.2L351.2 445.8L351.5 444.6L351.6 444L351.8 443.3L351.8 443.1L352 442.5L353.1 441.3L354.1 440.4L361.5 441.8L362.1 441.9L362.6 442.2L363 442.5L363.1 442.9L362.4 445.5L362.2 446.8L362 449.6L363.6 453.2L365.6 455.4Z' },
  { name: 'Bagnoregio', path: 'M541.5 251.5L541.7 251.5L542 251.4L542.2 251.3L542.8 250.9L543.5 250.5L543.7 250.4L545.5 248.6L547.8 246.3L549.3 245L550.1 244.6L550.4 244.4L550.9 244.4L551 244.4L551.5 244.3L551.8 244.3L558.1 243.8L558.9 245.9L564.3 252L567.2 250.5L570.7 249.9L576 249.4L576.5 249.4L577.6 249.4L580 249.6L593.5 251L595.9 260.7L595.8 261.4L595.9 261.9L596.4 262.6L597.4 263.6L598.1 264.3L599.7 265.4L603.7 266.2L605.1 266.4L627.2 264.6L632.2 264.2L636.2 262L639.1 261.1L641.7 260.6L649.8 259L657.5 259.4L658.6 260.8L658.8 261.2L659.1 262L661.5 264.2L665.3 266.5L670.8 269.2L675.4 269.9L675.4 273.7L675.9 281.7L670.4 286.8L665.2 291L652.9 303.5L653.5 305.6L658.9 311.9L660.8 313.7L661.6 314.3L666.4 314.8L668.8 314.5L669.1 314.6L669.6 314.8L670.3 315.1L670.7 315.4L672.3 316.8L672.3 317.9L670.1 330.1L668.4 334.2L663.2 332.2L659.3 330.1L654.9 328.9L653.8 328.9L653.4 330.3L646.1 326.7L635.7 326.5L634.1 325.1L628.8 322.4L628.4 322.2L628.2 322.1L625.8 321.8L624.1 322.3L616.3 322.9L597.2 324L592 324.8L588.3 324.7L575.2 321.4L563.1 321.6L563 322L562.7 323L562.6 326.8L562.1 328.8L559.1 327.5L551.9 322.6L551.6 322.1L544.5 319L542.9 319.8L542 320.1L535 319.8L534.8 319.7L534.7 319.6L534.1 319.2L533.8 319L531.4 316L531.3 314L531.3 311.5L530.3 309.4L528.8 306.3L526.9 303.9L526.3 303.8L523 305.7L524 302L527.4 288.7L527.5 287.3L528.2 281.5L531.6 275.2L533.1 274.1L534.6 273.3L536.3 272.8L536.7 272.9L536.9 272.9L537 273L537.2 273L537.7 272.7L538 272L538 271.9L541.5 251.5Z' },
  { name: 'Barbarano Romano', path: 'M612.8 704.5L618.9 706.1L621.8 710L624.2 720.8L624.7 726.1L624 731.1L622.7 735.4L623.1 739L623.4 741.3L620.6 746L614.4 753.7L611.6 758.4L608.5 764.3L607.4 767.1L605.5 773L601.2 773L601.2 772L601.2 770.6L600.8 769.2L599.4 766.6L599.2 766.2L598.7 765.4L598.5 765.1L598.3 764.8L597.8 764.2L596.3 762.1L595.3 761.3L592.9 760.7L592.1 760.8L589.9 761.9L576.7 770.6L575.6 772.2L574.3 776.1L574 777.9L573.8 778.7L573.8 778.9L573.8 779.4L574 780.1L574.4 782.1L574.6 783.9L574.3 784.2L572.9 784.3L569.2 784.4L567.5 784L567.2 784L566 783.6L560.2 783.2L559.4 783.6L557.6 783.9L557.3 783.7L552.2 779.4L541.1 769.9L540.1 769.6L536.2 766.9L536.2 765L536.7 756.1L542.3 744.3L546.8 737.2L551.3 730.2L551.7 729.6L552.2 728.8L553.8 727L555.1 725.7L560.7 726.1L561.7 726.7L562.5 726.9L564.4 727.4L564.5 727.4L565.5 727.3L566.4 726.8L567.1 726.1L567.7 725.1L568.1 724.3L570.1 717.2L570.7 715.1L571.9 709.6L572.2 708.2L572.6 707.6L573.4 707.4L576 706.5L576.1 706.4L576.9 706.1L580.1 704.6L582.6 703.4L584.9 702.8L589.4 701.7L590.3 701.7L592 702L592.4 702L592.8 702.1L593.6 702.4L594.8 702.9L595.9 703.3L597.4 704L597.9 704.2L607.5 704.7L612.8 704.5Z' },
  { name: 'Bassano Romano', path: 'M679.7 758.8L680.8 759.6L683.8 761L687.8 761.9L692 762.6L697.5 763.6L707 766.4L709.4 768.1L711.2 770.1L710.3 772L709.3 776.7L708.5 780.5L708.5 781.1L708.7 785.7L709.7 788.4L711.7 794.1L713.3 798.6L713.5 799.6L713.3 802.8L713.1 805.2L712.8 806.4L712.7 806.8L712.4 807.1L711.9 807.4L710.5 813.3L711.1 816.7L711.6 818.7L706.3 820.1L703 821.6L702.2 822.2L700.4 823.6L700.2 824.1L700 824.7L700 825.4L699.9 825.8L699.8 826.3L699.7 826.6L699.2 827.1L694.5 828.5L693.1 828.9L691.1 829.1L687.4 829.2L681.4 828.9L679.2 828.8L672.7 830.7L668.7 832.9L668.4 831.5L667.4 829.8L667 829.2L666.3 828.7L663.5 828.2L661.8 828.1L660.5 827.8L657.4 826.3L650.7 822L650.4 821.8L649.5 821.3L648.2 820.3L646.5 819.2L644.9 818L642.5 815.9L633.9 807.4L630 802.2L629.4 801.5L628.1 800.8L626.5 800L625.9 799.7L625.1 799.5L624.9 799.1L624.5 798.4L624.3 797.8L624.2 797.4L624.2 796.7L626.3 781.1L632.7 773.7L633.9 773L634.4 772.6L634.7 772.2L635.7 769.7L636 768.7L636.2 768.1L636.5 767L638.4 769.7L639 770.2L639.6 770.4L646 771.4L651.1 775.8L651.5 777.8L651.7 778.3L652.3 778.4L652.6 778.4L653.4 778.3L654.7 777.9L658 776.1L660.1 774.3L664.4 769.8L670.6 763L671.7 761.4L672.2 760.8L672.5 760.5L674.3 758.3L675.4 757.9L676.6 757.8L677.6 757.9L678.4 758L679.2 758.2L679.7 758.8Z' },
  { name: 'Bassano in Teverina', path: 'M788.7 445L793.7 444.5L793.2 445.9L794 447.1L798.5 450L799.1 450.3L799.9 450.8L802.5 451.9L802.8 452L819.6 469.7L820.8 471.9L821 473.2L821.4 482.5L821.3 482.9L821.2 483L819.2 487.3L818.5 488.8L815.4 493.4L814.9 494.1L814.6 494.4L812.9 496.1L812.3 496.4L802.3 498.3L797.4 497.4L793.3 497.3L792.4 497.1L788 495.5L784.2 493.8L780.4 490.3L779.3 486.4L781 485.6L783.8 483L784.5 482.2L784.8 481.6L785 481L785.3 479.4L785.4 478.8L783.4 472.3L782.9 465.7L783.3 464L783.8 460.8L783.7 459.9L783.3 455.7L782.5 453.9L788.7 445Z' },
  { name: 'Blera', path: 'M572.2 708.2L571.9 709.6L570.7 715.1L570.1 717.2L568.1 724.3L567.7 725.1L567.1 726.1L566.4 726.8L565.5 727.3L564.5 727.4L564.4 727.4L562.5 726.9L561.7 726.7L560.7 726.1L555.1 725.7L553.8 727L552.2 728.8L551.7 729.6L551.3 730.2L546.8 737.2L542.3 744.3L536.7 756.1L536.2 765L536.2 766.9L540.1 769.6L541.1 769.9L552.2 779.4L557.3 783.7L557.6 783.9L559.4 783.6L560.2 783.2L566 783.6L566.6 785.7L567.1 787.7L568.2 793.3L568.3 793.8L568.3 794.6L567 800.2L565.2 803.7L556.3 814.4L553.4 816.7L552.2 817.8L551.8 818.2L551.8 818.4L551.7 818.8L550 828.1L548.7 835.3L548.7 836.4L558 841.6L564.9 845.5L566.9 846.9L566.1 855.8L566.1 856.5L565.8 857.2L565.1 858.4L564.6 858.8L564.5 858.9L564 859.3L563.5 859.6L563 859.9L562.3 860.2L561.5 860.4L560.6 860.5L558.3 860L555.8 859.6L554.7 859.5L554.2 859.4L550.2 860.7L545.8 862.4L542.9 861.9L542.1 861.7L541.4 861.5L541.2 861L541.1 860.9L542.5 858.1L542.2 854.2L542.1 853.4L540.5 848.5L539.9 847.3L539 846.3L537.8 845.3L536.9 844.7L534.7 840.8L533.5 828.5L533.7 824.5L534.6 822.1L535.5 819.8L534.4 819.5L532.3 819L530.4 818.8L530.3 818.9L530.2 819.2L530.1 819.5L529.8 820.1L529.5 820.9L529.2 822.7L528.4 826.7L527.6 833L526.4 839.1L525.1 838.8L521.3 837L517.8 836.5L516.7 836.5L513.9 836.6L513.5 836.6L513.3 836.7L512.6 837.1L512.6 837.2L511.9 837.6L511.6 836.4L509 829.8L505.4 822.1L502.9 816.4L501.6 809.6L499.2 803.8L495.4 796.4L490.5 788.5L487 786.6L483.2 788.6L472.8 787.1L470.1 784.4L461.9 778L449.3 770.4L446.9 769.4L445.1 768.5L440.9 765.3L438.9 763.1L438.2 761.8L439 761.7L441.3 759.4L442.3 758L443.6 755.6L444.3 753.8L445.1 751L445.4 749L445.4 747.9L445.5 747.3L445.3 746.6L449 738.9L452.3 735.3L453.8 732.7L460.7 725.9L461.6 725.2L462.2 724.9L463.1 724.8L463.9 725L464.6 725.3L471 726.2L476.3 722.7L484.3 709.2L485.9 705.7L485.7 698.5L490 700.2L492.8 702L495.1 703L495.7 703L501.3 702.6L504 701.1L506.9 697.7L509.7 693.2L511 691.1L511.4 690.5L511.8 690.1L511.9 689.9L512 689.8L514.7 686.1L533.2 680.7L533.7 680.7L533.9 680.6L534.6 680.5L535.2 680.5L536.8 680.9L537.5 681.3L539.7 682.8L541.7 684.2L541.2 687.3L539.3 695.1L539.1 695.8L538.9 696.6L538.9 696.7L538.9 697.2L539.5 702.4L539.7 703L542.1 707.8L543.8 708.9L547.8 710.6L559.5 714.9L563.8 714L570.6 710.4L571.3 709.8L571.9 708.7L572.2 708.2Z' },
  { name: 'Bolsena', path: 'M460 201.3L460.1 201.4L460.2 201.7L460.2 201.8L462.6 202.6L472.5 205.6L478.5 207.3L485.2 209L488.9 209.8L493.8 211.4L494.8 212L506.2 219L510.4 221.6L516.2 225.2L520.5 227.7L530.8 236L540.8 242.6L541.4 242.9L541.5 251.5L538 271.9L538 272L537.7 272.7L537.2 273L537 273L536.9 272.9L536.7 272.9L536.3 272.8L534.6 273.3L533.1 274.1L531.6 275.2L528.2 281.5L527.5 287.3L527.4 288.7L524 302L523 305.7L520.9 304.3L519.5 304.1L520.7 308.1L522.9 316.7L520.4 318.5L515.5 321.9L514.2 322.4L512.7 322.9L512.5 323L511.7 323.2L511 323.3L511 323.4L509.3 323.5L509.2 323.5L509.1 323.4L509 323.4L507.9 323.2L470.1 312.7L469 312.4L444.7 247.7L444.3 235.1L450.1 231L454.5 224.7L455.5 223.1L455.6 222.8L456.1 219.9L456.6 215.1L456.9 212.3L458.1 206.8L460 201.3Z' },
  { name: 'Bomarzo', path: 'M791.6 440.3L779 436.3L788.7 445L782.5 453.9L781.2 453.2L774.4 449.9L773 448.9L772 448.8L771 448.8L770 448.9L766.4 449.2L759.4 450.8L756.1 455L748 458.2L744.2 462.7L744 463.3L743.6 465.3L743.4 466.7L743 469.3L742.3 470.6L737.9 473.3L729.9 473.6L722.5 466.4L722.4 464.6L722.6 461.8L723.2 459L723.3 458.6L723.7 458.2L724.1 457.6L724.9 453.8L723.5 445.1L723.1 442.7L722.4 441L721.8 440.7L719.2 439.9L717.8 439.7L716.6 439.8L716 440.2L715.4 440.8L709.9 438L703.1 431.9L702.8 428.6L703.7 427.5L704.5 426.5L705.7 425.1L706.7 423.9L706.9 423.7L707.2 419.4L704.2 417.9L702.8 417.9L701 419.3L699.2 420.7L698.7 420.6L698.4 420.2L698.2 419.6L697.3 416.4L697.3 416.2L697.3 416.1L697.5 415.3L698.2 414L698.7 413.3L702.5 408.6L703.8 407.3L704.3 406.9L706.4 401.6L707.9 397.2L707.3 394.3L708.2 388.3L708.4 387.4L709.2 387L709.2 387.1L709.4 387.4L710.6 388.8L710.8 389L711.6 389.7L711.9 390L712.2 390.1L712.9 390.4L719.4 391L730 389.7L734.4 385.1L751.7 383.8L758.2 384.1L757.9 384.5L757.8 384.7L757.9 385.2L758 386.2L758.2 387L758.4 387.9L758.6 388.6L758.8 389L760.4 392.9L761.8 395.6L765.3 399.6L768.6 400.5L772.9 401.3L773.7 407.7L773 407.9L766.4 409.6L765.4 414.3L765.5 416.7L765.5 417.3L765.6 417.7L765.7 418.1L765.9 418.4L768.7 420.9L768.8 421L769.4 421.4L769.8 421.4L772.8 419.9L776 418L779.5 418.4L786.8 423.2L789.3 425L792 430.1L793 430.9L793.7 431.1L793.8 431.2L794.9 431.4L795.1 431.5L795.4 431.9L795.6 432.9L795 434L791.6 440.3Z' },
  { name: 'Calcata', path: 'M912.7 801.8L912.2 804.8L912.2 807.1L912.3 810.4L912.4 810.9L912.1 813.8L911.9 814.7L911.7 815.5L908.9 820.7L907.4 822.2L904.2 825.4L893.7 826.2L891 824.3L891.4 819.6L892.1 812.9L894.6 804.2L896.8 798.7L898 796.9L899 794L899.3 792.9L899.2 791.6L898.9 790.6L896.5 783L897.2 764.5L898.1 759.2L896.9 748.1L896 745.1L897.3 745L898.7 745.1L899.5 745.5L899.9 746.4L900.2 747.4L900.3 748.4L899.8 748.9L899 749.2L898.4 749.5L898.3 750.1L898.4 751.6L898.4 752.3L898.4 752.4L899.2 754L899.7 755.2L902.5 759L905 762.1L907.2 764.2L909.9 772.6L910.8 776.3L910.5 776.7L909.9 777L909.9 777.1L909.3 777.2L906.4 784.1L911.6 797.3L912.7 801.8Z' },
  { name: 'Canepina', path: 'M743.6 562.7L742.9 567.2L739.8 588L737.5 591.1L729.5 597.1L720.1 602.9L718.7 602.8L718.4 602.9L718 603L717.6 603.5L715.7 605.9L712.1 613.2L710.6 616.5L704.7 611.1L691.3 601.2L691.1 601.1L689.8 600.4L688.9 600.1L684.2 598.8L683.6 598.7L682.6 598.6L681.7 598.6L681.3 598.6L681.1 598.7L680.3 598.9L680.1 598.9L679.7 599L679.5 599.1L678.9 599.3L676.5 600L675.3 600.6L674.6 601L674.8 600.1L675.7 597.9L675.9 597.5L678.5 594.1L682 591.3L684.1 589.7L685.5 584.6L686.7 580L687.5 575.3L688.7 572.4L689.5 571.1L690.6 569.4L692.3 566.8L694.5 564L705.9 552.1L709.3 551.2L714.5 551.4L716.6 551.7L720.3 552.3L724 553L725.6 553.3L727.4 554L740.7 560.2L743.6 562.7Z' },
  { name: 'Canino', path: 'M163.8 509L164.1 508.1L165.1 504.7L165.1 504.6L165.1 504.2L165.1 503.6L165.1 503.3L165.1 503.1L164.4 499.9L164.1 499.1L164 498.8L163.9 498.5L163.6 497.8L163.6 497.7L162.5 485.4L162 477.8L162.2 470.9L163.9 467.8L165.6 463.2L165.7 462.8L165.8 462.7L165.8 462.5L165.9 462.3L165.9 462L165.9 461.5L165.9 460.9L165.9 460.5L165.9 460.4L165.8 459.6L165.7 459L165.5 458.4L165.4 457.8L164 453.5L162.9 450.8L162.7 450.4L162.6 450.2L162.4 449.5L162.2 448.8L162.2 448L162.1 447.3L162.3 446.7L163 445L166 444.1L170.3 441.7L173 432.7L186.2 434.8L200 436.2L208 438.6L220.9 450.9L229 444.7L232.7 441.5L235.2 439.2L235.8 438.7L239.8 447.2L241.1 450.3L243.5 449.5L245.6 448.4L246.8 447.8L252.7 444.2L253.6 443.6L253.9 443.4L254.2 443.1L255 441.9L255.2 441.2L255.7 440.7L256.7 440.4L265 440.2L269.5 441.6L270.2 443.9L270 445.1L270.2 448L271 450.3L273.5 450.7L278.1 446.5L279.3 445.4L279.7 444.8L279.7 444.7L280 444L286.4 446L291.7 448.1L292.2 447.8L293.3 447L293.6 446.6L294.9 444.4L295.2 443.5L295.7 439.2L301.7 432.1L302 431.8L302.8 430.8L303.8 430.3L305.1 429.8L305.4 429.6L305.9 429.5L306.2 429.5L308.2 433.4L308.1 436.2L307.6 438.3L308.2 441.9L310.5 451.2L311.1 452.3L310.5 453.5L307.9 457.2L304.4 460.9L298.1 475L297.5 476.3L297.2 477.2L296.3 480.8L296.2 481.5L296.2 482.3L296.5 483.7L297.7 486.8L297.6 493.5L295.5 506.9L293.3 512.1L292.1 514.3L291.3 518.4L290.9 526.5L289.5 544.4L283 553.6L278.9 558L274.5 561L271.4 564L264.2 571.8L260.6 579.3L260.5 583.4L260.3 584.7L259.6 586.8L259 587.7L258.7 587.9L258.5 588L256.7 588.7L253.2 589L252.4 587.4L251.9 585.9L250 584.9L248.8 584.2L244.1 582.5L243.3 582.3L239.5 582.1L240.7 580L240.7 579.4L240.7 577.6L240.5 577.1L238.3 572.2L237.1 569.6L236.3 568.7L235.8 568.1L228.7 562.5L227.3 561.4L218.4 554.9L211.5 552.9L198.8 551.2L197.8 550.8L196.6 550.8L193.2 551.6L191.6 552L191.3 552.1L191 552.1L190.7 552.5L190.4 558.2L189.4 562.7L188.3 565.2L187.8 566L187.7 566.1L187.1 566.6L185 567.4L184.3 567.2L183.8 566.7L182.8 565.4L182.1 564.4L177.5 554.6L179.2 542.2L181.7 535.1L183.7 526.3L179.9 522.9L176.9 518.8L176.8 516.9L176.6 514L176.6 513.7L176.6 513.3L176.6 512.5L177.4 512L176.9 508.6L175.1 503.6L174.3 502.7L173.6 502.6L171.7 503.5L171.4 504.1L171.3 504.5L171.1 505.3L170.8 506L168.1 509.5L166.8 510.5L166.6 510.6L166.5 510.7L166.4 510.7L165.5 511.2L165.1 511.3L164.8 511.1L164.5 510.7L163.8 509.7L163.6 509.4L163.8 509Z' },
  { name: 'Capodimonte', path: 'M469 312.4L468.4 341L433.9 374.4L432.9 375.3L432.8 375.3L430.3 374.3L430.1 374.2L428.3 373.4L425 371.9L424.3 372.7L424.1 373.2L424 373.4L421.7 381.4L415 393L415.9 401.5L415 422L421.3 430.7L429.4 434L432.8 439.4L431.6 441.2L430.6 442.6L430.1 445.6L430.2 445.9L430.4 446.3L430.5 446.4L431 446.6L424.6 448.4L415.5 454.3L415 454.3L412.4 451.2L412.2 450.8L412 450.2L412 449.4L412.1 448.2L405 447.7L401.1 448.6L400.7 444.1L398.4 430.6L398 429.6L397.5 428.4L395.7 424.8L393.9 421.5L392.6 418L394.2 407.3L393.4 395.8L393.1 395L386.3 385.4L380.7 382L377.6 381.1L377.2 381.8L376.5 381.6L374.8 381L368.7 378.5L367.6 377.3L365.4 373.5L365.6 372.2L368.1 368.1L368.3 367.8L369 366.9L370 366.3L370.3 366L370.6 365.7L372.2 363.8L372.9 362.5L373 362L370.7 347.7L367.4 337.3L366.8 335.4L366.2 333.8L365.2 329.7L364.3 325.1L363.4 319.3L363.3 318.8L363.3 318.2L363.3 318.1L363.5 317.5L363.6 317.3L363.7 317L363.9 316.6L365.7 313.5L365.7 313.4L366.1 313L366.3 312.8L366.5 312.6L366.8 312.5L367 312.4L367.1 312.4L368.5 312.4L379.6 313.5L386.2 314.4L407 314.5L438.5 313.6L456.9 313L469 312.4Z' },
  { name: 'Capranica', path: 'M623.4 741.3L623.1 739L622.7 735.4L624 731.1L624.7 726.1L624.2 720.8L621.8 710L618.9 706.1L612.8 704.5L615 696.7L616.5 683.7L617.3 683.4L619.1 683.1L620.2 682.9L620.9 682.8L622.1 682.6L624.2 682.5L626.4 684.2L636.8 686.2L651.2 692.4L656.9 694.5L673.3 698.4L681.5 699L683.8 699.3L687.9 701.5L689.6 702.6L695 708.1L695.8 709L697.8 713.3L698.4 714.9L698.9 718.3L699.7 725.2L698.3 732.4L696.1 737.7L695.2 739.3L686.2 750.7L679.7 758.8L679.2 758.2L678.4 758L677.6 757.9L676.6 757.8L675.4 757.9L674.3 758.3L672.5 760.5L672.2 760.8L671.7 761.4L670.6 763L664.4 769.8L660.1 774.3L658 776.1L654.7 777.9L653.4 778.3L652.6 778.4L652.3 778.4L651.7 778.3L651.5 777.8L651.1 775.8L646 771.4L639.6 770.4L639 770.2L638.4 769.7L636.5 767L635.6 766.7L635 766.1L634.6 765.3L634.4 764.3L634.4 762.1L634.8 760.6L634.6 756.8L633.4 751.7L633.1 750.8L632.3 749.2L627.4 742.9L627.1 742.5L626.9 742.3L626.7 742.1L626 741.9L625.8 741.8L624.8 741.5L623.4 741.3Z' },
  { name: 'Caprarola', path: 'M674.6 601L675.3 600.6L676.5 600L678.9 599.3L679.5 599.1L679.7 599L680.1 598.9L680.3 598.9L681.1 598.7L681.3 598.6L681.7 598.6L682.6 598.6L683.6 598.7L684.2 598.8L688.9 600.1L689.8 600.4L691.1 601.1L691.3 601.2L704.7 611.1L710.6 616.5L710.8 617.4L711.3 617.9L711.6 618.1L712.3 618.2L726 615.8L728.1 615.5L728.4 615.5L729.8 615.4L730.9 615.5L731.9 615.7L732.4 615.7L733 616.2L733.1 616.3L733.5 616.7L735.2 618.3L734.6 619.1L734.7 624L743.3 637.8L746.1 641.9L746.6 642.5L757.3 652.7L767.6 659.5L781.5 671.6L785.7 671.8L786.5 672L783.6 680.2L781.8 684.8L781.7 684.9L781.4 685.5L781.1 686.3L780.5 687.9L779.5 690.9L779.2 692.5L779.2 692.6L779.1 693.1L779.1 693.4L779.2 693.9L779.2 694L779.4 694.2L780.6 696.9L780.9 698.4L781.1 700.8L780.2 700.8L779.3 700.8L778.5 700.5L776.6 699.6L778 697.5L778.1 697.3L778.2 697.1L778.3 696.4L778.7 693.8L778.7 693.3L778.5 693.1L778.3 692.9L777.9 692.6L765.4 685L756.5 684L755.9 684.3L753.5 684.5L752.7 684.4L751.2 684.1L750.2 683.8L748.5 683.4L740.6 680.5L734.4 677.2L733.8 674.4L733.1 672.2L732.9 671.7L732.5 671.3L732 670.6L731.6 670.5L724.9 668.4L719.8 668.7L709.1 669.8L695.2 669.8L669.6 660.9L655.2 656L654.8 655.9L653.9 655.4L652.5 654.8L648.5 652.7L647.6 652.2L647.1 651.7L646.7 651.1L646.2 650.1L645.8 649.1L645.1 644.9L644.2 643.3L642 641.3L640.7 640.2L639.1 639L638.3 638.3L638.2 638.1L636.6 635.7L636.4 635.4L634 629.8L633.9 627.2L633.9 616.8L634.5 614.2L635.2 611.6L636.6 609.1L637.2 608.6L637.5 608.3L643.1 605.4L657.8 600.3L658.9 600L663.7 599.7L666.7 600.5L667.2 600.7L668.5 601.1L672.8 601.7L673.7 601.7L674.1 601.4L674.6 601Z' },
  { name: 'Carbognano', path: 'M781.8 684.8L783.6 680.2L786.5 672L785.7 671.8L781.5 671.6L767.6 659.5L757.3 652.7L746.6 642.5L746.1 641.9L743.3 637.8L734.7 624L734.6 619.1L735.2 618.3L733.5 616.7L733.1 616.3L733 616.2L732.4 615.7L731.9 615.7L730.9 615.5L729.8 615.4L728.4 615.5L728.1 615.5L732.5 613.5L742.4 611.2L749.6 610.4L754.5 612.2L759.5 617L759 620.2L761.7 620.5L763.2 620.7L763.9 620.5L764.3 620.5L764.8 620.7L765.6 621L767.6 622.9L768.1 624L768.5 625.9L770.7 637L770.8 638.4L771.2 639.4L772 641.1L784.8 648.4L794.1 654.5L799.4 658L803.7 660.6L806.1 662.1L809.4 669.9L814.2 677.1L817.3 679.7L816.4 683L811.9 682.9L805.6 682.9L796.7 683L788.5 683.3L781.8 684.8Z' },
  { name: 'Castel Sant\'Elia', path: 'M893 715.6L892.3 715.7L890.9 716.2L889.7 717.1L889.2 717.9L888.8 718.5L888.5 719.3L888.2 720L887.6 722.1L887.5 722.7L887.7 725.1L887.9 725.6L888.3 726.2L889 726.6L889.6 726.7L891.7 730.9L890.9 733.3L888 738.6L884.9 741.6L888.5 747.4L891.4 752L891.8 752.7L891.9 753.7L891.9 754.3L891.8 755.2L891.7 756.3L888.5 765.2L888.3 765.5L887.7 765.7L885.8 766.2L885.3 766.2L884.4 766L883.5 765.6L883.2 765.4L882.8 765.2L881.4 761.2L880.3 759.8L880 755.5L880.3 754.9L880.4 753.5L875.9 752.8L875.5 752.9L874.9 753.2L867.2 759.6L856.2 772.3L854.6 777.9L854.7 779.6L854.3 783L854.3 783.1L854.1 783.8L851.4 786.1L843.2 789.4L838.6 790.2L832.9 787.7L831.8 786.3L832.3 781.8L832.8 780.3L833 780L833.7 779.4L835.8 777.7L838.9 775.7L840.5 774.8L840.9 774.8L842 775.2L843.3 775.6L844 775.5L845.2 774.9L849.5 771L851.7 767.7L853 765.3L853.4 763.7L853.2 762.4L851.8 759.3L851 758.3L848.2 757.5L846.2 755L846.1 754.6L842.8 747.1L841.6 743.9L840.7 740.1L834.4 732.2L839.1 722.7L839.5 716.4L837.2 715.2L833.5 710.5L831.6 707.4L831.3 706.9L831.1 706.3L830.9 705.6L831.4 705.4L834.7 704.3L835.6 704.2L836.9 704.2L837.5 704.3L839.3 704.6L839.7 704.3L840.2 699.2L840.7 699.1L845.1 698.9L850.8 712.4L851.5 715.2L852.3 716.6L852.7 716.8L853.3 716.6L858.6 714.7L872.8 709L880.3 705.9L885.9 702.5L886.3 702.5L887.2 702.9L887.5 703L888 703.5L891 706.8L892.6 711.7L893 715.6Z' },
  { name: 'Castiglione in Teverina', path: 'M643 235.3L647.9 232L650.2 223.5L655.5 216.6L661.4 210L666.8 210.9L672.8 213.6L675.1 214.9L679.7 218.5L683.2 221.8L683.4 222L684.2 222.9L694.7 225.9L694.9 226.1L695.1 226.1L701.2 230.1L705.4 235.4L717.3 246.8L721.9 251.2L722.9 257.9L722.8 258.5L721.8 259.9L720.7 261.1L720.4 261.8L719.9 262.5L719.4 263L719.1 263.3L718.8 263.4L710.8 265.2L708.7 265.5L706 265.8L704.3 265.9L702.6 265.7L702.5 265.7L701.6 265.5L692.1 262.5L683.7 254.5L682.7 248.2L679.2 244.8L671.3 246.3L670.3 246.5L670 246.9L669 249.7L668.8 250.5L668.5 251.4L669.1 254.7L669.4 255.1L670.3 256.2L670.4 256.2L670.8 256.4L675.1 257L678.4 258.5L678.6 259.2L679.1 261L679.1 261.3L679 261.8L675.4 269.9L670.8 269.2L665.3 266.5L661.5 264.2L659.1 262L658.8 261.2L658.6 260.8L659 259.2L661.4 253.8L661.8 253.9L664.1 253.7L664.3 253.5L664.9 253.2L665.4 252.9L666.7 251.9L667.1 251.1L664.5 248.1L663.3 247L662.7 246.3L660.4 245.1L660.2 245.1L659.2 245.1L657.5 245.6L657.4 245.6L656.4 246L655.9 246.7L655.3 247.7L654.7 248.7L653.6 249.5L653.5 249.5L653.3 249.6L652.9 249.7L650.8 249.6L649.8 249.5L648 249.1L639.7 243.2L639.6 243L638.6 241.3L638.4 240.9L638.5 240.5L643 235.3Z' },
  { name: 'Celleno', path: 'M635.7 326.5L646.1 326.7L653.4 330.3L654 330.6L655 332.4L655.8 334.5L656.1 336.3L657 346.6L656.6 353.2L661.9 361.1L656.7 370.4L651 375.6L644.8 379.6L640.3 381.6L637.9 380.8L637.5 381.3L636.7 382.2L636 384.4L635.5 385.7L634.6 389.4L634.4 392.9L634.5 395.2L629.3 390L628.9 389.5L627 387.3L626.3 386.7L622 383.7L618.2 380.9L610.7 377.3L603.6 371.5L600.4 367.6L599 361.9L598.8 361.3L598.6 360.4L598.4 355.6L598.1 344L599.5 338.9L599.8 338L600.9 335.3L601.6 333.6L601.8 333.1L602.3 332.1L602.6 331.5L607.7 330L617.6 327.5L622.1 327.1L623.9 327.2L625.9 327.4L626.6 327.6L626.9 328.1L627.4 328.8L629.4 329.8L630.8 330L630.9 330L631.1 329.9L632.5 329.4L633.2 329L634.5 328.2L635.3 327.3L635.7 326.5Z' },
  { name: 'Cellere', path: 'M348.8 439.7L335.2 446.2L337.8 439L330.8 438.3L326 444L317.5 451.2L311.1 452.3L310.5 451.2L308.2 441.9L307.6 438.3L308.1 436.2L308.2 433.4L306.2 429.5L305.9 429.5L305.4 429.6L305.1 429.8L303.8 430.3L302.8 430.8L302 431.8L301.7 432.1L295.7 439.2L295.2 443.5L294.9 444.4L293.6 446.6L293.3 447L292.2 447.8L291.7 448.1L286.4 446L280 444L279.7 444.7L279.7 444.8L279.3 445.4L278.1 446.5L273.5 450.7L271 450.3L270.2 448L270 445.1L270.2 443.9L269.5 441.6L265 440.2L256.7 440.4L255.7 440.7L255.2 441.2L255 441.9L254.2 443.1L253.9 443.4L253.6 443.6L252.7 444.2L246.8 447.8L245.6 448.4L243.5 449.5L241.1 450.3L239.8 447.2L235.8 438.7L233.5 437L232.8 436.3L232.6 436.1L231.8 435.2L230.4 433.6L227.3 429.8L226.8 429.2L226.8 428.9L226.8 428.6L227 428.4L230.1 425.8L231 425.2L231.4 424.9L238.9 422.5L252.4 422.6L253.3 423.1L254.8 423L256.3 422.9L258.1 422.5L260.9 421.6L261.2 421.4L262 421L262.6 420.8L263 420.5L264.1 419.9L264.9 419.4L265 419.4L265.3 419.2L266 418.8L270.1 416.2L270.5 415.8L271.7 414.8L284.2 403.2L291.5 401.1L294.5 404.5L296 406.2L303.9 402.5L309.5 398.8L314.8 390.8L318.7 385L327.2 373.3L327.7 373.4L327.8 373.4L328.1 373.5L329.2 374L329.3 374L330.4 374.7L345.3 381.1L346 384.1L347.8 393L347.6 402.7L346.9 412.2L344.6 420.3L345 428.6L347.2 436.2L348.8 439.7Z' },
  { name: 'Civita Castellana', path: 'M893 715.6L892.6 711.7L891 706.8L888 703.5L887.5 703L887.2 702.9L886.3 702.5L885.9 702.5L880.3 705.9L872.8 709L858.6 714.7L853.3 716.6L852.7 716.8L852.3 716.6L851.5 715.2L850.8 712.4L845.1 698.9L840.7 699.1L840.7 696.2L841.5 686.4L844.2 681.9L849.3 672.3L859.1 665.2L866.8 660.9L867.4 660.8L868.1 660.5L868.4 660.3L868.8 660.1L869.1 659.4L869.3 658.2L869.4 657.4L869.1 656.5L867.3 652L866.3 649.8L868.7 648.9L870 648.3L871.5 647.6L881.4 643.1L889.7 631.8L891.9 630.7L893.3 629.9L894 629.3L894.4 628.9L900.5 615.4L903.1 612.9L908.8 612.4L910.5 610.6L911.6 609.8L915.3 607.5L919 606.2L921.7 605.5L923.2 605.2L925.2 605.2L927.5 605.6L928.2 605.8L930.5 606.6L936.3 609.7L938.1 610.4L938.5 610.4L938.7 610.3L939.8 610.1L943.7 608.9L947.6 607.7L948.9 607.3L949.1 607.9L949.3 608.4L949.5 609.5L949.5 610.4L949.3 611.8L948.9 613L947.5 614.7L946.1 616.2L943.9 618.1L943.4 618.4L942.6 618.4L941.7 618.6L940.9 619.4L939.3 621.2L938.3 622.7L937.3 630.9L937.4 631.8L937.4 631.9L938 633.8L938.4 634.8L941.4 640.5L942.5 642.3L943.9 643.9L944.7 644.6L947.2 645.9L948.5 646.4L949.3 646.6L949.5 646.6L950.5 646.8L951.3 646.8L951.8 646.8L952.3 646.7L952.6 646.6L952.8 646.5L953.2 646.5L953.9 646.5L954.4 646.7L955.1 647.1L956.2 647.7L956.9 648.1L960.4 651.5L960.8 652L961.3 652.6L961.9 653.4L962.2 653.8L962.4 654.5L962.3 655.1L962.1 655.4L961.8 655.7L961.5 655.7L960.8 655.9L958.9 656.2L957.9 656.3L956 656.5L953.9 656.5L950.2 661L954.2 671L955.1 672.9L960.1 680.2L961.3 681.8L962.1 682.7L964.6 684.3L965.5 684.4L966 684.4L966.2 684.4L966.6 684.3L967.2 684.2L967.4 684.2L967.8 684L973.6 681.9L975 681.6L977.2 681.5L978.4 681.5L986.5 683.2L990 684.5L986.4 693.3L983 699.1L980.5 701.6L976.6 705.6L977 708.8L977.6 710.1L972.7 713.3L967.8 714.9L963.4 715.5L956.7 724.9L953 738.3L951.1 742.2L950.5 742L947.8 740.8L946.6 740.3L945 739.8L944.3 739.7L943.6 739.9L942.5 740.5L937.6 740L930.8 731.9L923 722.1L911.7 719.5L900.3 716.9L896.1 714.3L893 715.6Z' },
  { name: 'Civitella d\'Agliano', path: 'M740.8 309.4L737.4 308.2L731.5 321.4L730.1 326L727.1 326.5L717.7 327.4L709.8 324.1L707.5 319.6L699.8 314.5L699.1 314.2L697.2 314.2L696.4 314.3L695.7 314.5L692.6 315.7L689 317.5L682.3 322.9L678.6 327.4L679.5 330.1L672.7 327.7L671.9 332.3L671.6 335.1L668.4 334.2L670.1 330.1L672.3 317.9L672.3 316.8L670.7 315.4L670.3 315.1L669.6 314.8L669.1 314.6L668.8 314.5L666.4 314.8L661.6 314.3L660.8 313.7L658.9 311.9L653.5 305.6L652.9 303.5L665.2 291L670.4 286.8L675.9 281.7L675.4 273.7L675.4 269.9L679 261.8L679.1 261.3L679.1 261L678.6 259.2L678.4 258.5L675.1 257L670.8 256.4L670.4 256.2L670.3 256.2L669.4 255.1L669.1 254.7L668.5 251.4L668.8 250.5L669 249.7L670 246.9L670.3 246.5L671.3 246.3L679.2 244.8L682.7 248.2L683.7 254.5L692.1 262.5L701.6 265.5L702.5 265.7L702.6 265.7L704.3 265.9L706 265.8L708.7 265.5L710.8 265.2L718.8 263.4L719.1 263.3L719.4 263L719.9 262.5L720.4 261.8L720.7 261.1L721 261.2L721.9 261.4L725 262.6L732.8 266L736.3 269L736.9 270.4L733.5 276.6L732.7 276.9L731.4 277.5L730.8 278L730.2 278.7L725.2 288.1L724.9 288.6L724.2 290.5L723.9 291.5L724 292.3L725.9 294L726.3 294.2L727.7 295.1L731 296.2L732.7 296.6L733 296.6L739.5 304.2L740.8 309.4Z' },
  { name: 'Corchiano', path: 'M903.1 612.9L900.5 615.4L894.4 628.9L894 629.3L893.3 629.9L891.9 630.7L889.7 631.8L881.4 643.1L871.5 647.6L870 648.3L868.7 648.9L866.3 649.8L864.7 650.7L860.9 652.1L859.7 652.5L858.6 652.7L857.5 652.5L856.3 652.3L844.5 648.9L838.1 646.3L835.9 645.2L835.2 644.8L825.7 633.3L825.5 624.2L820.8 621L815 619.3L810.5 615.2L816.1 611.2L818.1 606.9L818.3 606.3L818.2 605.4L818.1 604.8L818 604.3L817.8 603.9L816.6 600.8L816.1 599.5L815.7 599L815.3 598.3L814.8 598L804.3 576.7L802.2 567.2L802.2 566.6L802.4 565.7L803.6 562.7L804 562.2L804.4 561.6L804.8 561.1L805.2 560.4L807.4 560.4L812 561.3L831.3 565.8L834.2 567.1L835.3 567.8L839.6 570.5L847.5 577.3L849.9 579.6L851.7 582.5L852 583.1L851.8 583.5L851 583.8L849.7 584.2L843.7 585L841.8 585.3L841.2 585.2L840.9 585.1L840.1 593.8L841.1 599.6L841.8 603L842.3 603.6L843.1 603.9L847.6 605L852.2 604.5L856.3 603.6L861.8 603.6L864.2 607.9L865.9 611L874.3 614.2L879.6 613.3L898.4 610.2L900.4 610L903 612.1L903.1 612.9Z' },
  { name: 'Fabrica di Roma', path: 'M816.4 683L817.3 679.7L814.2 677.1L809.4 669.9L806.1 662.1L803.7 660.6L799.4 658L794.1 654.5L784.8 648.4L772 641.1L771.2 639.4L770.8 638.4L770.7 637L768.5 625.9L768.1 624L767.6 622.9L765.6 621L764.8 620.7L764.3 620.5L763.9 620.5L763.2 620.7L761.7 620.5L759 620.2L759.5 617L765.1 615.4L765.3 615.1L765.5 612.9L765.5 610.8L765.7 607.8L765.7 607.2L765.8 606.7L765.9 606.4L766.2 605.7L766.4 605.3L766.7 604.9L767 604.6L767.1 604.5L769.6 603.8L771.9 603.3L777.4 602.6L782 603.3L785.7 604.3L789.5 604.4L790.7 604.8L793.9 606.6L803.6 612.3L810.5 615.2L815 619.3L820.8 621L825.5 624.2L825.7 633.3L835.2 644.8L835.9 645.2L838.1 646.3L844.5 648.9L856.3 652.3L857.5 652.5L858.6 652.7L859.7 652.5L860.9 652.1L864.7 650.7L866.3 649.8L867.3 652L869.1 656.5L869.4 657.4L869.3 658.2L869.1 659.4L868.8 660.1L868.4 660.3L868.1 660.5L867.4 660.8L866.8 660.9L859.1 665.2L849.3 672.3L844.2 681.9L841.5 686.4L840.7 696.2L840.7 699.1L840.2 699.2L838.9 698.6L828 697L822.5 693L822.6 691.7L822.6 690.7L822.4 689.6L822.2 687.5L822 686.6L821.8 685.7L821.5 684.7L821.3 684.5L817.3 682.1L816.4 683Z' },
  { name: 'Faleria', path: 'M912.7 801.8L911.6 797.3L906.4 784.1L909.3 777.2L909.9 777.1L909.9 777L910.5 776.7L910.8 776.3L909.9 772.6L907.2 764.2L905 762.1L902.5 759L899.7 755.2L899.2 754L898.4 752.4L898.4 752.3L898.4 751.6L898.3 750.1L898.4 749.5L899 749.2L899.8 748.9L900.3 748.4L900.2 747.4L899.9 746.4L899.5 745.5L898.7 745.1L897.3 745L896 745.1L896 745L895.4 744.1L892.7 739.9L892.2 733.7L891.7 730.9L889.6 726.7L889 726.6L888.3 726.2L887.9 725.6L887.7 725.1L887.5 722.7L887.6 722.1L888.2 720L888.5 719.3L888.8 718.5L889.2 717.9L889.7 717.1L890.9 716.2L892.3 715.7L893 715.6L896.1 714.3L900.3 716.9L911.7 719.5L923 722.1L930.8 731.9L937.6 740L942.5 740.5L943.6 739.9L944.3 739.7L945 739.8L946.6 740.3L947.8 740.8L950.5 742L951.1 742.2L957.2 750.8L953.3 753.6L953.7 755.3L954.1 759.5L954.1 759.9L953.5 760.2L953.4 760.2L952.9 760.5L952.7 760.6L950.6 761.3L949.7 761.6L948 761.7L946.9 761.6L946.2 761.6L945.6 761.7L944.8 761.9L944.5 762.2L944.3 762.5L944.1 762.8L944 763.2L942.8 770.3L943.1 773.4L939 787.3L937.4 793.1L935.5 796.6L933.4 799.1L932.6 799.2L930.8 799.4L929.4 798.2L929.3 798.1L929 797.8L928.4 797.4L918.3 799.6L912.7 801.8Z' },
  { name: 'Farnese', path: 'M208 334.8L208.4 334.9L209.1 335L210 335L217.5 331.5L220.5 329.5L222.4 327.9L226.1 324.1L226 322.9L225.1 320.3L223.8 317.5L221.9 314.3L220.7 311.2L223.8 309.4L231.8 305.9L236.1 305L237.1 304.8L238.3 304.2L239.5 303.6L242.8 300.2L247 295.9L248.6 292.8L256.9 291.7L259.6 291.5L263 291.7L263.7 291.8L263.7 292.4L263.6 293.2L263.6 293.9L263.6 294.6L263.6 295.4L263.6 295.9L263.7 296.4L264 297.1L264.3 297.3L264.8 297.6L265.7 297.8L265.9 297.8L266 297.8L266.5 297.9L267.5 297.9L269.5 297.7L270 297.6L270.7 297.4L272.1 297L272.4 296.6L273.1 298.3L279.4 308.9L280.9 310.2L282.3 310.7L283.4 310.9L289.1 310.6L289.8 310.5L290.4 310L290.7 309.5L290.9 309.1L290.9 308.8L292.8 306.8L295.9 304L296.5 303.8L297.5 304.1L307.9 314.7L308.5 315.4L308.6 315.5L308.6 315.6L309.7 317L310.1 320.2L309.5 327.7L307.4 335.1L305.7 337.8L302.4 341.7L301.4 342.8L300.2 343.7L298.8 344.5L297.3 345L295.7 344.5L294.5 346.3L290.1 353.5L286.8 359.7L269.6 378.8L266.8 381.7L266.7 381.8L262.4 386L260.9 387.3L259.7 388L259.2 388.2L257.5 387.8L255.2 387.3L254.6 387.3L253.5 387.3L250.2 389.3L249.6 390.3L248.6 392.1L248.2 392.9L247.9 393.8L247.9 394L247.8 394.5L247.7 394.8L247.1 396.4L244.4 401L244.1 401.2L242.5 401.8L237 402.1L233.5 396.8L232.7 394.8L232.3 393.4L232.3 393.3L228.6 385.4L215.5 359.7L210.9 349.2L209.6 345.7L208.2 339.2L207.7 335.1L208 334.8Z' },
  { name: 'Gallese', path: 'M930.5 606.6L928.2 605.8L927.5 605.6L925.2 605.2L923.2 605.2L921.7 605.5L919 606.2L915.3 607.5L911.6 609.8L910.5 610.6L908.8 612.4L903.1 612.9L903 612.1L900.4 610L898.4 610.2L879.6 613.3L874.3 614.2L865.9 611L864.2 607.9L861.8 603.6L856.3 603.6L852.2 604.5L847.6 605L843.1 603.9L842.3 603.6L841.8 603L841.1 599.6L840.1 593.8L840.9 585.1L841.2 585.2L841.8 585.3L843.7 585L849.7 584.2L851 583.8L851.8 583.5L852 583.1L851.7 582.5L849.9 579.6L847.5 577.3L839.6 570.5L835.3 567.8L834.2 567.1L831.3 565.8L812 561.3L807.4 560.4L805.2 560.4L803.8 551.5L806.7 550.7L811 550.4L823.5 551.5L824.7 551.6L829.5 552.6L830.5 552.8L831.2 553L832.6 553.6L833.8 554.1L834.5 554.6L839.2 558.5L841.7 560.7L843.7 563.4L844.8 565.3L845.2 565.9L846 566.7L846.8 567.3L847.5 567.7L854.2 571.8L854.8 572L854.9 571.9L855 571.9L855.2 571.5L855.3 571.4L855.7 569.9L856.2 568L857.8 561.6L861.1 558.9L862.6 559.3L867.6 561.1L871 565.3L873 567.3L873.7 568L875.2 568.5L876.9 568.7L885.1 567.6L885.8 567.4L886.8 567L887.1 566.9L889.7 564.8L891.3 562.9L900 558.9L912.3 560.4L913.8 560.5L914.5 560.2L915.1 559L918.9 559.8L919.1 563L916.5 564.5L916 564.9L915.3 566L914 568.7L913.9 569.1L913.8 569.2L913.8 569.7L913.9 570.1L914.1 570.5L914.4 571.3L914.7 572L915.5 573.7L916.1 574L920.2 575.4L923.4 574.8L931.9 576.2L933.3 577.8L934.4 592.8L930.5 599.8L930.5 606.6ZM955 548.6L961.1 555.4L960.3 561L959.1 563.1L948.7 569.3L948.2 569.3L946.3 568.3L943.4 565.3L941.7 562L941.1 560.1L941.2 559.6L941.3 559.1L941.5 558.8L943.7 555.4L944.8 554L944.9 553.9L945.7 553.2L947.9 551.3L948.2 551.1L948.5 550.9L949.7 550.3L951.2 549.7L952.8 549.1L954 548.7L955 548.6Z' },
  { name: 'Gradoli', path: 'M469 312.4L456.9 313L438.5 313.6L407 314.5L386.2 314.4L379.6 313.5L368.5 312.4L367.1 312.4L367 312.4L366.8 312.5L366.5 312.6L366.3 312.8L366.1 313L365.7 313.4L365.7 313.5L365.6 313.2L365.4 312.6L365.4 312.3L365.5 311.4L368.6 303.5L369.1 302.4L369.3 290.8L364.3 271.4L363.5 268.7L363.4 268.3L363.2 267.9L362.8 266.7L362.6 266.1L362.5 265.8L360.9 263.5L360.8 263.4L360.6 263L359.7 262.2L356.7 260.3L353.2 256.8L355.8 243.7L357.9 246.5L365.4 246.9L369.8 242.3L371.1 241.5L374.8 240.6L378.6 240.1L379.9 240L380.3 240L382.5 240.2L384 240.3L397.4 241.6L408.8 243.1L410.6 243.6L411.6 244.4L417.4 250.3L417.6 250.4L421.1 254.6L454.2 294.1L465.7 307.5L469 312.4Z' },
  { name: 'Graffignano', path: 'M730.1 326L732 330.8L733.9 336.2L733.6 336.7L732.6 338.9L732.6 339.4L732.6 339.8L732.7 340L732.9 340.4L733.5 341.3L735.9 343.2L737.7 344L738.3 344.2L740 345L741.4 345.5L744.4 346.6L753.6 354.1L758.1 355.7L761.2 354.8L762.5 354.6L763.7 354.5L766 355.1L766 355.3L766.2 355.7L766.7 356.9L766.8 357.1L768.7 363.4L769.4 366.3L769.7 368L769.6 368.8L768.4 372.3L769.2 377.9L768.3 377.8L764.6 379.2L764.4 381L760.7 384L758.2 384.1L751.7 383.8L734.4 385.1L730 389.7L719.4 391L712.9 390.4L712.2 390.1L711.9 390L711.6 389.7L710.8 389L710.6 388.8L709.4 387.4L709.2 387.1L709.2 387L709.1 386.2L709.2 385.5L709.2 385.2L710.1 382.2L716.2 373.1L720.9 369.3L719 366.5L709.9 361.6L703.5 362.4L695 362.3L686.6 353.7L686.3 353.3L684.4 347.1L683.7 344.4L683.7 340.6L683.7 340.5L685.2 339.1L689.5 339.1L690 336.7L684.6 333.7L679.5 330.1L678.6 327.4L682.3 322.9L689 317.5L692.6 315.7L695.7 314.5L696.4 314.3L697.2 314.2L699.1 314.2L699.8 314.5L707.5 319.6L709.8 324.1L717.7 327.4L727.1 326.5L730.1 326Z' },
  { name: 'Grotte di Castro', path: 'M367.1 180.8L370.2 180.4L379.6 176.8L387.2 174.6L399.2 173.8L403 172.2L403.6 172L413.1 173.7L415.1 174.3L415.2 176.5L415.2 177.6L414 182.9L418.6 196.5L418.5 199.3L417.1 201.5L411.6 202.5L415 217.1L416.6 221.6L420 228L420.5 234.9L418.2 239.4L418.9 240.8L419 241L419.4 241.8L419.9 242.5L421.1 244.1L427.9 251.7L465.7 307.5L454.2 294.1L421.1 254.6L417.6 250.4L417.4 250.3L411.6 244.4L410.6 243.6L408.8 243.1L397.4 241.6L384 240.3L382.5 240.2L380.3 240L379.9 240L378.6 240.1L374.8 240.6L371.1 241.5L369.8 242.3L365.4 246.9L357.9 246.5L355.8 243.7L357.1 237.4L357.6 235L357.7 234.5L358.1 231.2L358.2 227.9L357.3 225.4L356.4 222.9L356.2 222.3L356.1 221.6L356.4 217.9L356.4 217.5L356.7 215.7L358.9 205.9L360.4 199.7L362.8 190.5L363.4 188.8L364.4 185.8L366.3 182.3L367.1 180.8Z' },
  { name: 'Ischia di Castro', path: 'M163 445L162.8 444.4L162.5 443.8L162.4 443.6L159.1 440.8L156.2 438.7L155.7 438.5L155.6 438.4L153.6 437.7L153.2 437.6L153 437.6L146.9 436.3L141 435.3L134.3 428.4L134.9 427.4L135.1 426.9L135.2 426.8L135.3 426.4L135.5 426L135.6 425.8L135.7 425.4L135.7 425.2L135.7 424.9L135.8 424.5L135.7 424.1L135.5 423.8L135.3 423.4L135 423.1L134.7 422.7L133.3 421.2L132.6 420.6L129.7 418.6L129.4 418.4L129 418.2L128.6 418L128.2 417.8L128.1 417.8L128 417.7L127.8 417.6L124.2 416.1L121.2 416.7L116.5 414.8L112.8 411L111.7 408.3L115.4 395.8L118.2 389.5L120.2 386.7L127.2 379.8L134.6 377.6L135.5 373.2L131.4 368.1L129.8 354.8L127.9 347.2L128.1 346L129.5 345L137.7 340.8L146.4 343L151.1 344.6L151.3 344.7L151.8 344.9L151.9 345L152.3 345.2L154.2 346.5L155.1 347.5L155.3 349L155.5 350.7L155.5 350.9L155.5 351.5L155.6 352.2L155.7 353L156 353.5L156.5 354.3L158.2 356.2L158.5 356.5L159.3 357.3L160.1 358.1L160.3 358.3L160.4 358.4L160.8 358.1L161.3 357.5L163.3 353.1L165.9 349.6L169.7 344.6L170.5 343.7L170.9 343.5L171.2 343.4L171.4 343.3L171.5 343.2L172.3 343L172.4 343L172.7 342.9L173.2 342.9L173.5 342.9L173.9 342.9L175.1 343.1L175.2 343.2L175.8 343.5L177.2 344.6L177.5 344.9L177.6 345.2L178 346.2L178 347L181.6 348.4L187.6 346.6L189.7 345.2L191.3 344L196.1 340.3L198.6 336L201.1 333.8L204.9 333.9L206.7 334.1L207.1 334.3L207.2 334.4L207.5 334.5L208 334.8L207.7 335.1L208.2 339.2L209.6 345.7L210.9 349.2L215.5 359.7L228.6 385.4L232.3 393.3L232.3 393.4L232.7 394.8L233.5 396.8L237 402.1L242.5 401.8L244.1 401.2L244.4 401L247.1 396.4L247.7 394.8L247.8 394.5L247.9 394L247.9 393.8L248.2 392.9L248.6 392.1L249.6 390.3L250.2 389.3L253.5 387.3L254.6 387.3L255.2 387.3L257.5 387.8L259.2 388.2L259.7 388L260.9 387.3L262.4 386L266.7 381.8L266.8 381.7L269.6 378.8L286.8 359.7L290.1 353.5L294.5 346.3L295.7 344.5L297.3 345L298.8 344.5L300.2 343.7L301.4 342.8L307.7 344.5L315.8 350.9L327.7 367.7L328.7 367.8L329.3 367.9L329.9 368L329.9 368.1L330.6 368.4L330.9 368.7L331 368.9L331.3 369.8L331.4 370.5L331.2 371.5L330.4 374.7L329.3 374L329.2 374L328.1 373.5L327.8 373.4L327.7 373.4L327.2 373.3L318.7 385L314.8 390.8L309.5 398.8L303.9 402.5L296 406.2L294.5 404.5L291.5 401.1L284.2 403.2L271.7 414.8L270.5 415.8L270.1 416.2L266 418.8L265.3 419.2L265 419.4L264.9 419.4L264.1 419.9L263 420.5L262.6 420.8L262 421L261.2 421.4L260.9 421.6L258.1 422.5L256.3 422.9L254.8 423L253.3 423.1L252.4 422.6L238.9 422.5L231.4 424.9L231 425.2L230.1 425.8L227 428.4L226.8 428.6L226.8 428.9L226.8 429.2L227.3 429.8L230.4 433.6L231.8 435.2L232.6 436.1L232.8 436.3L233.5 437L235.8 438.7L235.2 439.2L232.7 441.5L229 444.7L220.9 450.9L208 438.6L200 436.2L186.2 434.8L173 432.7L170.3 441.7L166 444.1L163 445Z' },
  { name: 'Latera', path: 'M313.3 262.2L313.7 261.5L314.3 260.8L316.2 258.5L316.4 258.3L316.6 258.1L318.5 256.5L319 256.1L319.5 256L319.9 255.9L320.4 255.9L321.2 255.9L321.8 255.8L322.2 255.6L322.4 255.6L322.6 255.5L323 255.4L323.3 255.3L325.1 254.1L325.4 253.9L326.2 253L326.5 252.6L327.5 251.2L335.1 250.6L337.3 250.4L337.4 250.4L337.9 250.5L340.8 251.2L343.1 252.1L345.8 253.1L351.2 255.5L351.4 255.6L353 256.6L353.2 256.8L356.7 260.3L359.7 262.2L360.6 263L360.8 263.4L360.9 263.5L362.5 265.8L362.6 266.1L362.8 266.7L363.2 267.9L363.4 268.3L363.5 268.7L364.3 271.4L369.3 290.8L369.1 302.4L368.6 303.5L365.5 311.4L365.4 312.3L365.4 312.6L365.6 313.2L365.7 313.5L363.8 312.9L355.5 310.8L355.4 310.8L348.1 310.2L344.8 310.8L341.6 311.4L337.2 311.7L333.6 311.5L332 311L330.5 310.6L329.9 310.4L328.9 309.9L326.4 308.9L323.9 307.8L323.7 307.7L316.5 299.9L316.4 299.7L316.2 299.5L316 299.3L315.3 298.3L314.7 295.5L314.6 289.6L314.8 283.1L315.2 280.7L315.7 277L315.9 273.2L316 271L316 269.7L315.9 268L315.8 267.5L315.5 266.2L315.4 265.9L313.3 262.2Z' },
  { name: 'Lubriano', path: 'M611.8 224.9L611.9 225.4L612.4 227.4L613 229.7L613.3 230.2L621.4 241.9L622 242.5L623.5 243.4L627.6 244L627.9 243.9L628.3 243.6L628.7 243.4L628.8 243.3L629 243L629.2 242.6L629.2 242L629.2 240L629.4 238.3L629.6 237.2L630.4 235.5L632.2 232.4L633.1 230.8L635 228.8L635.2 228.6L640.1 233L643 235.3L638.5 240.5L638.4 240.9L638.6 241.3L639.6 243L639.7 243.2L648 249.1L649.8 249.5L650.8 249.6L652.9 249.7L653.3 249.6L653.5 249.5L653.6 249.5L654.7 248.7L655.3 247.7L655.9 246.7L656.4 246L657.4 245.6L657.5 245.6L659.2 245.1L660.2 245.1L660.4 245.1L662.7 246.3L663.3 247L664.5 248.1L667.1 251.1L666.7 251.9L665.4 252.9L664.9 253.2L664.3 253.5L664.1 253.7L661.8 253.9L661.4 253.8L659 259.2L658.6 260.8L657.5 259.4L649.8 259L641.7 260.6L639.1 261.1L636.2 262L632.2 264.2L627.2 264.6L605.1 266.4L603.7 266.2L599.7 265.4L598.1 264.3L597.4 263.6L596.4 262.6L595.9 261.9L595.8 261.4L595.9 260.7L593.5 251L580 249.6L577.6 249.4L576.5 249.4L576 249.4L570.7 249.9L567.2 250.5L564.3 252L558.9 245.9L558.1 243.8L560.2 243.3L571.8 240.5L575.1 239.6L578.6 237.7L581.5 234.9L600.6 236.3L611.8 224.9Z' },
  { name: 'Marta', path: 'M431 446.6L430.5 446.4L430.4 446.3L430.2 445.9L430.1 445.6L430.6 442.6L431.6 441.2L432.8 439.4L429.4 434L421.3 430.7L415 422L415.9 401.5L415 393L421.7 381.4L424 373.4L424.1 373.2L424.3 372.7L425 371.9L428.3 373.4L430.1 374.2L430.3 374.3L432.8 375.3L432.9 375.3L433.9 374.4L468.4 341L470.1 341.6L482.5 346.8L470.2 383.4L474 393.8L475.4 399.3L472.3 400.7L471.8 401L469.5 403.3L469 403.8L468.6 404.2L467.8 405.2L467.3 406.4L459.8 424L458.8 429L458.5 430.2L456 437.9L454.1 441.7L451 445.9L448.6 449.7L447.8 450.9L444.3 450.4L439.5 449.6L432.8 448.4L431.2 447.8L431 446.6Z' },
  { name: 'Montalto di Castro', path: 'M10 581.6L13.5 572L11.8 566.2L10.9 559.9L16.3 552.3L21.3 547.9L25.9 544.1L31.5 539.5L34.7 536.3L37.7 531.3L39.4 527.5L39.4 527.2L39.2 526.8L39.1 526.4L39 526L38.9 525.6L38.6 519.8L38.6 512L38.7 511.8L38.8 511.5L39.4 510.9L43.8 506.5L45.4 505.1L45.5 505L45.8 504.8L53.6 505.8L61.1 508.5L63.6 509.5L66.3 510.5L70.3 511.6L72.5 512L75 511.6L75.7 511.4L75.8 511.3L80.3 508.7L91.7 503.3L95.8 501.4L96.5 501.4L98 501.9L98.3 502L99.3 502.4L99.4 502.5L99.5 502.7L99.8 503L100 503.3L100.2 503.6L102.7 504.6L105.9 505.6L106.3 505.6L106.5 505.6L106.8 505.6L107.2 505.6L116.2 504.8L122.2 506.4L124.2 507L125.3 507.2L131.4 507.8L134.3 508L143.1 508.4L153.3 508.4L160.5 508.7L163.8 509L163.6 509.4L163.8 509.7L164.5 510.7L164.8 511.1L165.1 511.3L165.5 511.2L166.4 510.7L166.5 510.7L166.6 510.6L166.8 510.5L168.1 509.5L170.8 506L171.1 505.3L171.3 504.5L171.4 504.1L171.7 503.5L173.6 502.6L174.3 502.7L175.1 503.6L176.9 508.6L177.4 512L176.6 512.5L176.6 513.3L176.6 513.7L176.6 514L176.8 516.9L176.9 518.8L179.9 522.9L183.7 526.3L181.7 535.1L179.2 542.2L177.5 554.6L182.1 564.4L182.8 565.4L183.8 566.7L184.3 567.2L185 567.4L187.1 566.6L187.7 566.1L187.8 566L188.3 565.2L189.4 562.7L190.4 558.2L190.7 552.5L191 552.1L191.3 552.1L191.6 552L193.2 551.6L196.6 550.8L197.8 550.8L198.8 551.2L211.5 552.9L218.4 554.9L227.3 561.4L228.7 562.5L235.8 568.1L236.3 568.7L237.1 569.6L238.3 572.2L240.5 577.1L240.7 577.6L240.7 579.4L240.7 580L239.5 582.1L238.7 582.5L237.2 587.8L236.7 590.5L236.7 591.1L236.7 591.4L237 597L238.4 601.5L234.6 609.2L233.1 611.4L229.4 616.2L228.8 616.5L228.5 616.7L227.4 616.8L226.4 617.2L223.1 618.5L222.8 618.8L222.5 619L222.4 619L218.1 623.3L213.6 628.4L207.8 630.2L206.8 630.4L205.1 630.4L204.5 630.3L203 629.7L200 630.9L199.2 631.4L193.2 634.9L192.9 635.3L192.6 635.7L191.1 639.3L189.3 645.6L187.8 651.5L188.7 651.7L189.2 651.9L189.8 652.2L189.9 652.3L190.1 652.3L192.5 654.8L194.1 656.5L194.4 656.9L194.3 657.5L193.2 660.1L191.9 662.4L191.2 663.6L189.1 665.4L188.4 666L181.1 678L176.8 683.9L169.1 678L152.3 666.5L145.8 661.6L143.5 659.7L129.6 647.9L122.5 642L113.1 634.4L103.2 627.9L98.6 625.1L95.2 623.1L88.4 619.4L70 609.7L54.6 601.8L52.9 600.9L49.1 599L45.2 597.1L42.8 596L40.6 595L33.5 592.3L25.8 588.7L14.2 583.4L13.9 583.3L10 581.6Z' },
  { name: 'Monte Romano', path: 'M452.3 735.3L449 738.9L445.3 746.6L445.5 747.3L445.4 747.9L445.4 749L445.1 751L444.3 753.8L443.6 755.6L442.3 758L441.3 759.4L439 761.7L438.2 761.8L437.5 761.7L435.6 761.2L434.4 760.8L433.7 760L433.4 759.1L433.4 758.5L433.5 758.3L433.6 757.9L433.7 757.6L434.2 757.2L434.3 757.1L431.6 752.1L420.2 755.7L415.4 760.9L413.4 764.6L407 765.1L406.7 759.3L405.8 754.8L404.8 751.5L404.6 750.9L403.4 748.7L400 743.2L396.6 738L393.3 733L386.1 730L385.7 729.9L384 729.4L383.2 729.1L381.5 728.2L379.5 726.5L377.5 723.2L377.7 722.5L381.2 719L384 713.3L384.2 711.8L384.6 709.5L384.7 707.6L384.7 707.1L384.6 705.8L384.4 704.6L384.3 703.9L385 700.2L386.5 691.5L388 684.3L389.7 681.1L385.5 671L387.4 665.1L388.2 662.7L388.4 659.3L381.1 655.3L379.4 654.8L382.2 652.1L383.2 646L383 645.9L382.1 645.5L381.7 645.2L381.5 645L381.4 643.8L382.2 640.4L383.3 635.4L383.8 634.6L384.1 634.2L384.4 634L384.9 633.6L385.3 633.6L385.8 633.9L385.9 634.1L386.3 634.4L387.3 635.5L387.6 635.9L387.7 636.6L387.8 637.2L387.7 637.6L387.6 638L387.5 638.6L387.6 638.8L387.7 639.2L388.1 639.4L388.2 639.4L388.3 639.5L389.5 639.4L391.1 639L393 638.4L396.9 634.3L398.3 632.3L398.9 631.5L399.1 631L399.1 630.1L398.8 628.2L398.6 627.2L398.5 626.8L398.3 626.3L397 624.4L396.7 624L397.6 617L401.4 607.1L403.7 605.7L407.5 603.8L409.7 596.3L412.1 591.9L413.9 589L416.9 584.6L421.7 579L429.5 562.4L432.3 554.4L434.2 547.2L441.8 532.2L444 529L445.7 527.3L450.3 530.8L459.8 528.1L470.7 523.9L482.4 521.3L483.5 523.4L480 534.4L478.3 539.4L476.1 558.5L474.6 566.5L475.9 571.7L476.4 572.6L477.3 574.8L477.5 575.5L477.4 576.2L477.2 576.8L476.4 577.7L473.3 581L469.9 583.2L466.8 583.4L463.4 585.4L459 589L457.1 591.2L455.5 594.2L453.8 598.2L452.2 601.4L446.6 607.2L443 610L434.2 616.1L427.8 619.9L426.2 624.1L425.7 627.5L425.7 628.7L426 631.6L426.1 632L427.3 638.8L428.2 643.4L429.1 654.9L428.1 665.7L427.6 671L427.3 670.7L426.3 670L426.2 669.9L425.9 669.9L424.4 670.1L424.2 670.5L427.2 677.3L433.4 689.1L439.2 696.9L440.9 698.1L445.6 705.5L447.6 709L449.5 713.1L452.5 720.9L452.6 720.9L452.9 722.2L452.7 723.4L452.5 724.3L450.8 728.9L449.9 731.1L449.5 732L449.3 732.5L448.8 733.8L452.3 735.3Z' },
  { name: 'Montefiascone', path: 'M523 305.7L526.3 303.8L526.9 303.9L528.8 306.3L530.3 309.4L531.3 311.5L531.3 314L531.4 316L533.8 319L534.1 319.2L534.7 319.6L534.8 319.7L535 319.8L542 320.1L542.9 319.8L544.5 319L551.6 322.1L551.9 322.6L559.1 327.5L562.1 328.8L562.6 326.8L566.8 326.5L567.7 326.4L569.6 326.5L570.4 326.7L572.2 327.2L572.6 327.4L572.8 327.5L573 327.6L573.2 327.9L573.3 328.3L577.4 342.5L584 344.6L591.1 357.3L597.9 368L597.7 381L598.8 386L600 392.8L599.6 393.3L592.2 400.8L585.1 407.9L570.6 419.3L566.4 418.2L564.8 419.8L564.3 420.3L560.7 424.1L560.6 424.2L559.7 425.2L559.7 425.3L558.7 426.5L560.4 431.1L561.2 434.7L558.1 435.7L557 435.7L552.9 436.1L551.9 436.3L551.1 436.5L550.7 436.8L550.5 437L548.2 440L547.9 440.6L547.4 441.8L544.7 448.7L537.6 456.9L532.3 462.6L524.1 471.6L519.1 476L515 477.6L514.2 477.6L513.6 477.3L512.2 475.7L509.8 472.4L504.8 463.2L504.5 461.3L504.7 460.4L505.7 456.8L506.8 452.1L507.5 447.1L507.9 444.2L507.8 443.9L507.4 443.2L506.3 442.5L505.8 442.5L505.6 442.5L505 442.6L504.6 442.6L504.1 442.7L503.7 442.8L503.2 442.8L502.9 442.7L502.6 442.2L502.4 441.6L502.2 440.6L501.9 437.7L501.9 432.6L502.4 429.1L504 422.1L504.7 419.4L505 416.3L504.7 414.2L504.5 413L504.2 412L498.5 404.4L492.8 399.2L477 399.2L475.4 399.3L474 393.8L470.2 383.4L482.5 346.8L470.1 341.6L468.4 341L469 312.4L470.1 312.7L507.9 323.2L509 323.4L509.1 323.4L509.2 323.5L509.3 323.5L511 323.4L511 323.3L511.7 323.2L512.5 323L512.7 322.9L514.2 322.4L515.5 321.9L520.4 318.5L522.9 316.7L520.7 308.1L519.5 304.1L520.9 304.3L523 305.7Z' },
  { name: 'Monterosi', path: 'M794.9 852.3L794.3 852.2L793.4 851.7L788.7 847.6L788.1 847.1L787.9 846.7L785.6 842.7L774.5 835.4L774 835.9L773.4 836.5L773.2 836.6L772.6 837L771.3 837.3L768.5 837.9L766.3 837.9L765.3 837.6L764.6 837.3L763.8 836.6L763.2 835.6L763.1 835L763.1 834.1L763.8 831.9L764.1 831L764.3 830.7L764.4 830.5L765.2 829.7L768.6 824.3L774.1 816.7L777.4 813.9L776.7 806.6L775.6 804.4L776.7 802.1L778.7 800.7L786.5 793.2L786.7 792.8L787.1 792.1L787.5 791.5L788.3 791L788.8 790.7L789.3 790.6L789.8 790.6L790.2 790.6L790.4 790.6L790.8 790.7L791.5 791L791.6 791.1L792.2 791.4L792.5 791.8L793.1 792.4L797.5 797.9L797.8 798.4L797.9 798.5L798 798.8L798.9 800.4L799.3 801.1L799.5 801.4L799.9 802.8L801.8 810.7L801.3 815.8L800.9 818.6L799.8 822.3L798.5 827.4L798.3 828.5L798.3 829.5L799.7 836.5L800.3 840.1L800.3 843.2L798.1 846L795.8 849.8L794.9 852.3Z' },
  { name: 'Nepi', path: 'M775.6 804.4L776.7 806.6L777.4 813.9L774.1 816.7L768.6 824.3L765.2 829.7L762.6 824.7L763.9 822.1L767.6 816.4L773.3 807.9L775.6 804.4ZM776.6 699.6L778.5 700.5L779.3 700.8L780.2 700.8L781.1 700.8L780.9 698.4L780.6 696.9L779.4 694.2L779.2 694L779.2 693.9L779.1 693.4L779.1 693.1L779.2 692.6L779.2 692.5L779.5 690.9L780.5 687.9L781.1 686.3L781.4 685.5L781.7 684.9L781.8 684.8L788.5 683.3L796.7 683L805.6 682.9L811.9 682.9L816.4 683L817.3 682.1L821.3 684.5L821.5 684.7L821.8 685.7L822 686.6L822.2 687.5L822.4 689.6L822.6 690.7L822.6 691.7L822.5 693L828 697L838.9 698.6L840.2 699.2L839.7 704.3L839.3 704.6L837.5 704.3L836.9 704.2L835.6 704.2L834.7 704.3L831.4 705.4L830.9 705.6L831.1 706.3L831.3 706.9L831.6 707.4L833.5 710.5L837.2 715.2L839.5 716.4L839.1 722.7L834.4 732.2L840.7 740.1L841.6 743.9L842.8 747.1L846.1 754.6L846.2 755L848.2 757.5L851 758.3L851.8 759.3L853.2 762.4L853.4 763.7L853 765.3L851.7 767.7L849.5 771L845.2 774.9L844 775.5L843.3 775.6L842 775.2L840.9 774.8L840.5 774.8L838.9 775.7L835.8 777.7L833.7 779.4L833 780L832.8 780.3L832.3 781.8L831.8 786.3L832.9 787.7L838.6 790.2L843.2 789.4L851.4 786.1L854.1 783.8L854.3 783.1L854.3 783L854.7 779.6L854.6 777.9L856.2 772.3L867.2 759.6L874.9 753.2L875.5 752.9L875.9 752.8L880.4 753.5L880.3 754.9L880 755.5L880.3 759.8L881.4 761.2L881 761.3L880.1 761.6L878.8 762.3L878.4 762.7L878 763.4L877.6 764L877.5 764.6L877.4 765.5L873.2 774.3L868.3 781.6L861.4 786.3L860.9 786.2L860.7 786.2L859.8 786.1L858.5 786.1L857.2 786.4L856.5 786.7L855.3 787.4L854.6 787.9L854.4 788.5L853.9 790.5L853.3 792.7L853.3 793.1L853.3 793.5L855.5 804L856.3 816.1L856.4 826L855.8 826.6L855.7 826.6L855.3 827.2L854.9 828.3L853.3 832.2L853.1 833L853.1 833.4L853 833.8L853 834.3L853.1 834.8L853.1 835.2L853.2 835.9L851.3 837.8L845 841.2L839.1 843.6L837.5 844.8L834 849.4L830.4 855.6L829.7 859.9L820.3 861.1L817.8 864.8L817 867.8L815.9 869L812.8 869L809.9 867.9L807 866L804.7 864.8L801.9 863.5L800.1 862.7L799.8 862.7L799.5 862.8L799.2 863.1L798.8 863.4L797.8 866L797.4 865.9L797 865.5L794.1 863.4L793.2 862.6L791.5 861L791.4 860.8L791.2 860L791.3 858.9L791.6 857.6L791.8 857.1L794.9 852.3L795.8 849.8L798.1 846L800.3 843.2L800.3 840.1L799.7 836.5L798.3 829.5L798.3 828.5L798.5 827.4L799.8 822.3L800.9 818.6L801.3 815.8L801.8 810.7L799.9 802.8L799.5 801.4L799.3 801.1L798.9 800.4L798 798.8L797.9 798.5L797.8 798.4L797.5 797.9L793.1 792.4L792.5 791.8L792.2 791.4L791.6 791.1L791.5 791L790.8 790.7L790.4 790.6L790.2 790.6L789.8 790.6L789.3 790.6L788.8 790.7L788.3 791L787.5 791.5L787.1 792.1L786.7 792.8L786.5 793.2L778.7 800.7L776.7 802.1L775.1 799.1L775.1 789.9L775.3 787.4L775.9 785.9L776.4 784.7L776.8 783.6L776.9 783.4L777 783.2L778.5 779.2L779.5 776.6L780.4 774L780.5 773.8L780.5 773.7L781.3 770.5L781.4 768.9L781.4 768.8L780.9 764.5L779.4 759.9L783.8 749.8L784.5 748L784.7 747.4L781.5 742.6L780.3 739.9L783 740.8L783.2 740.9L783.6 741L788.1 732.8L791.4 725.8L792.3 723.2L792.8 721.4L793.3 719.2L793.6 717.9L793.6 715.4L793.5 714.6L793.5 714.5L792.9 714L791.8 713.7L786.2 709.6L781.3 704.5L776.6 699.6Z' },
  { name: 'Onano', path: 'M335.1 250.6L338 243.1L339.3 239.5L339.3 239L339.4 238.3L339.4 238L339.4 237.7L339.4 236.4L339.4 235.9L339.4 235.3L339.3 234.6L339.3 234.1L339.1 232.9L339 232.4L338.8 231.7L338.5 231L336.9 228L332.4 222.1L330.7 220.2L325.4 219.3L318.1 217.6L317.2 215.6L316.4 206.5L317.4 196.6L314.4 180L312.4 174.4L313.8 171.8L314.4 171.9L316.3 172.2L316.8 172.3L317 172.3L326.9 172.9L327.5 172.9L328.1 172.9L328.8 172.8L329 172.8L329.5 172.7L331.3 172.3L332.2 172.1L335.3 159.1L338.6 143.5L339.1 143.9L340 145.4L344.7 156.7L345.8 160.5L346.1 162.6L348.8 166.6L352.4 171.3L353.2 172.3L353.8 172.8L361.9 178.8L367.1 180.8L366.3 182.3L364.4 185.8L363.4 188.8L362.8 190.5L360.4 199.7L358.9 205.9L356.7 215.7L356.4 217.5L356.4 217.9L356.1 221.6L356.2 222.3L356.4 222.9L357.3 225.4L358.2 227.9L358.1 231.2L357.7 234.5L357.6 235L357.1 237.4L355.8 243.7L353.2 256.8L353 256.6L351.4 255.6L351.2 255.5L345.8 253.1L343.1 252.1L340.8 251.2L337.9 250.5L337.4 250.4L337.3 250.4L335.1 250.6Z' },
  { name: 'Oriolo Romano', path: 'M625.9 799.7L626.5 800L628.1 800.8L629.4 801.5L630 802.2L633.9 807.4L642.5 815.9L644.9 818L646.5 819.2L648.2 820.3L649.5 821.3L650.4 821.8L650.7 822L657.4 826.3L660.5 827.8L661.8 828.1L663.5 828.2L666.3 828.7L667 829.2L667.4 829.8L668.4 831.5L668.7 832.9L667.9 834.8L665.8 841.3L665.6 842.5L665.4 842.7L665.4 842.8L664.9 843.4L660.3 847.1L659.3 847.8L658.7 848.3L657.7 848.9L656.7 849.4L655.7 849.9L654.7 850.3L653.5 850.8L651.1 851.3L649.5 854.8L649.1 856.7L646.5 858L645.7 858.4L645.1 858.8L644.6 859.5L641.8 865.2L638.5 867.7L638.5 866.8L638.2 865.5L637.8 864.6L637.2 863.4L636.6 862.4L635.2 860.6L631.9 856.9L622.9 850.7L621.9 850.1L620.7 850.7L600.6 850.4L594.4 850.1L593.6 844.4L596.4 837.4L605 829.8L613.1 822.6L623.6 806L625.9 799.7Z' },
  { name: 'Orte', path: 'M871.4 431.7L876 430.6L882.1 430.6L889.7 433.7L900 438.8L905.9 445.7L905.5 446.4L904.6 447.6L902.9 449.5L901.7 450.3L900.3 451.3L899.8 451.4L895.9 453.4L892.9 455.5L892.4 458.2L891.8 468.6L891.8 469L891.8 469.8L892.2 470.3L892.5 470.4L892.9 470.5L893.5 470.6L894.3 470.7L905.7 472.7L908.1 480.9L908.2 481L908.2 481.3L908.3 481.7L907.3 482.5L907.2 482.5L906.4 482.9L906.1 482.9L905.4 483.1L904.6 483.1L903.9 483.1L902.9 483.1L901.4 482.7L900.7 482.5L899.9 482.3L898.6 481.6L897.5 481.1L897.1 481.1L896.8 481.1L896.7 481.2L896.4 481.5L894.5 483.2L893.6 484.4L893.3 484.7L893 485.2L892.3 487.5L892.2 487.8L892.2 488L892.1 488.4L892.5 495L893.2 501.1L893.5 501.1L894.5 501.3L895 501.6L896.5 502.9L897.3 504.3L897.9 505.4L897.9 505.5L898.1 506.3L898.1 506.6L898.3 508.1L898.3 508.4L898.2 509.7L897.9 511.1L896.6 514.5L896.4 514.7L895 516.7L894.9 516.8L894.1 517.6L893 518.7L892.9 518.8L892.8 519L892.3 520.3L892.4 520.4L892.9 521.9L894.3 523.6L895 524.5L896 525.9L896.7 526.2L897.8 526.6L899.4 526.9L900.8 526.9L902.4 526.5L909 524L911.7 522.8L912.1 522.6L913.5 521.9L914.8 521.4L915.5 521.1L916.2 520.9L916.6 520.9L918.3 521L918.7 521.1L921.3 521.9L922.8 522.7L925.2 524.3L927.4 523.7L930.2 520.3L931.2 519.4L931.3 519.3L931.7 519L934.7 517.7L935.3 517.5L936.5 517.2L936.9 517.2L937.4 517.2L937.7 517.3L938.3 517.4L938.7 517.6L939.3 518.4L941.8 523.6L942 524.2L942.1 524.6L942.4 526.5L942.1 528.4L941.6 529.6L941 530.2L940.6 530.7L940.1 530.9L939.9 531L939.4 531.1L935.7 533.5L934.2 545.6L926.2 552.7L921.4 555.2L915.1 559L914.5 560.2L913.8 560.5L912.3 560.4L900 558.9L891.3 562.9L889.7 564.8L887.1 566.9L886.8 567L885.8 567.4L885.1 567.6L876.9 568.7L875.2 568.5L873.7 568L873 567.3L871 565.3L867.6 561.1L862.6 559.3L861.1 558.9L860.1 557.4L859.8 556.5L859.8 556.1L859.8 556L861.2 551.2L861.7 533.7L859.6 527.9L855.7 519.1L847.9 513.3L843.5 513.1L836.6 509.1L835.2 507.9L834.6 506.2L825.7 490.3L825.4 490.2L824.1 489.5L823 489L820.7 488.1L819.6 488.3L818.5 488.8L819.2 487.3L821.2 483L821.3 482.9L821.4 482.5L821 473.2L820.8 471.9L819.6 469.7L802.8 452L802.5 451.9L799.9 450.8L799.1 450.3L798.5 450L794 447.1L793.2 445.9L793.7 444.5L800.5 444.6L801.8 444.6L802.7 444.4L803.3 444.2L803.6 444.1L803.9 443.9L807.9 439.8L809 438.4L810.3 436.3L810.7 436L811 435.9L811.2 435.9L811.7 435.9L812.1 436L812.5 436.2L815.8 438.2L816.9 439L821.1 441.8L824.5 444.6L830.9 451.6L831.4 454L832.1 456L832.8 457.6L833.7 459.2L835.8 462.2L837 461.8L843.5 459.5L846.9 457.5L857.5 450.5L867 443L871.4 431.7Z' },
  { name: 'Piansano', path: 'M365.6 455.4L363.6 453.2L362 449.6L362.2 446.8L362.4 445.5L363.1 442.9L363 442.5L362.6 442.2L362.1 441.9L361.5 441.8L354.1 440.4L353.1 441.3L352 442.5L351.8 443.1L351.8 443.3L351.6 444L351.5 444.6L351.2 445.8L351.2 446.2L351.1 446.7L351.1 446.8L351.1 446.9L350.8 447.3L350.5 447.2L350.1 447.1L349.7 446.6L349.5 446.3L349.4 446L348.5 443L348.5 442.4L348.8 439.7L347.2 436.2L345 428.6L344.6 420.3L346.9 412.2L347.6 402.7L347.8 393L346 384.1L345.3 381.1L348.7 380.8L352 380.5L353.5 380.4L358.7 379.4L359.3 379.2L360 378.9L360.4 378.7L363 376.4L363.8 375.4L365.4 373.5L367.6 377.3L368.7 378.5L374.8 381L376.5 381.6L377.2 381.8L377.6 381.1L380.7 382L386.3 385.4L393.1 395L393.4 395.8L394.2 407.3L392.6 418L393.9 421.5L395.7 424.8L397.5 428.4L398 429.6L398.4 430.6L400.7 444.1L401.1 448.6L399.2 448.7L398.4 448.8L396.9 449.1L396.2 449.3L395.6 449.4L389 451.8L382.8 453.5L375.1 453.6L369.9 453.7L369 453.9L367.3 454.6L365.6 455.4Z' },
  { name: 'Pitigliano', path: 'M127.9 347.2L127 346.9L125.8 345.5L117 328L117 322.5L118.5 315.9L117.8 312.2L113.8 305.9L113.3 305.7L112.8 305.5L112.4 305.2L112 304.8L111.5 304.4L111.2 304.2L111.1 304L110.9 303.8L110.9 303.7L110.8 303.6L110.5 303.2L110.2 302.4L110.1 302L110 301.5L109.7 300.5L108.7 293L108.6 291.4L110 289.9L110.3 289.6L114.2 287.1L114.6 286.9L115.1 286.6L116 286.3L116.8 286.2L117.2 286.1L117.8 286.2L118.2 286.3L126.4 287.5L134.6 286L136.2 285.1L136.6 285.1L136.8 284.6L136.8 284.3L136.8 283.9L136.7 283.5L136.5 283.1L136.3 282.5L136 281.8L135.7 281.3L135.6 281.2L135.4 280.9L135.4 280.8L139.1 276.5L149.1 277.8L153.3 275.7L169.1 265.6L177.3 260.1L189.7 255.5L208.9 248.7L214 244.2L216.2 239.9L218.7 235.5L219.1 235L220.1 233.8L220.5 233.3L223.6 229.9L224.2 229.3L224.6 229L225.1 228.7L225.4 228.6L231.1 227.8L236.4 229L241.3 231.7L246.6 237.4L247.2 238.7L248.1 240.3L248.3 240.4L248.5 240.5L251.8 241.6L255.7 241.6L272.4 240.5L275.9 238.6L278.4 236.3L280.2 234.2L283.2 232.9L284.4 232.5L284.6 232.5L285 232.4L287.9 232L290 232.2L290.3 232.3L294.2 233.6L303.5 239.9L313.1 247L314.9 248.8L315.3 249.1L316.1 249.5L316.8 249.8L321.4 251.6L324.9 251.9L327.5 251.2L326.5 252.6L326.2 253L325.4 253.9L325.1 254.1L323.3 255.3L323 255.4L322.6 255.5L322.4 255.6L322.2 255.6L321.8 255.8L321.2 255.9L320.4 255.9L319.9 255.9L319.5 256L319 256.1L318.5 256.5L316.6 258.1L316.4 258.3L316.2 258.5L314.3 260.8L313.7 261.5L313.3 262.2L307.4 261.4L301.6 259.8L292.9 257.6L288.9 256.8L284.7 256L284.8 258.5L285.1 261L285.2 261.4L285.3 261.8L286.6 273.5L285.7 275.8L285.4 276.6L284 278.6L283.1 279.4L279.7 282.5L274.4 288.8L272.1 293L272.4 296.6L272.1 297L270.7 297.4L270 297.6L269.5 297.7L267.5 297.9L266.5 297.9L266 297.8L265.9 297.8L265.7 297.8L264.8 297.6L264.3 297.3L264 297.1L263.7 296.4L263.6 295.9L263.6 295.4L263.6 294.6L263.6 293.9L263.6 293.2L263.7 292.4L263.7 291.8L263 291.7L259.6 291.5L256.9 291.7L248.6 292.8L247 295.9L242.8 300.2L239.5 303.6L238.3 304.2L237.1 304.8L236.1 305L231.8 305.9L223.8 309.4L220.7 311.2L221.9 314.3L223.8 317.5L225.1 320.3L226 322.9L226.1 324.1L222.4 327.9L220.5 329.5L217.5 331.5L210 335L209.1 335L208.4 334.9L208 334.8L207.5 334.5L207.2 334.4L207.1 334.3L206.7 334.1L204.9 333.9L201.1 333.8L198.6 336L196.1 340.3L191.3 344L189.7 345.2L187.6 346.6L181.6 348.4L178 347L178 346.2L177.6 345.2L177.5 344.9L177.2 344.6L175.8 343.5L175.2 343.2L175.1 343.1L173.9 342.9L173.5 342.9L173.2 342.9L172.7 342.9L172.4 343L172.3 343L171.5 343.2L171.4 343.3L171.2 343.4L170.9 343.5L170.5 343.7L169.7 344.6L165.9 349.6L163.3 353.1L161.3 357.5L160.8 358.1L160.4 358.4L160.3 358.3L160.1 358.1L159.3 357.3L158.5 356.5L158.2 356.2L156.5 354.3L156 353.5L155.7 353L155.6 352.2L155.5 351.5L155.5 350.9L155.5 350.7L155.3 349L155.1 347.5L154.2 346.5L152.3 345.2L151.9 345L151.8 344.9L151.3 344.7L151.1 344.6L146.4 343L137.7 340.8L129.5 345L128.1 346L127.9 347.2Z' },
  { name: 'Proceno', path: 'M281.3 74.5L283.8 71.4L283.8 71.3L284.3 70.4L284.6 69.8L284.7 69.4L284.9 68.6L285 68.2L285.1 68L285.2 67.5L285.3 66.9L286.8 58.8L287.6 55L287.7 54.8L288 54L292.3 47.3L298.4 42L302 37.6L302.3 36.6L302.3 36.4L301.9 32L302.4 31.7L307.2 30.6L307.5 30.7L308.1 30.9L308.4 31L308.6 31.1L308.7 31.1L318.9 37.8L322.9 41.7L333.8 55.3L333.3 58.9L335.2 62.2L336.3 62.9L337 63.2L339.6 60.5L340.7 58.7L341.2 57.2L341.4 50.3L341.2 49.7L341.2 49.6L341 49.2L340.8 48.2L346.1 45.5L346.7 44.3L346.9 43.8L347.1 43.6L347.3 43.4L349.4 42.5L351.4 42.1L352.9 41.9L353.8 41.9L354.6 42L355.2 42.2L360.8 44.1L361.6 44.5L361.9 45L364.5 50.4L367.7 61.1L372.1 77.7L371.8 84.4L371.4 85.6L371.4 85.7L371.2 86.9L371.2 87L371.3 89L371.3 91.1L372.4 104.5L373.7 111.9L373.7 112L373.7 112.3L373 113L372.8 113.2L372.2 113.8L370.3 115.1L369.3 115.7L368 116.4L366.4 117.3L361.6 119.8L360.4 120.3L357.1 120L353.8 120.6L352.1 120.9L348.5 122.6L348.1 123L347.9 123.4L347.9 124.2L346.1 124.5L345.6 124.5L345 124.6L344.7 124.6L344.4 124.5L343.9 124.5L343.3 124.2L343.1 124L343 123.6L342.9 123.2L342.9 122.9L342.9 122.8L342.9 121.9L343 121.5L342.8 120.3L342.2 119L341.6 118L338.7 115L337.1 114.5L331.1 112.7L324.9 111.5L320.5 110.9L316 110L311.9 108.9L311.6 108.6L311.6 107.9L311.5 107.5L311.5 106.6L311.5 106.3L311.5 106.2L311.5 105.9L311.6 105.6L312 104.8L312.1 104.4L312.2 104.3L312.7 103.6L309.7 97.8L300.2 86.7L298.3 82.9L298.2 82.9L298 82.6L297.9 82.6L297.9 82.5L297.1 82L296.7 81.8L296 82.1L291.4 79L285.2 77.4L281.3 74.5Z' },
  { name: 'Ronciglione', path: 'M698.9 718.3L698.4 714.9L697.8 713.3L695.8 709L695 708.1L689.6 702.6L687.9 701.5L683.8 699.3L681.5 699L673.3 698.4L656.9 694.5L651.2 692.4L636.8 686.2L626.4 684.2L624.2 682.5L624 681.5L630 673.5L626.6 666.4L626.8 666L632.6 663.7L636.8 662L637.5 661.8L638.3 661.7L639.9 661.2L640.8 660.7L642.5 659.3L643.5 657.2L643.9 656.1L644.3 652.9L645.1 644.9L645.8 649.1L646.2 650.1L646.7 651.1L647.1 651.7L647.6 652.2L648.5 652.7L652.5 654.8L653.9 655.4L654.8 655.9L655.2 656L669.6 660.9L695.2 669.8L709.1 669.8L719.8 668.7L724.9 668.4L731.6 670.5L732 670.6L732.5 671.3L732.9 671.7L733.1 672.2L733.8 674.4L734.4 677.2L740.6 680.5L748.5 683.4L750.2 683.8L751.2 684.1L752.7 684.4L753.5 684.5L755.9 684.3L756.5 684L765.4 685L777.9 692.6L778.3 692.9L778.5 693.1L778.7 693.3L778.7 693.8L778.3 696.4L778.2 697.1L778.1 697.3L778 697.5L776.6 699.6L781.3 704.5L786.2 709.6L791.8 713.7L792.9 714L793.5 714.5L793.5 714.6L793.6 715.4L793.6 717.9L793.3 719.2L792.8 721.4L792.3 723.2L791.4 725.8L788.1 732.8L783.6 741L783.2 740.9L783 740.8L780.3 739.9L773.1 738.5L761.9 733.3L761.8 732.8L761.5 732.4L759.3 729.9L754.2 724.2L751.1 723L738.3 720.6L737.8 720.5L735.3 720.4L728.5 720.9L724.9 721L719.8 717.9L719.4 717.6L719 717.2L704.3 719.1L698.9 718.3Z' },
  { name: 'San Lorenzo Nuovo', path: 'M446.5 175.1L446.3 175.7L446.3 175.8L446.4 176.2L446.4 176.3L446.5 176.4L446.7 176.6L451.4 179.8L457 181.9L457.6 182L458 182.1L459.5 182.6L461.8 183.5L462.8 183.9L467.1 186L467 186.6L466.2 189.1L466.1 189.2L465.7 189.7L461.2 198.4L460 201.3L458.1 206.8L456.9 212.3L456.6 215.1L456.1 219.9L455.6 222.8L455.5 223.1L454.5 224.7L450.1 231L444.3 235.1L444.7 247.7L469 312.4L465.7 307.5L427.9 251.7L421.1 244.1L419.9 242.5L419.4 241.8L419 241L418.9 240.8L418.2 239.4L420.5 234.9L420 228L416.6 221.6L415 217.1L411.6 202.5L417.1 201.5L418.5 199.3L418.6 196.5L414 182.9L415.2 177.6L415.7 178.1L416.5 179.2L417.4 180.1L420.3 178.6L427.5 175.8L431.7 174.5L434.4 173.6L436.4 174.2L440.9 175L446.5 175.1Z' },
  { name: 'Soriano nel Cimino', path: 'M782.5 453.9L783.3 455.7L783.7 459.9L783.8 460.8L783.3 464L782.9 465.7L783.4 472.3L785.4 478.8L785.3 479.4L785 481L784.8 481.6L784.5 482.2L783.8 483L781 485.6L779.3 486.4L780.4 490.3L784.2 493.8L788 495.5L792.4 497.1L793.3 497.3L797.4 497.4L793.8 503L791.2 507.2L792.3 518.4L792.3 519.7L792.2 520.7L791.6 522.3L789.6 527.3L788 532.2L787.5 533.9L784.8 537.2L780.1 543.9L770.1 549.8L767.7 550.1L763.9 549.9L763.1 552.2L761 560.3L759.4 561.9L747.1 563.5L743.6 562.7L740.7 560.2L727.4 554L725.6 553.3L724 553L720.3 552.3L716.6 551.7L714.5 551.4L709.3 551.2L705.9 552.1L694.5 564L692.3 566.8L690.6 569.4L689.5 571.1L688.8 570.4L688.7 570.2L688.5 569.9L688.3 569.6L684.9 563.2L684.2 561.7L683.3 560L682.2 556.7L681.9 555.4L682.4 553.5L683 551.8L683.6 550.8L684.4 549.3L685.4 548L686 540.8L685 537.9L687.7 533.8L688.6 530L689.2 523.9L689.2 522.1L688.7 521.1L691.1 509.7L690.5 492.3L692.4 488.5L694.4 486.9L694.5 486.8L694.8 486.4L695.1 486L695.6 485.2L695.7 485.1L696 484.5L696.6 480.3L696.3 475.8L696.1 472.5L694.3 465.3L691.8 461.3L689.9 457.7L688.3 454.8L687.7 452L688.6 450.5L692.5 448.5L696.2 447.2L696.4 447.4L696.9 447.7L697.6 448.2L700.1 449.4L700.7 449.7L704 450.6L709.1 449.8L710.6 449.2L711.2 448.7L712.2 447.6L712.6 447.1L715.4 440.8L716 440.2L716.6 439.8L717.8 439.7L719.2 439.9L721.8 440.7L722.4 441L723.1 442.7L723.5 445.1L724.9 453.8L724.1 457.6L723.7 458.2L723.3 458.6L723.2 459L722.6 461.8L722.4 464.6L722.5 466.4L729.9 473.6L737.9 473.3L742.3 470.6L743 469.3L743.4 466.7L743.6 465.3L744 463.3L744.2 462.7L748 458.2L756.1 455L759.4 450.8L766.4 449.2L770 448.9L771 448.8L772 448.8L773 448.9L774.4 449.9L781.2 453.2L782.5 453.9Z' },
  { name: 'Sutri', path: 'M711.6 818.7L711.1 816.7L710.5 813.3L711.9 807.4L712.4 807.1L712.7 806.8L712.8 806.4L713.1 805.2L713.3 802.8L713.5 799.6L713.3 798.6L711.7 794.1L709.7 788.4L708.7 785.7L708.5 781.1L708.5 780.5L709.3 776.7L710.3 772L711.2 770.1L709.4 768.1L707 766.4L697.5 763.6L692 762.6L687.8 761.9L683.8 761L680.8 759.6L679.7 758.8L686.2 750.7L695.2 739.3L696.1 737.7L698.3 732.4L699.7 725.2L698.9 718.3L704.3 719.1L719 717.2L719.4 717.6L719.8 717.9L724.9 721L728.5 720.9L735.3 720.4L737.8 720.5L738.3 720.6L751.1 723L754.2 724.2L759.3 729.9L761.5 732.4L761.8 732.8L761.9 733.3L773.1 738.5L780.3 739.9L781.5 742.6L784.7 747.4L784.5 748L783.8 749.8L779.4 759.9L780.9 764.5L781.4 768.8L781.4 768.9L781.3 770.5L780.5 773.7L780.5 773.8L780.4 774L779.5 776.6L778.5 779.2L777 783.2L776.9 783.4L776.8 783.6L776.4 784.7L775.9 785.9L775.3 787.4L775.1 789.9L775.1 799.1L776.7 802.1L775.6 804.4L773.3 807.9L767.6 816.4L763.9 822.1L762.6 824.7L756.3 826.5L749.8 828.7L748.4 829.3L745 830.6L743 831.1L741.4 831.1L739.9 831L739.6 831L738.7 831L738.2 831L736.6 830.9L729.5 830.6L724.6 826.5L717.8 823.1L716 822.5L713.1 820.3L712.2 819.4L711.7 818.7L711.6 818.7Z' },
  { name: 'Tarquinia', path: 'M176.8 683.9L181.1 678L188.4 666L189.1 665.4L191.2 663.6L191.9 662.4L193.2 660.1L194.3 657.5L194.4 656.9L194.1 656.5L192.5 654.8L190.1 652.3L189.9 652.3L189.8 652.2L189.2 651.9L188.7 651.7L187.8 651.5L189.3 645.6L191.1 639.3L192.6 635.7L192.9 635.3L193.2 634.9L199.2 631.4L200 630.9L203 629.7L204.5 630.3L205.1 630.4L206.8 630.4L207.8 630.2L213.6 628.4L218.1 623.3L222.4 619L222.5 619L222.8 618.8L223.1 618.5L226.4 617.2L227.4 616.8L228.5 627.1L232.4 635.5L238.2 644.3L240.9 647.9L243.1 650.4L244.4 650.5L246.5 650.2L247 650L259.7 634.9L264.2 629L271.3 619.5L277.2 614.9L285 608.3L286.9 604.8L287.4 603.6L289.3 602.1L291.1 601.1L292.4 600.4L293.9 599.6L294.8 599.2L295.8 598.9L299.7 597.5L302 597L303.1 596.8L304.2 596.8L305.5 597L306.5 597.4L308.2 598.1L315.7 602.8L320.7 605.9L321.6 606.7L322.2 607.8L322.6 609.5L322.5 610.7L322.3 611.3L321.3 613L320.2 614.2L317.8 616.4L316.8 617.2L312.9 620.6L312.2 621.1L311.6 621.4L310.9 631.8L313.6 647.2L314 655.9L313.1 663.1L312.9 663.6L312.9 664L313.2 668L313.4 669.8L313.5 669.8L313.8 670L314.1 670.1L316.3 670.3L318.7 669.9L319.6 669.4L320.7 668.7L321.4 668.1L322.1 667.8L322.7 667.4L323.4 667.2L326.7 667.2L331.1 672.6L332 674.1L332.3 674.9L332.5 675.6L338.9 679.4L343.1 681.5L347.1 680.2L359.7 675.8L366.5 675.5L366.9 675L367.6 673.7L366 671.9L360 666.4L364.1 662.4L372.4 660.6L379.4 654.8L381.1 655.3L388.4 659.3L388.2 662.7L387.4 665.1L385.5 671L389.7 681.1L388 684.3L386.5 691.5L385 700.2L384.3 703.9L384.4 704.6L384.6 705.8L384.7 707.1L384.7 707.6L384.6 709.5L384.2 711.8L384 713.3L381.2 719L377.7 722.5L377.5 723.2L379.5 726.5L381.5 728.2L383.2 729.1L384 729.4L385.7 729.9L386.1 730L393.3 733L396.6 738L400 743.2L403.4 748.7L404.6 750.9L404.8 751.5L405.8 754.8L406.7 759.3L407 765.1L406.6 764.9L405.3 765.7L404.8 766.1L403.5 767.4L403.8 768.6L404.1 768.7L405.5 769L405.8 770L405.8 770.1L405.5 771L405.5 771.4L403.2 774.9L401 777L398.1 779L395.6 787.8L393.9 789.5L391.3 793.7L391.2 795.2L392.7 800.9L394.1 802.8L391.6 805.8L378.5 816.4L375.1 822.8L374.4 824.7L372.7 827.7L367.7 832.5L362.2 835L358.6 840.2L356.4 843.3L356.2 843.8L356 844.4L356 845.4L356.2 846.1L356.6 846.8L357.7 850L359.2 854.4L359.2 855.3L356.7 862.9L355.6 864.6L354 866.7L353.3 867.4L351.7 868.7L351.6 868.6L349.5 866.8L347.7 865.6L334.1 857.1L322.1 851.9L305.3 847.2L300.9 847.9L290.4 850L282.4 849.6L280.7 850.1L279.1 850.7L272.4 853L270.1 854.3L270.4 852.9L271.8 846.6L273.3 844.2L274.3 843.1L275.7 841.3L275.8 840.4L275.7 839.7L275.2 838.4L274 836.3L272.9 834.9L267.9 828.5L266.7 827L265.7 825.9L264.6 825L263.1 823.7L258.3 815.6L253.3 804.6L248.4 792.2L246 782.8L244.5 778.9L244.1 778L243 775.8L236.3 762.1L233.7 758L231.8 755.7L229.4 753L228.7 752.2L225.7 749.9L220.5 743.3L215.2 734.8L214 732.9L213.4 731.6L210.9 725.9L209.5 722.5L209.1 721.6L208.3 719.9L207.4 718.2L207.1 717.7L205.9 716.2L202.6 712.2L193.2 701.2L185.2 692.3L176.8 683.9Z' },
  { name: 'Tessennano', path: 'M335.2 446.2L335.7 450.5L333.3 463.3L332.9 472.8L333.5 474.3L333.7 475.3L333.3 476.3L331.2 480.7L330.7 481.8L323.9 493.3L314.8 500L313.5 499.9L312.4 500.3L312.3 500.4L311.7 501.4L309.8 505.3L306 515.2L305.5 516.9L292.1 514.3L293.3 512.1L295.5 506.9L297.6 493.5L297.7 486.8L296.5 483.7L296.2 482.3L296.2 481.5L296.3 480.8L297.2 477.2L297.5 476.3L298.1 475L304.4 460.9L307.9 457.2L310.5 453.5L311.1 452.3L317.5 451.2L326 444L330.8 438.3L337.8 439L335.2 446.2Z' },
  { name: 'Tuscania', path: 'M305.5 516.9L311.9 516.7L316.5 516.6L317.2 516.7L321 517.5L323.5 518.1L326.4 519.2L335.4 515.6L337.2 511.7L342.8 508.8L345.6 507.6L348.5 506.9L354.7 503.7L362.4 498.5L366.7 495.4L367.4 494.8L370.1 490.6L372.6 483.4L373.2 480.3L373.1 479.3L372.8 478.7L368.6 466.9L365.6 455.4L367.3 454.6L369 453.9L369.9 453.7L375.1 453.6L382.8 453.5L389 451.8L395.6 449.4L396.2 449.3L396.9 449.1L398.4 448.8L399.2 448.7L401.1 448.6L405 447.7L412.1 448.2L412 449.4L412 450.2L412.2 450.8L412.4 451.2L415 454.3L415.5 454.3L424.6 448.4L431 446.6L431.2 447.8L432.8 448.4L439.5 449.6L444.3 450.4L447.8 450.9L448.3 453.8L449 460.5L449.5 475.3L450.9 484.8L451 487.3L450.8 489.2L450.5 490.4L449.2 495.2L448.3 498L448 498.6L448 498.7L445.6 510.6L443.9 518.8L445.7 527.3L444 529L441.8 532.2L434.2 547.2L432.3 554.4L429.5 562.4L421.7 579L416.9 584.6L413.9 589L412.1 591.9L409.7 596.3L407.5 603.8L403.7 605.7L401.4 607.1L397.6 617L396.7 624L397 624.4L398.3 626.3L398.5 626.8L398.6 627.2L398.8 628.2L399.1 630.1L399.1 631L398.9 631.5L398.3 632.3L396.9 634.3L393 638.4L391.1 639L389.5 639.4L388.3 639.5L388.2 639.4L388.1 639.4L387.7 639.2L387.6 638.8L387.5 638.6L387.6 638L387.7 637.6L387.8 637.2L387.7 636.6L387.6 635.9L387.3 635.5L386.3 634.4L385.9 634.1L385.8 633.9L385.3 633.6L384.9 633.6L384.4 634L384.1 634.2L383.8 634.6L383.3 635.4L382.2 640.4L381.4 643.8L381.5 645L381.7 645.2L382.1 645.5L383 645.9L383.2 646L382.2 652.1L379.4 654.8L372.4 660.6L364.1 662.4L360 666.4L366 671.9L367.6 673.7L366.9 675L366.5 675.5L359.7 675.8L347.1 680.2L343.1 681.5L338.9 679.4L332.5 675.6L332.3 674.9L332 674.1L331.1 672.6L326.7 667.2L323.4 667.2L322.7 667.4L322.1 667.8L321.4 668.1L320.7 668.7L319.6 669.4L318.7 669.9L316.3 670.3L314.1 670.1L313.8 670L313.5 669.8L313.4 669.8L313.2 668L312.9 664L312.9 663.6L313.1 663.1L314 655.9L313.6 647.2L310.9 631.8L311.6 621.4L312.2 621.1L312.9 620.6L316.8 617.2L317.8 616.4L320.2 614.2L321.3 613L322.3 611.3L322.5 610.7L322.6 609.5L322.2 607.8L321.6 606.7L320.7 605.9L315.7 602.8L308.2 598.1L306.5 597.4L305.5 597L304.2 596.8L303.1 596.8L302 597L299.7 597.5L295.8 598.9L294.8 599.2L293.9 599.6L292.4 600.4L291.1 601.1L289.3 602.1L287.4 603.6L286.9 604.8L285 608.3L277.2 614.9L271.3 619.5L264.2 629L259.7 634.9L247 650L246.5 650.2L244.4 650.5L243.1 650.4L240.9 647.9L238.2 644.3L232.4 635.5L228.5 627.1L227.4 616.8L228.5 616.7L228.8 616.5L229.4 616.2L233.1 611.4L234.6 609.2L238.4 601.5L237 597L236.7 591.4L236.7 591.1L236.7 590.5L237.2 587.8L238.7 582.5L239.5 582.1L243.3 582.3L244.1 582.5L248.8 584.2L250 584.9L251.9 585.9L252.4 587.4L253.2 589L256.7 588.7L258.5 588L258.7 587.9L259 587.7L259.6 586.8L260.3 584.7L260.5 583.4L260.6 579.3L264.2 571.8L271.4 564L274.5 561L278.9 558L283 553.6L289.5 544.4L290.9 526.5L291.3 518.4L292.1 514.3L305.5 516.9Z' },
  { name: 'Valentano', path: 'M272.4 296.6L272.1 293L274.4 288.8L279.7 282.5L283.1 279.4L284 278.6L285.4 276.6L285.7 275.8L286.6 273.5L285.3 261.8L285.2 261.4L285.1 261L284.8 258.5L284.7 256L288.9 256.8L292.9 257.6L301.6 259.8L307.4 261.4L313.3 262.2L315.4 265.9L315.5 266.2L315.8 267.5L315.9 268L316 269.7L316 271L315.9 273.2L315.7 277L315.2 280.7L314.8 283.1L314.6 289.6L314.7 295.5L315.3 298.3L316 299.3L316.2 299.5L316.4 299.7L316.5 299.9L323.7 307.7L323.9 307.8L326.4 308.9L328.9 309.9L329.9 310.4L330.5 310.6L332 311L333.6 311.5L337.2 311.7L341.6 311.4L344.8 310.8L348.1 310.2L355.4 310.8L355.5 310.8L363.8 312.9L365.7 313.5L363.9 316.6L363.7 317L363.6 317.3L363.5 317.5L363.3 318.1L363.3 318.2L363.3 318.8L363.4 319.3L364.3 325.1L365.2 329.7L366.2 333.8L366.8 335.4L367.4 337.3L370.7 347.7L373 362L372.9 362.5L372.2 363.8L370.6 365.7L370.3 366L370 366.3L369 366.9L368.3 367.8L368.1 368.1L365.6 372.2L365.4 373.5L363.8 375.4L363 376.4L360.4 378.7L360 378.9L359.3 379.2L358.7 379.4L353.5 380.4L352 380.5L348.7 380.8L345.3 381.1L330.4 374.7L331.2 371.5L331.4 370.5L331.3 369.8L331 368.9L330.9 368.7L330.6 368.4L329.9 368.1L329.9 368L329.3 367.9L328.7 367.8L327.7 367.7L315.8 350.9L307.7 344.5L301.4 342.8L302.4 341.7L305.7 337.8L307.4 335.1L309.5 327.7L310.1 320.2L309.7 317L308.6 315.6L308.6 315.5L308.5 315.4L307.9 314.7L297.5 304.1L296.5 303.8L295.9 304L292.8 306.8L290.9 308.8L290.9 309.1L290.7 309.5L290.4 310L289.8 310.5L289.1 310.6L283.4 310.9L282.3 310.7L280.9 310.2L279.4 308.9L273.1 298.3L272.4 296.6Z' },
  { name: 'Vallerano', path: 'M710.6 616.5L712.1 613.2L715.7 605.9L717.6 603.5L718 603L718.4 602.9L718.7 602.8L720.1 602.9L729.5 597.1L737.5 591.1L739.8 588L742.9 567.2L743.6 562.7L747.1 563.5L759.4 561.9L761 560.3L763.1 552.2L763.9 549.9L766.5 554.5L768.7 559.2L770.3 563.6L770.4 564.1L770.4 564.6L770.4 565L770.2 565.8L769.9 565.8L769.4 565.6L766.6 568.1L762 573.5L763.6 581.3L764.8 586.5L767.7 589.3L772.4 593.9L775.3 594.9L780.2 596.5L781 596.8L781.8 597.2L783.6 598.1L784.1 598.7L785.7 602.6L785.8 603.6L785.7 604.3L782 603.3L777.4 602.6L771.9 603.3L769.6 603.8L767.1 604.5L767 604.6L766.7 604.9L766.4 605.3L766.2 605.7L765.9 606.4L765.8 606.7L765.7 607.2L765.7 607.8L765.5 610.8L765.5 612.9L765.3 615.1L765.1 615.4L759.5 617L754.5 612.2L749.6 610.4L742.4 611.2L732.5 613.5L728.1 615.5L726 615.8L712.3 618.2L711.6 618.1L711.3 617.9L710.8 617.4L710.6 616.5Z' },
  { name: 'Vasanello', path: 'M797.4 497.4L802.3 498.3L812.3 496.4L812.9 496.1L814.6 494.4L814.9 494.1L815.4 493.4L818.5 488.8L819.6 488.3L820.7 488.1L823 489L824.1 489.5L825.4 490.2L825.7 490.3L834.6 506.2L835.2 507.9L836.6 509.1L843.5 513.1L847.9 513.3L855.7 519.1L859.6 527.9L861.7 533.7L861.2 551.2L859.8 556L859.8 556.1L859.8 556.5L860.1 557.4L861.1 558.9L857.8 561.6L856.2 568L855.7 569.9L855.3 571.4L855.2 571.5L855 571.9L854.9 571.9L854.8 572L854.2 571.8L847.5 567.7L846.8 567.3L846 566.7L845.2 565.9L844.8 565.3L843.7 563.4L841.7 560.7L839.2 558.5L834.5 554.6L833.8 554.1L832.6 553.6L831.2 553L830.5 552.8L829.5 552.6L824.7 551.6L823.5 551.5L811 550.4L806.7 550.7L803.8 551.5L801.3 551.6L800.3 547.8L800.1 545.2L797.1 538.2L791.6 535.9L787.5 533.9L788 532.2L789.6 527.3L791.6 522.3L792.2 520.7L792.3 519.7L792.3 518.4L791.2 507.2L793.8 503L797.4 497.4Z' },
  { name: 'Vejano', path: 'M511.9 837.6L512.6 837.2L512.6 837.1L513.3 836.7L513.5 836.6L513.9 836.6L516.7 836.5L517.8 836.5L521.3 837L525.1 838.8L526.4 839.1L527.6 833L528.4 826.7L529.2 822.7L529.5 820.9L529.8 820.1L530.1 819.5L530.2 819.2L530.3 818.9L530.4 818.8L532.3 819L534.4 819.5L535.5 819.8L534.6 822.1L533.7 824.5L533.5 828.5L534.7 840.8L536.9 844.7L537.8 845.3L539 846.3L539.9 847.3L540.5 848.5L542.1 853.4L542.2 854.2L542.5 858.1L541.1 860.9L536.2 859.6L520.8 854.7L516.1 853.8L514.5 850.1L513 842.8L511.9 837.6ZM566 783.6L567.2 784L567.5 784L569.2 784.4L572.9 784.3L574.3 784.2L574.6 783.9L574.4 782.1L574 780.1L573.8 779.4L573.8 778.9L573.8 778.7L574 777.9L574.3 776.1L575.6 772.2L576.7 770.6L589.9 761.9L592.1 760.8L592.9 760.7L595.3 761.3L596.3 762.1L597.8 764.2L598.3 764.8L598.5 765.1L598.7 765.4L599.2 766.2L599.4 766.6L600.8 769.2L601.2 770.6L601.2 772L601.2 773L605.5 773L607.4 767.1L608.5 764.3L611.6 758.4L614.4 753.7L620.6 746L623.4 741.3L624.8 741.5L625.8 741.8L626 741.9L626.7 742.1L626.9 742.3L627.1 742.5L627.4 742.9L632.3 749.2L633.1 750.8L633.4 751.7L634.6 756.8L634.8 760.6L634.4 762.1L634.4 764.3L634.6 765.3L635 766.1L635.6 766.7L636.5 767L636.2 768.1L636 768.7L635.7 769.7L634.7 772.2L634.4 772.6L633.9 773L632.7 773.7L626.3 781.1L624.2 796.7L624.2 797.4L624.3 797.8L624.5 798.4L624.9 799.1L625.1 799.5L625.9 799.7L623.6 806L613.1 822.6L605 829.8L596.4 837.4L593.6 844.4L594.4 850.1L588.4 850.2L579.8 848.7L579.4 847.9L579.2 847.8L578.8 847.2L578.1 846.7L577.9 846.6L577.5 846.5L576 846.4L572.6 846.3L571.4 846.3L570 846.4L569.3 846.5L566.9 846.9L564.9 845.5L558 841.6L548.7 836.4L548.7 835.3L550 828.1L551.7 818.8L551.8 818.4L551.8 818.2L552.2 817.8L553.4 816.7L556.3 814.4L565.2 803.7L567 800.2L568.3 794.6L568.3 793.8L568.2 793.3L567.1 787.7L566.6 785.7L566 783.6Z' },
  { name: 'Vetralla', path: 'M612.8 704.5L607.5 704.7L597.9 704.2L597.4 704L595.9 703.3L594.8 702.9L593.6 702.4L592.8 702.1L592.4 702L592 702L590.3 701.7L589.4 701.7L584.9 702.8L582.6 703.4L580.1 704.6L576.9 706.1L576.1 706.4L576 706.5L573.4 707.4L572.6 707.6L572.4 706.3L568.5 699.7L566.2 696.4L558.5 690.2L551.4 687.7L542.7 684.6L541.7 684.2L539.7 682.8L537.5 681.3L536.8 680.9L535.2 680.5L534.6 680.5L533.9 680.6L533.7 680.7L533.2 680.7L514.7 686.1L512 689.8L511.9 689.9L511.8 690.1L511.4 690.5L511 691.1L509.7 693.2L506.9 697.7L504 701.1L501.3 702.6L495.7 703L495.1 703L492.8 702L490 700.2L485.7 698.5L485.9 705.7L484.3 709.2L476.3 722.7L471 726.2L464.6 725.3L463.9 725L463.1 724.8L462.2 724.9L461.6 725.2L460.7 725.9L453.8 732.7L452.3 735.3L448.8 733.8L449.3 732.5L449.5 732L449.9 731.1L450.8 728.9L452.5 724.3L452.7 723.4L452.9 722.2L452.6 720.9L452.5 720.9L449.5 713.1L447.6 709L445.6 705.5L440.9 698.1L439.2 696.9L433.4 689.1L427.2 677.3L424.2 670.5L424.4 670.1L425.9 669.9L426.2 669.9L426.3 670L427.3 670.7L427.6 671L429.7 672.5L435.1 675.7L436.9 676.3L439.3 676.4L440.9 676.4L441 676.4L443 672.4L443.2 672.1L443.3 671.6L443.4 671.6L443.5 671.2L443.5 670.8L443.8 668.9L443.9 667.2L444.1 666.6L444.2 666.3L444.3 666L446.7 662L448.5 659.1L449.9 657.1L451.6 654.9L452.7 653.6L453.9 652.2L455.6 651.5L458.9 650.3L468.3 648.4L472.9 650.7L475.2 651.1L476.3 650.9L479.9 645.1L481.7 642L483.3 639.1L485.8 633.7L489.5 626.6L491.3 623.8L493.9 622.9L495.1 622.6L496 622.7L497.5 623L498.5 623.7L500 624.6L500.4 624.7L501.7 625L503.1 625.2L503.4 625.2L505.2 625.1L511.2 623.4L516.5 619L521 610.9L532.1 610.4L541 612.7L547.1 616.5L551.8 617.6L558.5 618.5L559.9 618.7L560.4 618.7L563.8 618L564.3 617.8L565 617.5L565.2 617.1L571.8 618.6L581.6 621.4L612.8 627.4L614.4 627.5L618.3 627.5L627.8 629.7L630.3 629.8L631.8 629.9L633.3 629.9L634 629.8L636.4 635.4L636.6 635.7L638.2 638.1L638.3 638.3L639.1 639L640.7 640.2L642 641.3L644.2 643.3L645.1 644.9L644.3 652.9L643.9 656.1L643.5 657.2L642.5 659.3L640.8 660.7L639.9 661.2L638.3 661.7L637.5 661.8L636.8 662L632.6 663.7L626.8 666L626.6 666.4L618.1 671.6L624 681.5L624.2 682.5L622.1 682.6L620.9 682.8L620.2 682.9L619.1 683.1L617.3 683.4L616.5 683.7L615 696.7L612.8 704.5Z' },
  { name: 'Vignanello', path: 'M805.2 560.4L804.8 561.1L804.4 561.6L804 562.2L803.6 562.7L802.4 565.7L802.2 566.6L802.2 567.2L804.3 576.7L814.8 598L815.3 598.3L815.7 599L816.1 599.5L816.6 600.8L817.8 603.9L818 604.3L818.1 604.8L818.2 605.4L818.3 606.3L818.1 606.9L816.1 611.2L810.5 615.2L803.6 612.3L793.9 606.6L790.7 604.8L789.5 604.4L785.7 604.3L785.8 603.6L785.7 602.6L784.1 598.7L783.6 598.1L781.8 597.2L781 596.8L780.2 596.5L775.3 594.9L772.4 593.9L767.7 589.3L764.8 586.5L763.6 581.3L762 573.5L766.6 568.1L769.4 565.6L769.9 565.8L770.2 565.8L770.4 565L770.4 564.6L770.4 564.1L770.3 563.6L768.7 559.2L766.5 554.5L763.9 549.9L767.7 550.1L770.1 549.8L780.1 543.9L784.8 537.2L787.5 533.9L791.6 535.9L797.1 538.2L800.1 545.2L800.3 547.8L801.3 551.6L803.8 551.5L805.2 560.4Z' },
  { name: 'Villa San Giovanni in Tuscia', path: 'M572.6 707.6L572.2 708.2L571.9 708.7L571.3 709.8L570.6 710.4L563.8 714L559.5 714.9L547.8 710.6L543.8 708.9L542.1 707.8L539.7 703L539.5 702.4L538.9 697.2L538.9 696.7L538.9 696.6L539.1 695.8L539.3 695.1L541.2 687.3L541.7 684.2L542.7 684.6L551.4 687.7L558.5 690.2L566.2 696.4L568.5 699.7L572.4 706.3L572.6 707.6Z' },
  { name: 'Viterbo', path: 'M626.6 666.4L630 673.5L624 681.5L618.1 671.6L626.6 666.4ZM653.4 330.3L653.8 328.9L654.9 328.9L659.3 330.1L663.2 332.2L668.4 334.2L671.6 335.1L671.9 332.3L672.7 327.7L679.5 330.1L684.6 333.7L690 336.7L689.5 339.1L685.2 339.1L683.7 340.5L683.7 340.6L683.7 344.4L684.4 347.1L686.3 353.3L686.6 353.7L695 362.3L703.5 362.4L709.9 361.6L719 366.5L720.9 369.3L716.2 373.1L710.1 382.2L709.2 385.2L709.2 385.5L709.1 386.2L709.2 387L708.4 387.4L708.2 388.3L707.3 394.3L707.9 397.2L706.4 401.6L704.3 406.9L703.8 407.3L702.5 408.6L698.7 413.3L698.2 414L697.5 415.3L697.3 416.1L697.3 416.2L697.3 416.4L698.2 419.6L698.4 420.2L698.7 420.6L699.2 420.7L698.9 421.8L698.6 422.1L698 422.4L692.3 424.6L691.4 425L690.9 424.8L689 423.4L686.6 421.4L678.7 427.3L675.6 431.3L672.6 432.8L665.4 435.5L659.6 438.1L656.1 444.2L653.3 447.6L649.3 451.5L649.3 450.5L647.3 447L645.8 446.2L638.7 450.2L637.7 450.9L637.8 452L637.8 452.3L638.9 454.2L640.5 455.6L641.7 456.9L642 457.2L642.2 457.3L644.5 466.4L645.9 472.4L645.9 477.9L646.2 479.6L648.8 482.7L656.9 488.5L661.1 491.4L667.2 494.8L669.3 504.1L672.7 511.8L674.6 512.9L677.3 515.2L681.6 519.7L682.8 525.2L684.5 535.8L685 537.9L686 540.8L685.4 548L684.4 549.3L683.6 550.8L683 551.8L682.4 553.5L681.9 555.4L682.2 556.7L683.3 560L684.2 561.7L684.9 563.2L688.3 569.6L688.5 569.9L688.7 570.2L688.8 570.4L689.5 571.1L688.7 572.4L687.5 575.3L686.7 580L685.5 584.6L684.1 589.7L682 591.3L678.5 594.1L675.9 597.5L675.7 597.9L674.8 600.1L674.6 601L674.1 601.4L673.7 601.7L672.8 601.7L668.5 601.1L667.2 600.7L666.7 600.5L663.7 599.7L658.9 600L657.8 600.3L643.1 605.4L637.5 608.3L637.2 608.6L636.6 609.1L635.2 611.6L634.5 614.2L633.9 616.8L633.9 627.2L634 629.8L633.3 629.9L631.8 629.9L630.3 629.8L627.8 629.7L618.3 627.5L614.4 627.5L612.8 627.4L581.6 621.4L571.8 618.6L565.2 617.1L565 617.5L564.3 617.8L563.8 618L560.4 618.7L559.9 618.7L558.5 618.5L551.8 617.6L547.1 616.5L541 612.7L532.1 610.4L521 610.9L516.5 619L511.2 623.4L505.2 625.1L503.4 625.2L503.1 625.2L501.7 625L500.4 624.7L500 624.6L498.5 623.7L497.5 623L496 622.7L495.1 622.6L493.9 622.9L491.3 623.8L489.5 626.6L485.8 633.7L483.3 639.1L481.7 642L479.9 645.1L476.3 650.9L475.2 651.1L472.9 650.7L468.3 648.4L458.9 650.3L455.6 651.5L453.9 652.2L452.7 653.6L451.6 654.9L449.9 657.1L448.5 659.1L446.7 662L444.3 666L444.2 666.3L444.1 666.6L443.9 667.2L443.8 668.9L443.5 670.8L443.5 671.2L443.4 671.6L443.3 671.6L443.2 672.1L443 672.4L441 676.4L440.9 676.4L439.3 676.4L436.9 676.3L435.1 675.7L429.7 672.5L427.6 671L428.1 665.7L429.1 654.9L428.2 643.4L427.3 638.8L426.1 632L426 631.6L425.7 628.7L425.7 627.5L426.2 624.1L427.8 619.9L434.2 616.1L443 610L446.6 607.2L452.2 601.4L453.8 598.2L455.5 594.2L457.1 591.2L459 589L463.4 585.4L466.8 583.4L469.9 583.2L473.3 581L476.4 577.7L477.2 576.8L477.4 576.2L477.5 575.5L477.3 574.8L476.4 572.6L475.9 571.7L474.6 566.5L476.1 558.5L478.3 539.4L480 534.4L483.5 523.4L482.4 521.3L470.7 523.9L459.8 528.1L450.3 530.8L445.7 527.3L443.9 518.8L445.6 510.6L448 498.7L448 498.6L448.3 498L449.2 495.2L450.5 490.4L450.8 489.2L451 487.3L450.9 484.8L449.5 475.3L449 460.5L448.3 453.8L447.8 450.9L448.6 449.7L451 445.9L454.1 441.7L456 437.9L458.5 430.2L458.8 429L459.8 424L467.3 406.4L467.8 405.2L468.6 404.2L469 403.8L469.5 403.3L471.8 401L472.3 400.7L475.4 399.3L477 399.2L492.8 399.2L498.5 404.4L504.2 412L504.5 413L504.7 414.2L505 416.3L504.7 419.4L504 422.1L502.4 429.1L501.9 432.6L501.9 437.7L502.2 440.6L502.4 441.6L502.6 442.2L502.9 442.7L503.2 442.8L503.7 442.8L504.1 442.7L504.6 442.6L505 442.6L505.6 442.5L505.8 442.5L506.3 442.5L507.4 443.2L507.8 443.9L507.9 444.2L507.5 447.1L506.8 452.1L505.7 456.8L504.7 460.4L504.5 461.3L504.8 463.2L509.8 472.4L512.2 475.7L513.6 477.3L514.2 477.6L515 477.6L519.1 476L524.1 471.6L532.3 462.6L537.6 456.9L544.7 448.7L547.4 441.8L547.9 440.6L548.2 440L550.5 437L550.7 436.8L551.1 436.5L551.9 436.3L552.9 436.1L557 435.7L558.1 435.7L561.2 434.7L560.4 431.1L558.7 426.5L559.7 425.3L559.7 425.2L560.6 424.2L560.7 424.1L564.3 420.3L564.8 419.8L566.4 418.2L570.6 419.3L585.1 407.9L592.2 400.8L599.6 393.3L600 392.8L598.8 386L597.7 381L597.9 368L591.1 357.3L584 344.6L577.4 342.5L573.3 328.3L573.2 327.9L573 327.6L572.8 327.5L572.6 327.4L572.2 327.2L570.4 326.7L569.6 326.5L567.7 326.4L566.8 326.5L562.6 326.8L562.7 323L563 322L563.1 321.6L575.2 321.4L588.3 324.7L592 324.8L597.2 324L616.3 322.9L624.1 322.3L625.8 321.8L628.2 322.1L628.4 322.2L628.8 322.4L634.1 325.1L635.7 326.5L635.3 327.3L634.5 328.2L633.2 329L632.5 329.4L631.1 329.9L630.9 330L630.8 330L629.4 329.8L627.4 328.8L626.9 328.1L626.6 327.6L625.9 327.4L623.9 327.2L622.1 327.1L617.6 327.5L607.7 330L602.6 331.5L602.3 332.1L601.8 333.1L601.6 333.6L600.9 335.3L599.8 338L599.5 338.9L598.1 344L598.4 355.6L598.6 360.4L598.8 361.3L599 361.9L600.4 367.6L603.6 371.5L610.7 377.3L618.2 380.9L622 383.7L626.3 386.7L627 387.3L628.9 389.5L629.3 390L634.5 395.2L634.4 392.9L634.6 389.4L635.5 385.7L636 384.4L636.7 382.2L637.5 381.3L637.9 380.8L640.3 381.6L644.8 379.6L651 375.6L656.7 370.4L661.9 361.1L656.6 353.2L657 346.6L656.1 336.3L655.8 334.5L655 332.4L654 330.6L653.4 330.3Z' },
  { name: 'Vitorchiano', path: 'M699.2 420.7L701 419.3L702.8 417.9L704.2 417.9L707.2 419.4L706.9 423.7L706.7 423.9L705.7 425.1L704.5 426.5L703.7 427.5L702.8 428.6L703.1 431.9L709.9 438L715.4 440.8L712.6 447.1L712.2 447.6L711.2 448.7L710.6 449.2L709.1 449.8L704 450.6L700.7 449.7L700.1 449.4L697.6 448.2L696.9 447.7L696.4 447.4L696.2 447.2L692.5 448.5L688.6 450.5L687.7 452L688.3 454.8L689.9 457.7L691.8 461.3L694.3 465.3L696.1 472.5L696.3 475.8L696.6 480.3L696 484.5L695.7 485.1L695.6 485.2L695.1 486L694.8 486.4L694.5 486.8L694.4 486.9L692.4 488.5L690.5 492.3L691.1 509.7L688.7 521.1L689.2 522.1L689.2 523.9L688.6 530L687.7 533.8L685 537.9L684.5 535.8L682.8 525.2L681.6 519.7L677.3 515.2L674.6 512.9L672.7 511.8L669.3 504.1L667.2 494.8L661.1 491.4L656.9 488.5L648.8 482.7L646.2 479.6L645.9 477.9L645.9 472.4L644.5 466.4L642.2 457.3L642 457.2L641.7 456.9L640.5 455.6L638.9 454.2L637.8 452.3L637.8 452L637.7 450.9L638.7 450.2L645.8 446.2L647.3 447L649.3 450.5L649.3 451.5L653.3 447.6L656.1 444.2L659.6 438.1L665.4 435.5L672.6 432.8L675.6 431.3L678.7 427.3L686.6 421.4L689 423.4L690.9 424.8L691.4 425L692.3 424.6L698 422.4L698.6 422.1L698.9 421.8L699.2 420.7Z' },
];
```

[Torna all’indice](#indice) · [Verifiche aperte](#todo)

**Fine dell’archivio consolidato del 23 dicembre 2026.**
