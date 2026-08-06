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
    phone: '+45 25 36 18 87',
    /** Pretty form for display; `phone` stays E.164 for tel: links. */
    phoneDisplay: '+45 25 36 18 87',
    cvr: '46 10 46 76',
    instagram: {
      label: 'Instagram',
      handle: '@macinato_coffee',
      href: 'https://instagram.com/macinato_coffee',
    },
  },

  /**
   * Temporary site-wide notice. Delete this block (and the <NoticeBar /> in
   * app/layout.tsx) once Macinato is trading — nothing else references it.
   */
  notice: {
    text: 'Bemærk: Vi er endnu ikke i drift, og hjemmesiden er stadig under opbygning. Det er derfor ikke muligt at booke arrangementer lige nu. Tak for jeres tålmodighed!',
    dismissLabel: 'Luk besked',
  },

  nav: [
    { label: 'Hjem', href: '/' },
    { label: 'Ydelser', href: '/ydelser' },
    { label: 'Kontakt', href: '/kontakt' },
    { label: 'Partnere', href: '/partnere' },
    { label: 'Om os', href: '/om-os' },
  ] satisfies NavItem[],

  /**
   * Front page — Apple product-page idiom.
   *
   * One idea per stop: a headline, one image, and at most one line. If a
   * sentence doesn't fit on one line at a comfortable width, it is too long
   * for this page and belongs on an interior page instead.
   */
  front: {
    hero: {
      headline: 'Din barista. Lige ved hånden.',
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
      headline: 'Partnere.',
      /**
       * No partners are listed yet. Rather than invent names or ship an empty
       * grid, the page says so — `PartnerGrid` renders this whenever
       * `partners` is empty, so adding real names later needs no code change.
       */
      empty: 'Her er ikke noget at se endnu.',
      partners: [] as readonly string[],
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
