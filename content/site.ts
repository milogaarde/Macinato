/**
 * Every word on the public site lives here.
 *
 * Nothing in this file imports from a component, and no component hard-codes
 * copy. Editing text is therefore a single-file job — see README.md.
 */

export type NavItem = {
  label: string;
  href: string;
};

export type JourneySection = {
  /** Anchor id, also used as the ScrollTrigger key. */
  id: string;
  eyebrow: string;
  headline: string;
  body: string[];
  /** Danish alt text — read aloud by screen readers, so write it properly. */
  alt: string;
};

export const site = {
  name: 'Macinato',
  /** Used for <title> suffix, OG tags and JSON-LD. */
  tagline: 'Kaffevogn til arrangementer i hele Danmark',
  description:
    'Macinato er kaffecatering på hjul. Vi kommer med vognen, baristaerne og specialkaffen — til firmaarrangementer, bryllupper, messer og pop-ups i hele Danmark.',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://macinato.dk',
  locale: 'da_DK',

  contact: {
    email: 'milogaarde@gmail.com',
    phone: '+45 31 42 88 07',
    /** Pretty form for display; `phone` stays E.164 for tel: links. */
    phoneDisplay: '+45 31 42 88 07',
    address: {
      street: 'Kigkurren 8',
      postalCode: '2300',
      city: 'København S',
      country: 'Danmark',
    },
    cvr: '46 10 46 76',
    instagram: {
      label: 'Instagram',
      handle: '@macinato.dk',
      href: 'https://instagram.com/macinato.dk',
    },
  },

  nav: [
    { label: 'Hjem', href: '/' },
    { label: 'Ydelser', href: '/ydelser' },
    { label: 'Kontakt', href: '/kontakt' },
    { label: 'Partnere', href: '/partnere' },
    { label: 'Om os', href: '/om-os' },
  ] satisfies NavItem[],

  hero: {
    headline: 'Barista at your fingertip.',
    sub: 'Specialkaffe fra vognen, serveret hvor I er.',
    cta: { label: 'Anmod om tilbud', href: '/kontakt' },
  },

  /**
   * Front page — Apple product-page idiom.
   *
   * One idea per stop: a headline, one image, and at most one line. If a
   * sentence doesn't fit on one line at a comfortable width, it is too long
   * for this page and belongs on an interior page instead.
   */
  front: {
    hero: {
      headline: 'Barista at your fingertip.',
      line: 'Specialkaffe fra vognen, serveret hvor I er.',
      cta: { label: 'Book vognen', href: '/kontakt' },
    },
    stops: [
      {
        id: 'vognen',
        headline: 'Vognen kommer til jer.',
        line: 'Opbygget på under en time. I skal ikke andet end at åbne døren.',
        media: { type: 'image', src: '/journey/cart/cart-event.jpg' },
        alt: 'Den mobile kaffevogn sat op til et arrangement i en lys sal med høje vinduer.',
        luma: 'light',
      },
      {
        id: 'hoesten',
        headline: 'Plukket i hånden.',
        line: 'Kun det modne bær kommer med.',
        media: {
          type: 'video',
          src: '/journey/harvest/harvest.mp4',
          srcSmall: '/journey/harvest/harvest-960.mp4',
          poster: '/journey/harvest/harvest-poster.jpg',
        },
        alt: 'Modne røde kaffebær plukkes i hånden på en plantage i Sydamerika ved solopgang.',
        luma: 'dark',
      },
      {
        id: 'koppen',
        headline: 'Tre kaffer at vælge imellem.',
        line: 'Espresso, filter og koffeinfri — ristet hos små nordiske brænderier.',
        media: { type: 'image', src: '/journey/bags/bags.jpg' },
        alt: 'Fem sandfarvede kraftpapirsposer med kaffe på række i blødt sidelys.',
        luma: 'light',
      },
    ],
    about: {
      id: 'om-os',
      headline: 'En vogn og fire par hænder.',
      line: 'Vi kører den ud, står bag disken hele dagen og tager opvasken med hjem.',
    },
    close: {
      headline: 'Lad os komme forbi.',
      line: 'Fortæl os om dagen, så vender vi tilbage inden for én arbejdsdag.',
      cta: { label: 'Anmod om tilbud', href: '/kontakt' },
    },
  },

  journey: {
    harvest: {
      id: 'hoesten',
      eyebrow: '01 — Oprindelse',
      headline: 'Plukket i hånden.',
      body: [
        'Vores kaffe vokser mellem 1.400 og 2.100 meter over havet på skrænterne i Colombia og Brasilien. Højden gør modningen langsom, og den langsomme modning er hele grunden til, at bønnen får sødme.',
        'Hver kirsebær plukkes i hånden, og kun det modne bær kommer med. Samme gren høstes tre og fire gange hen over sæsonen. Hvert parti kan spores tilbage til den gård, det kom fra.',
      ],
      alt: 'Kaffeplantage i Sydamerika ved solopgang. Modne røde kaffebær plukkes i hånden ned i en flettet kurv, mens morgentåge driver gennem dalen nedenfor.',
    },
    transport: {
      id: 'rejsen',
      eyebrow: '02 — Rejsen',
      headline: 'Fra bjerg til havn.',
      body: [
        'De grønne bønner hviler, sorteres og pakkes i jutesække. Jute ånder — det er derfor, vi stadig bruger den.',
        'Sækkene køres ned ad bjerget, ud til havnen og videre i containere, der kan trække vejret. Kaffen er i Danmark få uger efter høst. Ikke få år.',
      ],
      alt: 'Kaffens rejse fra bjerg til havn.',
      /** The four frames of the horizontal strip, in travel order. */
      strip: [
        {
          src: '/journey/transport/strip-01.jpg',
          alt: 'Stablede jutesække med kaffe i et dunkelt lager. Støv driver gennem en stribe lys.',
        },
        {
          src: '/journey/transport/strip-02.jpg',
          alt: 'En slidt lastbil læsset med kaffesække på en rød grusvej i bjergene med en grøn dal bagved.',
        },
        {
          src: '/journey/transport/strip-03.jpg',
          alt: 'Kaffesække på en palle i en travl havn i skumringen med kraner i silhuet.',
        },
        {
          src: '/journey/transport/strip-04.jpg',
          alt: 'Et containerskib til havs i fladt gråblåt lys med en lav horisont.',
        },
      ],
    },
    cart: {
      id: 'vognen',
      eyebrow: '03 — Vognen',
      headline: 'Vognen holder klar.',
      body: [
        'Hele baren kører på ét sæt hjul. Kværn, maskine, vand og kopper står klar, og vi bygger op på under en time — indendørs, i en gård eller i en lade uden strøm.',
        'To baristaer står bag disken hele dagen. Vi skænker, vi rydder op efter os, og vi kører igen uden at have flyttet en eneste af jeres møbler.',
      ],
      alt: 'Mobil kaffevogn med egetræsdisk og blank espressomaskine sat op indendørs til et arrangement i blødt sidelys.',
      stats: [
        { value: 45, suffix: ' min.', label: 'fra ankomst til første kop' },
        { value: 600, suffix: '', label: 'kopper på en dag' },
        { value: 2, suffix: '', label: 'baristaer med hver gang' },
      ],
    },
    bags: {
      id: 'posen',
      eyebrow: '04 — I koppen',
      headline: 'Tre kaffer at vælge imellem.',
      alt: 'Fem sandfarvede kraftpapirsposer med kaffe står side om side på række i blødt sidelys mod en varm beige baggrund.',
      alt_single:
        'En enkelt sandfarvet kraftpapirspose med kaffe, fritlagt mod en gennemsigtig baggrund.',
      roasts: [
        {
          name: 'Espresso',
          note: 'Mørk chokolade, moden blomme, lang og rund afslutning.',
        },
        {
          name: 'Filter',
          note: 'Nektarin, hvid blomst, klar syre og et tørt eftersmag.',
        },
        {
          name: 'Koffeinfri',
          note: 'Bagt æble, rørsukker, blødt op uden at miste krop.',
        },
      ],
    },
  },

  cta: {
    headline: 'Lad os komme forbi.',
  },

  pages: {
    ydelser: {
      eyebrow: 'Ydelser',
      headline: 'Tre måder at få os ud.',
      intro:
        'Vi møder op med kværn, maskine og folk. I skal ikke andet end at åbne døren.',
      offerings: [
        {
          name: 'Firmaarrangementer',
          description:
            'Morgenmøder, konferencer, receptioner og kontordage. Vi står klar før den første gæst, skænker gennem hele dagen og rydder op efter os. Fra 30 til 800 kopper.',
        },
        {
          name: 'Bryllupper & private fester',
          description:
            'Kaffe efter middagen, hvor det plejer at gå i stå. Vi arbejder stille, klæder os efter anledningen og tilpasser os stedet — også når det er en lade uden strøm.',
        },
        {
          name: 'Messer & pop-up',
          description:
            'En bar, der trækker folk hen til jeres stand. Vi bygger op på under en time, kører hele dagen og kan brande koppen med jeres navn.',
        },
      ],
    },
    omOs: {
      eyebrow: 'Om os',
      headline: 'En vogn og fire par hænder.',
      body: [
        'Macinato begyndte med en ombygget vogn, en brugt espressomaskine og en overbevisning om, at kaffe til arrangementer ikke behøver at være dårlig. Den overbevisning kom af erfaring: vi havde stået til rigeligt mange konferencer med lunken kaffe fra en pumpekande.',
        'Vi rister ikke selv. Vi køber vores kaffe hos små nordiske brænderier, vi kender ved navn, og vi spørger hver gang, hvilken gård partiet kom fra, og hvad der blev betalt for det. Kan de ikke svare, køber vi ikke kaffen. Det er den eneste del af leddet, vi kan holde øje med, så vi holder øje med den.',
        'Resten laver vi selv. Vi er fire mennesker, og det er os, der kører vognen ud, bygger op, står bag disken hele dagen og tager opvasken med hjem. Det er derfor, vi ikke tager flere opgaver, end vi kan stå inde for, og det er derfor, det er os selv, I møder på dagen.',
        'Kaffen skal smage af det sted, den kom fra. Resten er arbejde.',
      ],
      imageAlt:
        'Kaffevognen sat op til et arrangement med espressomaskinen, kværnen og kopperne stillet frem.',
    },
    partnere: {
      eyebrow: 'Partnere',
      headline: 'Dem vi laver det med.',
      intro:
        'Faste samarbejder — steder og folk, vi kommer tilbage til, fordi arbejdet holder.',
      partners: [
        'Kigkurren Kollektiv',
        'Nordhavn Konferencecenter',
        'Bureau Kastrup',
        'Studio Frederiksberg',
        'Havneholmen Events',
        'Refshaleøen Hallerne',
        'Værket Aarhus',
        'Bryggen Bryllupper',
        'Møller & Dahl',
        'Nørrebro Madhus',
        'Klint Arkitekter',
        'Selskabslokalerne Valby',
      ],
    },
    kontakt: {
      eyebrow: 'Kontakt',
      headline: 'Fortæl os om dagen.',
      intro:
        'Skriv kort, hvad I skal holde, hvor mange I er, og hvornår. Vi vender tilbage inden for én arbejdsdag med et tilbud.',
      eventTypes: [
        'Firmaarrangement',
        'Bryllup eller privat fest',
        'Messe eller pop-up',
        'Andet',
      ],
      success: {
        headline: 'Tak. Vi har den.',
        body: 'Vi vender tilbage inden for én arbejdsdag. Haster det, så ring — nummeret står nedenfor.',
      },
    },
  },
} as const;

export type Site = typeof site;
