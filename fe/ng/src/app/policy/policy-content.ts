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