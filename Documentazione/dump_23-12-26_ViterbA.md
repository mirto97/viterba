# ViterbA · Dump del 23 dicembre 2026

**Archivio delle modifiche della sessione 20–23 dicembre 2026** · Frontend Angular in `fe/ng/`. I percorsi sotto sono relativi a questa directory.

**Da dove riprendere** — L’utente ha scelto di iniziare la prossima fase dai **colori e dai confini dei comuni della mappa provinciale**. La centratura è già stata affrontata. Nessuna nuova palette provinciale è stata scelta né applicata in questa sessione.

## 1. Perimetro e stato delle verifiche

Questo file contiene solo il delta della conversazione. Si applica dopo `main dump 15-12-26 viterba.md` e `dump_17-12-26_ViterbA.md`. In caso di conflitto sui punti trattati qui, prevale l’ultima versione di questa sessione. L’unione degli archivi resta a cura dell’utente.

Il codice è stato consegnato inline. Non è stato aperto il repository locale dell’utente. I blocchi sotto riuniscono i frammenti finali in ordine di applicazione, con il contesto minimo necessario. Le verifiche sul sito pubblico sono distinte dai riscontri su `localhost:4200`. Non risultano build, commit o deploy eseguiti dall’assistente.

| Area | Stato a fine conversazione |
|---|---|
| Merch | Disabilitazione osservata anche in produzione. Il nuovo ordine dei pulsanti è locale. |
| Logo VT e larghezza navbar | Consegnate modifiche CSS. L’utente è passato al punto seguente. Il nuovo layout su tutte le rotte non è stato verificato in produzione. |
| Mappa provinciale e freccia | Ricevuti CSS locali e screenshot. Consegnata la centratura sul contenitore padre e aumentata la distanza a sinistra della freccia. Riscontro «ottimo proseguiamo». |
| Home | Nuovo testo, due gruppi, distanze e pulsanti visibili nello screenshot locale successivo. |
| Vignetta Social | La prima implementazione si apriva in alto a sinistra. Dopo la sostituzione con Angular l’utente ha confermato «ok funziona». |
| Contatti | Overlay con email consegnato. L’utente è passato alla Policy. Nessuna prova esplicita di tutti i comportamenti di chiusura. |
| Policy | Verificata la versione pubblicata del 16 dicembre. Consegnata una proposta completa datata 22 dicembre. Copia nel repository e pubblicazione da confermare. |

### File interessati

| File | Delta |
|---|---|
| `src/styles.css` | Larghezza della navbar nella home e blocco dello scroll per Contatti |
| `src/app/navbar/navbar.css` | Posizione VT, larghezza, pulsante Contatti e dialogo |
| `src/app/navbar/nav-links.ts` | Nuovo tipo di voce `contact` |
| `src/app/navbar/navbar.ts` | Email pubblica |
| `src/app/navbar/navbar.html` | Pulsante e dialogo Contatti |
| `src/app/song-map/song-map.css` | Centratura verticale |
| `src/app/song-map/province-map/province-map.css` | Dimensioni della superficie SVG e contenitore flex |
| `src/app/shared/back-link/back-link.css` | Distanza dal bordo sinistro |
| `src/app/hero/hero-links.ts` | Due gruppi, stato disabilitato, Social, configurazione dei profili |
| `src/app/hero/hero.ts` | Gruppi, profili, apertura e chiusura della vignetta |
| `src/app/hero/hero.html` | Contenuto sotto il logo e vignetta |
| `src/app/hero/hero.css` | Spaziatura, tipografia, Merch e vignetta |
| `public/icons/social/` | Icone locali Instagram e TikTok |
| `src/app/policy/policy-content.ts` | Proposta completa di aggiornamento dell’informativa |

## 2. Navbar, VT e freccia di ritorno

### 2.1 `src/app/navbar/navbar.css` — posizionamento e larghezza

Richiesta iniziale di abbassare leggermente il VT senza spostare le altre voci. La variabile preesistente `--navbar-logo-offset` è orizzontale e resta invariata. In `:host` aggiungere la variabile verticale e sostituire l’originaria larghezza legata direttamente alla colonna hero.

```css
--navbar-logo-offset-y: 0.25rem;
width: var(--navbar-width, 100%);
```

Dentro `.navbar__toggle` sostituire solo `top: 50%;` con la dichiarazione seguente.

```css
top: calc(50% + var(--navbar-logo-offset-y));
```

Rimangono `transform: translateY(-50%)`, l’animazione di ingresso con `translate`, l’hover e la pulsazione. Lo spostamento verticale è di 4 px con radice a 16 px.

### 2.2 `src/styles.css` — eccezione per la home

Il pannello appariva a metà schermo sulla Policy. Valutate l’estensione della barra solo sulla Policy e la sua completa rimozione in quella pagina. L’utente ha poi incluso le mappe e ha scelto la larghezza piena come valore predefinito. Solo nella home la barra segue la colonna dell’hero.

Aggiungere dopo la media query esistente per `--hero-column-width`.

```css
/* Nella home la navbar segue la larghezza della colonna hero */
.app:has(> app-home) {
  --navbar-width: var(--hero-column-width);
}
```

Il selettore è globale. Conta sulla presenza di `app-home` come figlio diretto di `.app` dopo l’attivazione della rotta. Se cambia la struttura del contenitore principale verificare questo selettore.

| Rotta | Desktop | Fino a 768 px |
|---|---:|---:|
| `/` | 50% | 100% |
| `/map` | 100% | 100% |
| `/map/viterbo` | 100% | 100% |
| `/policy` e future pagine | 100% | 100% |

Nessuna nuova logica di routing per la larghezza. Contatti è un dialogo sulla pagina corrente.

### 2.3 `src/app/shared/back-link/back-link.css`

In `:host` portare la variabile da `0.25rem` a `0.75rem`.

```css
--back-button-left: 0.75rem;
```

La freccia si sposta verso destra di `0.5rem`, cioè 8 px con radice a 16 px. Nessun cambiamento a posizione verticale, destinazioni e testi accessibili. Modifica applicabile a tutti gli usi del componente condiviso.

## 3. Mappa provinciale — centratura verticale

### 3.1 Problema e tentativi superati

L’utente chiedeva la centratura verticale rispetto allo schermo. La prima modifica sostituiva `max-height` con `height` sull’SVG. Non ha risolto. Si è poi introdotto un contenitore flex alto `calc(100dvh - 10rem)` con SVG limitato al 100% dell’altezza. Nello screenshot locale la mappa risultava ancora troppo in alto, con circa 25 px sopra e 190 px sotto.

La verifica determinante è arrivata dal CSS incollato dall’utente. Il file `song-map.css` locale usava `display: block`, `padding: 1rem` e `color: inherit`. Il vecchio dump riportava `padding: 5rem 1.5rem`. Il calcolo della superficie della provincia continuava a riservare 10rem mentre il padre impegnava solo 2rem di padding verticale. Con il normale flusso a blocchi lo spazio residuo restava in basso. Il generatore dei dati geografici prevede margini quasi simmetrici. Non è stato necessario modificare coordinate o viewBox.

### 3.2 `src/app/song-map/song-map.css` — file completo consegnato

```css
:host {
  display: grid;
  align-content: center;
  min-height: 100dvh;
  padding: 1rem;
  color: inherit;
}
```

La griglia centra il contenuto lungo l’asse verticale. La regola globale di progetto `box-sizing: border-box` include il padding nell’altezza minima. Il valore di 10rem resta nel figlio per preservare l’ingombro scelto.

### 3.3 `src/app/song-map/province-map/province-map.css` — parti interessate

Nel `:host`, dopo le variabili dei colori esistenti, l’utente ha mostrato le seguenti dichiarazioni. L’ultima correzione al padre le lascia invariate.

```css
display: flex;
align-items: center;
height: calc(100dvh - 10rem);
```

Regola SVG finale nel CSS fornito dall’utente.

```css
.province-map {
  display: block;
  width: 100%;
  max-height: 100%;
}
```

La vista cittadina conserva il posizionamento a tutto schermo, lo zoom e il trascinamento. Non sono stati ritoccati `province-map.data.ts`, `city-map.data.ts`, le zone o i collegamenti ai brani.

### 3.4 Punto di partenza verificato per il prossimo intervento

Il CSS ricevuto dall’utente conferma i valori seguenti. Sono il riferimento di partenza della prossima fase.

| Elemento | Variabile / regola corrente |
|---|---|
| Comune senza brano | `--town-fill: #262626` |
| Confine | `--town-stroke: #777` e `vector-effect: non-scaling-stroke` |
| Comune con brano | `--town-song-fill: #6fd44a` |
| Viterbo, ingresso alla mappa cittadina | `--town-city-fill: #2e8b3a` |
| Hover e focus visibile sui comuni interattivi | Tratto bianco, spessore 2, outline rimosso |
| Focus generico sul tracciato | `outline: none` |

La revisione di colori e confini è stata scelta prima dell’eventuale lago di Bolsena o dei link dei brani. Non applicare come decisione già presa un’eventuale uniformazione con la mappa cittadina.

## 4. Home — Merch, testi e gruppi di pulsanti

### 4.1 Sequenza delle decisioni

1. Rendere Merch temporaneamente inattivo e opaco. Il flag `disabled` appartiene all’hero. L’elemento inattivo è uno `span` con `role="link"` e `aria-disabled="true"`, senza `href`, `routerLink` o gestore di click. L’opacità è 0.5 anche in hover. L’URL `#` resta solo nei dati. Per riattivare Merch servono l’URL effettivo e la rimozione del flag.
2. Sostituire la frase unica con «La prima e unica **mappa musicale** della **Tuscia**». Le due parti in grassetto sono verdi. Prima fila di pulsanti con Ascolta ed Esplora la mappa. Secondo testo «Segui e supporta il progetto:» seguito da Social e Merch.
3. Dopo il riferimento grafico modificato dall’utente, ingrandire la prima frase e distanziare maggiormente le righe e i due gruppi. Mantenere il logo, i font della home e lo stile adesivo. Il verde resta quello del pulsante della mappa. Chewy è caricato localmente nel solo peso 400, quindi il browser può sintetizzare il 700.
4. Social apre una vignetta dal pulsante, con icone a colori che portano ai profili personali. I due profili sono stati indicati dall’utente. La lista è estensibile.

### 4.2 `src/app/hero/hero-links.ts` — file completo consolidato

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

`HERO_LINK_GROUPS` sostituisce `HERO_LINKS`. Nessuna modifica al tipo condiviso `SiteLink`. Non è stata introdotta una pagina interna per Ascolta.

### 4.3 `src/app/hero/hero.ts` — delta

Aggiornare i due import interessati. Rimuovere il vecchio import di `HERO_LINKS`.

```ts
import { Component, ElementRef, inject, signal, viewChild } from '@angular/core';
import { HERO_LINK_GROUPS, SOCIAL_LINKS } from './hero-links';
```

Nella classe `Hero` sostituire `protected readonly links = HERO_LINKS;` con i campi e il metodo seguenti. Gli altri import, gli eventi dell’intro e la gestione del logo restano quelli esistenti.

```ts
protected readonly linkGroups = HERO_LINK_GROUPS;
protected readonly socialLinks = SOCIAL_LINKS;
protected readonly socialOpen = signal(false);

/** Chiude la vignetta al click esterno */
protected closeSocialOutside(event: Event, container: HTMLElement): void {
  if (!event.composedPath().includes(container)) {
    this.socialOpen.set(false);
  }
}
```

### 4.4 `src/app/hero/hero.html` — sostituzione da `hero__content` a fine file

Il blocco seguente riunisce i cambiamenti di Merch, dei due gruppi e dell’ultima vignetta. Conservare la parte precedente del template con logo, GIF e invito all’ingresso.

```html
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

### 4.5 `src/app/hero/hero.css` — delta finale

Sostituire le regole omonime. Mantenere i selettori esistenti di visibilità dell’intro, la variabile `--hero-content-gap`, lo stile adesivo di `.hero__link` e `.hero__link--highlighted`. Il vecchio limite `max-width: 28ch` della frase non è più presente. La regola per `aria-disabled` va dopo l’hover e il focus dei link.

```css
/* Contenuti sotto il logo */
.hero__content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: clamp(3rem, 12dvh, 6rem);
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

/* Collegamenti temporaneamente disabilitati */
.hero__link[aria-disabled="true"] {
  opacity: 0.5;
  cursor: not-allowed;
}

/* Pulsanti interattivi */
button.hero__link {
  cursor: pointer;
}
```

### 4.6 `src/app/hero/hero.css` — vignetta definitiva

Aggiungere in fondo dopo aver rimosso le versioni superate descritte al punto 4.7.

```css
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
```

### 4.7 Social — implementazioni superate, comportamento e risorse

- La prima proposta era un `<dialog #socialDialog>` con `showModal()`, pulsante ×, sfondo oscurato e messaggio «Prossimamente» a elenco vuoto. L’utente ha chiarito di volere una vignetta sopra il pulsante. Rimuovere il vecchio dialogo Social, le regole `.social-dialog` e relative sottoclassi. Il dialogo Contatti, descritto più avanti, rimane.
- Seconda proposta con `popovertarget="social-popover"`, `popover="auto"`, `:popover-open`, `position: fixed`, `anchor(top)` e `anchor(center)`. Nello screenshot locale la vignetta finiva tagliata nell’angolo superiore sinistro con un’immagine non caricata. Non è stato isolato il dettaglio della mancata associazione dell’ancora. Non conservare il blocco `@supports (bottom: anchor(top))` o le regole native insieme alla soluzione Angular.
- Versione confermata dall’utente. Il contenitore `.hero__social` è relativo e la vignetta assoluta. Il pulsante alterna il signal. La vignetta compare sopra il pulsante, senza oscurare la pagina. Il normale scorrimento trascina insieme pulsante e vignetta. Click o focus esterno chiudono la vignetta. Esc all’interno del gruppo la chiude e restituisce il focus al pulsante. L’animazione di ingresso dura 200 ms e rispetta la preferenza di movimento ridotto.
- Le icone vengono richieste dal dominio del sito. I due link aprono nuove schede con `noopener noreferrer`. Per aggiungere profili in futuro, inserire gli SVG locali e aggiungere un oggetto per profilo in `SOCIAL_LINKS`. Nessuna modifica al template.
- Per la diagnosi delle icone non caricate è stato suggerito di aprire direttamente `http://localhost:4200/icons/social/instagram.svg` e `http://localhost:4200/icons/social/tiktok.svg`. Dopo la correzione l’utente ha confermato il funzionamento complessivo. La causa esatta dell’errore degli asset e la presenza delle licenze nel repository non sono state verificate separatamente.

| Asset suggerito | File locale previsto | Fonte indicata nella sessione |
|---|---|---|
| Instagram | `public/icons/social/instagram.svg` | [SVG Repo · Instagram 1](https://www.svgrepo.com/svg/452229/instagram-1) |
| TikTok | `public/icons/social/tiktok.svg` | [SVG Repo · TikTok](https://www.svgrepo.com/svg/452114/tiktok) |

Le schede citate indicano Garuda Technology e licenza MIT. Conservare attribuzione e licenza associate ai file effettivamente utilizzati. Non sono stati aggiunti widget, iframe o SDK dei social.

## 5. Contatti — overlay temporaneo

L’utente ha scelto un overlay perché per ora è disponibile soltanto `info@viterba.it`. Il collegamento `mailto:` lascia la composizione e l’invio al client di posta. Non ci sono moduli, API o nuove rotte. Lo stile rimane coerente con gli overlay dei brani. Nessuna estensione dei font della home agli altri componenti.

### 5.1 `src/app/navbar/nav-links.ts` — file completo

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

### 5.2 `src/app/navbar/navbar.ts` — campo aggiunto alla classe `Navbar`

```ts
protected readonly contactEmail = 'info@viterba.it';
```

In questa sessione l’indirizzo è stato definito anche nella Policy tramite la costante `CONTACT_EMAIL`. Le due dichiarazioni restano distinte. Se cambia l’indirizzo, verificare entrambe.

### 5.3 `src/app/navbar/navbar.html` — due interventi

Nel ciclo dei link, il seguente blocco sostituisce la selezione del tipo di voce dentro `<li>`. Contatti precede il ramo interno.

```html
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
```

Dopo la chiusura di `</nav>` aggiungere il seguente elemento.

```html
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

Comportamento previsto con `showModal()`, chiusura tramite ×, Esc nativo o click sullo sfondo. Il pannello ferma la propagazione dei click interni. Il codice non forza la chiusura della navbar quando si seleziona Contatti.

### 5.4 `src/app/navbar/navbar.css` — aggiunta in fondo

```css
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

`pointer-events: auto` consente l’interazione con il dialogo all’interno dell’host della navbar che ha `pointer-events: none`.

### 5.5 `src/styles.css` — sostituzione del blocco di gestione dello scroll

```css
/* Blocca lo scroll durante l'intro e gli overlay */
html:has(.app--intro-active),
html:has(.lightbox),
html:has(.song-overlay),
html:has(.contact-dialog[open]) {
  overflow: hidden;
}
```

La vignetta Social lascia libero lo scorrimento. Il blocco riguarda il dialogo Contatti e le condizioni già presenti.

## 6. Verifica della Policy e del sito pubblico

### 6.1 Riscontri della sessione del 22 dicembre

- [Policy pubblicata](https://viterba.it/policy) — indicati Andrea Mirto, `info@viterba.it` e link `mailto:info@viterba.it`. Data visualizzata **16 dicembre 2026**. Confermati i crediti ISTAT con link CC BY 4.0 e la sezione OpenStreetMap con link al copyright. Sono quindi risolti i dubbi del dump precedente sull’effettiva pubblicazione dell’indirizzo e dei crediti OSM.
- [Mappa cittadina](https://viterba.it/map/viterbo) — osservata la dicitura © OpenStreetMap contributors con link al copyright. Il ritorno alla provincia conduce a [`/map`](https://viterba.it/map).
- [Home pubblicata](https://viterba.it/) — al momento della verifica riportava ancora la precedente frase unica e le voci Ascolta, Merch disattivato, Esplora la mappa. Social non era presente e Contatti puntava ancora a `#`. Non usare questa osservazione per dedurre che le modifiche locali siano state perse. Anche la provincia online mostrava l’ingombro precedente.
- La Policy pubblicata conteneva ancora la frase «Il sito non usa cookie di profilazione né strumenti di analisi delle visite». La parte relativa all’assenza di analytics è incompatibile con la configurazione vista nella schermata di Cloudflare.

### 6.2 Cloudflare e cookie

| Evidenza | Risultato e limiti |
|---|---|
| Pannello Cloudflare → Web Analytics → Manage viterba.it → General → Real User Measurements (RUM) | Nello screenshot dell’utente era selezionato `Enable, excluding visitor data in the EU (EEA, GB, CH)`. Non è stato richiesto né eseguito alcun cambio di impostazione. |
| Esclusione geografica | Esclusa l’iniezione automatica dello script RUM per Spazio economico europeo, Regno Unito e Svizzera. L’Italia rientra nell’esclusione. Fuori da queste aree il servizio è abilitato. Le statistiche dell’infrastruttura Cloudflare sono distinte dal beacon eseguito nel browser. |
| Diagnostica discussa | In DevTools → Network i riferimenti del beacon sono `static.cloudflareinsights.com/beacon.min.js` e `/cdn-cgi/rum`. In questa sessione non è stata prodotta una traccia di rete completa. |
| DevTools → Application → Cookies → `https://viterba.it` | Nello screenshot dell’utente era visibile solo `cf_clearance`. Risultavano HttpOnly, Secure e SameSite=None. La scadenza era tagliata a «2027-…». Non si può ricavare una durata esatta. Per riservatezza il valore del cookie e lo screenshot non sono inclusi. |
| Finalità di `cf_clearance` | Cookie di sicurezza che memorizza l’esito di verifiche anti-bot. Non attribuirlo a Web Analytics. Quest’ultimo dichiara di non usare cookie, localStorage o fingerprinting per le metriche. |
| Consenso | Per il solo cookie strettamente tecnico rilevato si è indicata l’informativa senza banner di consenso. Nessun banner implementato. Un’unica sessione non esclude altri cookie o strumenti di tracciamento in condizioni differenti. |
| Conservazione | Il pannello Web Analytics permette di consultare i sei mesi precedenti. Questa finestra di consultazione non dimostra i tempi di cancellazione di tutti i log. La durata di `cf_clearance` e la conservazione dei log e della posta rimangono da precisare. |

### 6.3 `src/app/policy/policy-content.ts` — proposta completa del 22 dicembre

Testo consegnato in chat. La data interna resta il 22 dicembre, giorno della proposta. Il 23 dicembre è la data del dump. La bozza non è una certificazione di conformità e non risulta verificata nel repository o in produzione. Non sono state proposte modifiche a `policy.html`, `policy.css` o `policy.ts`.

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

### 6.4 Motivazioni e questioni aperte della bozza

- La sezione Contatti distingue la gestione delle richieste ordinarie dalle eventuali misure precontrattuali richieste dall’interessato. Sono state esplicitate la facoltatività dell’invio e la conseguenza di non comunicare i dati necessari alla risposta.
- Il legittimo interesse è una base proposta. Il titolare deve valutare e documentare il bilanciamento per i trattamenti a cui intende applicarla. La sezione autonoma sul diritto di opposizione è stata aggiunta in riferimento all’art. 21 GDPR. La portabilità è indicata nei casi previsti.
- Distinti i fornitori tecnici, l’inoltro della posta verso Gmail e le garanzie applicabili ai trasferimenti. Occorre verificare le condizioni effettive dei servizi utilizzati. Non è stato svolto un esame dei contratti dell’account.
- Non confondere la durata osservabile del cookie con la finestra di validità di una singola verifica di sicurezza. Per una verifica successiva basta la colonna di scadenza, oscurando il valore. Verificare anche la conservazione dei log e la gestione effettiva delle email.
- La bozza comprende il testo previsto per le icone Social ospitate localmente. Ricontrollare la corrispondenza tra quanto dichiarato e il sito quando si pubblicano le modifiche. Riesaminare l’informativa se si introducono servizi esterni, embed, nuovi sistemi di analisi, merchandising attivo, backend o ulteriori trattamenti.

### 6.5 Riferimenti consultati nella sessione

- [Garante · FAQ sui cookie](https://www.garanteprivacy.it/faq/cookie) e [Linee guida sui cookie e altri strumenti di tracciamento](https://www.garanteprivacy.it/home/docweb/-/docweb-display/docweb/9677876).
- [Garante · Principi fondamentali del trattamento](https://www.garanteprivacy.it/home/principi-fondamentali-del-trattamento) e [Regolamento UE 2016/679](https://eur-lex.europa.eu/legal-content/IT/TXT/?uri=CELEX:32016R0679), in particolare artt. 6, 13, 20 e 21.
- [Cloudflare · Gestione di Web Analytics](https://developers.cloudflare.com/web-analytics/get-started/), [origine e raccolta dei dati](https://developers.cloudflare.com/web-analytics/data-metrics/data-origin-and-collection/), [FAQ](https://developers.cloudflare.com/web-analytics/faq/) e [informazioni sulle metriche](https://www.cloudflare.com/web-analytics/).
- [Cloudflare · Cookie](https://developers.cloudflare.com/fundamentals/reference/policies-compliances/cloudflare-cookies/) e [Challenge Passage](https://developers.cloudflare.com/cloudflare-challenges/challenge-types/challenge-pages/challenge-passage/).
- [Cloudflare · Data Processing Addendum](https://www.cloudflare.com/cloudflare-customer-dpa/) e [Google · Trasferimento dei dati](https://policies.google.com/privacy/frameworks?hl=it).
- [GeoJSON Italy · Licenza e attribuzione](https://github.com/openpolis/geojson-italy#license-and-attribution), [OpenStreetMap · Copyright](https://www.openstreetmap.org/copyright) e [OSMF · Attribuzione per mappe interattive](https://osmfoundation.org/wiki/Licence/Attribution_Guidelines#Interactive_maps).

## 7. Ripresa della conversazione

**Prima attività scelta dall’utente** — Revisione grafica della mappa provinciale. Partire da riempimenti e confini dei comuni descritti al punto 3.4. Mantenere distinguibili i comuni senza brano, quelli con brano e Viterbo che apre la città. L’utente decide la direzione grafica prima dell’implementazione.

**Verifiche residue legate a questo delta**

- [ ] Confermare il recepimento della bozza Policy del 22 dicembre e le informazioni su conservazione e basi giuridiche.
- [ ] Al prossimo deploy verificare le rotte con navbar larga, la centratura su desktop e mobile, Social con SVG correttamente serviti e Contatti con invio `mailto:`, chiusura e ripristino dello scroll.
- [ ] Verificare che gli asset social utilizzati conservino le relative licenze.
- [ ] Ripetere i controlli sulla versione pubblicata prima di dichiarare allineati ambiente locale e produzione.

Nessuna variazione al backend, al DNS, a Wrangler, alla configurazione Cloudflare o ai dati delle mappe documentata in questa sessione. Le altre attività non affrontate restano nei dump precedenti.
