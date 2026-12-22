import type { BlogLocaleConfig } from './blog-locales';

/**
 * The German blog, at /de/blog. It is a /de page, so the site chrome around it runs as German
 * (see intl-languages.ts) while the quiz and store links stay the English ones. It has no posts
 * until a file lands in content/blog/de/; until then it is hidden from the sitemap and noindex.
 */
export const DE_BLOG_LOCALE: BlogLocaleConfig = {
  locale: 'de',
  path: '/de/blog',
  contentDir: 'content/blog/de',
  categorySegment: 'topic',
  pageSegment: 'page',
  feedPath: '/de/blog/feed.xml',
  name: 'Nutree Ernährungsblog',
  indexTitle: 'Nutree Blog: Kalorien, Abnehmen und Ernährungspläne',
  description:
    'Ernährungswissen für den Alltag: Kalorien von Lebensmitteln, Makros, Abnehmen, Wochenpläne und Mahlzeiten-Tracking mit KI, immer mit Quellen.',
  htmlLang: 'de',
  ogLocale: 'de_DE',
  dateLocale: 'de-DE',
  nativeName: 'Deutsch',
  readingSpeed: { unit: 'words', perMinute: 200 },
  categories: [
    {
      id: 'de-food-calories',
      slug: 'food-calories',
      label: 'Kalorien von Lebensmitteln',
      description:
        'Wie viele Kalorien hat eine Scheibe Brot, eine Brezel oder ein Teller Spätzle? Kalorien und Nährwerte alltäglicher Lebensmittel, mit Angaben aus dem Bundeslebensmittelschlüssel.',
    },
    {
      id: 'de-weight-loss',
      slug: 'weight-loss',
      label: 'Abnehmen und Muskelaufbau',
      description:
        'Kaloriendefizit, Fettabbau, Muskelaufbau und Gewicht halten: erklärt mit Zahlen und Quellen statt mit Hörensagen.',
    },
    {
      id: 'de-nutrition-basics',
      slug: 'nutrition-basics',
      label: 'Ernährungsgrundlagen und Kalorienzählen',
      description:
        'Die Grundlagen zu Kalorien, Makronährstoffen und Gesamtenergieverbrauch und wie du deine Mahlzeiten im Alltag erfasst.',
    },
    {
      id: 'de-meal-plans',
      slug: 'meal-plans',
      label: 'Ernährungspläne und gesunde Ernährung',
      description:
        'Beispielpläne, eiweißreiche Frühstücke, Meal Prep und einfache Ideen für eine ausgewogene Ernährung im Alltag.',
    },
    {
      id: 'de-ai-calorie-tracking',
      slug: 'ai-calorie-tracking',
      label: 'KI und Ernährungs-Apps',
      description: 'Wie KI Gerichte auf Fotos erkennt und wie du damit deine Mahlzeiten einfacher erfasst.',
    },
    {
      id: 'de-fitness',
      slug: 'fitness',
      label: 'Bewegung & Training',
      description:
        'Gehen, Krafttraining, Ausdauer und mehr Bewegung im Alltag: wie viel sinnvoll ist, was es verbraucht und wie der Einstieg gelingt.',
    },
    {
      id: 'de-healthy-living',
      slug: 'healthy-living',
      label: 'Schlaf, Stress & Gewohnheiten',
      description:
        'Schlaf, Stress, Trinken und kleine Alltagsgewohnheiten, die die Gesundheit unterstützen, mit Quellen erklärt.',
    },
  ],
  text: {
    home: 'Startseite',
    blog: 'Blog',
    eyebrow: 'Ernährungswissen',
    topic: 'Thema',
    allTopics: 'Alle',
    pageWord: 'Seite',
    page: (page) => `Seite ${page}`,
    emptyListing: 'Der erste Artikel ist in Vorbereitung. Schau bald wieder vorbei!',
    pagination: 'Seitennavigation',
    newer: 'Neuere Artikel',
    older: 'Ältere Artikel',
    byline: 'Das Nutree-Team',
    published: 'Veröffentlicht am',
    updated: 'Aktualisiert am',
    minutesRead: (minutes) => `${minutes} Min. Lesezeit`,
    draftBadge: 'Entwurf: nur in der Entwicklung sichtbar, nie in der Produktion',
    tags: 'Schlagwörter',
    toc: 'In diesem Artikel',
    related: 'Ähnliche Artikel',
    disclaimerLabel: 'Hinweis zu Gesundheitsthemen',
    disclaimer:
      'Dieser Artikel dient nur der allgemeinen Information und ersetzt weder eine Diagnose noch die Beratung durch Ärztinnen, Ärzte oder Ernährungsfachkräfte. Wenn du schwanger bist, stillst, eine Erkrankung hast oder Medikamente nimmst, sprich vor einer Ernährungsumstellung mit einer Fachperson. Hier erfährst du, wie Nutree seine',
    disclaimerLink: 'wissenschaftlichen Quellen',
    opensInNewTab: '(öffnet in neuem Tab)',
    footnotes: 'Fußnoten',
    footnoteBack: 'Zurück zum Text',
    callout: { tip: 'Tipp', note: 'Hinweis', warning: 'Achtung' },
    appCtaTitle: 'Wie viele Kalorien hat deine Mahlzeit?',
    appCtaBody:
      'Foto machen, Barcode scannen oder das Gericht eintippen: Nutree schätzt Kalorien und Makros für dich und passt deine Ziele an deinen Fortschritt an.',
    appCtaButton: 'Nutree-App herunterladen',
    readThisArticle: 'Diesen Artikel auf Deutsch lesen',
    disclaimerEnd: 'auswählt.',
  },
};
