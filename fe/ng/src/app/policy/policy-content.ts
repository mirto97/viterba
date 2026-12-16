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
      'Il titolare del trattamento è Andrea Mirto, contattabile all’indirizzo info@viterba.it',
      'Ultimo aggiornamento: 16 dicembre 2026.',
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