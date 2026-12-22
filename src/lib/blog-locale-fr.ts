import type { BlogLocaleConfig } from './blog-locales';

/**
 * The French blog, at /fr/blog. It is a /fr page, so the site chrome around it runs as French
 * (see intl-languages.ts) while the quiz and store links stay the English ones. It has no posts
 * until a file lands in content/blog/fr/; until then it is hidden from the sitemap and noindex.
 * The strings put a no-break space (U+00A0) before a colon, question mark or exclamation mark as French typography asks.
 */
export const FR_BLOG_LOCALE: BlogLocaleConfig = {
  locale: 'fr',
  path: '/fr/blog',
  contentDir: 'content/blog/fr',
  categorySegment: 'topic',
  pageSegment: 'page',
  feedPath: '/fr/blog/feed.xml',
  name: 'Blog nutrition Nutree',
  indexTitle: 'Blog Nutree : calories, perte de poids et menus équilibrés',
  description:
    'Une nutrition concrète : calories des aliments, macros, perte de poids, menus de la semaine et suivi des repas par IA, avec les sources.',
  htmlLang: 'fr',
  ogLocale: 'fr_FR',
  dateLocale: 'fr-FR',
  nativeName: 'Français',
  readingSpeed: { unit: 'words', perMinute: 200 },
  categories: [
    {
      id: 'fr-food-calories',
      slug: 'food-calories',
      label: 'Calories des aliments',
      description:
        'Combien de calories dans une baguette, un croissant ou un plat de pâtes ? Calories et valeurs nutritionnelles d’aliments courants, d’après la table de composition nutritionnelle Ciqual.',
    },
    {
      id: 'fr-weight-loss',
      slug: 'weight-loss',
      label: 'Perte de poids et prise de muscle',
      description:
        'Déficit calorique, perte de graisse, prise de muscle et maintien du poids, expliqués avec des chiffres plutôt que des conseils entendus çà et là.',
    },
    {
      id: 'fr-nutrition-basics',
      slug: 'nutrition-basics',
      label: 'Bases de la nutrition et comptage des calories',
      description:
        'Les bases sur les calories, les macronutriments et la dépense énergétique totale, et comment suivre ses repas au quotidien.',
    },
    {
      id: 'fr-meal-plans',
      slug: 'meal-plans',
      label: 'Menus et alimentation équilibrée',
      description:
        'Exemples de menus, petits-déjeuners riches en protéines, préparation des repas à l’avance et idées simples pour manger équilibré toute la semaine.',
    },
    {
      id: 'fr-ai-calorie-tracking',
      slug: 'ai-calorie-tracking',
      label: 'IA et applis de suivi des repas',
      description:
        'Comment l’IA reconnaît un plat à partir d’une photo, et comment s’en servir pour suivre plus facilement son alimentation.',
    },
    {
      id: 'fr-fitness',
      slug: 'fitness',
      label: 'Activité physique',
      description:
        'Marche, renforcement musculaire, cardio et mouvement au quotidien : combien en faire, ce que cela dépense et comment débuter sans risque.',
    },
    {
      id: 'fr-healthy-living',
      slug: 'healthy-living',
      label: 'Sommeil, stress et habitudes',
      description:
        'Sommeil, stress, hydratation et petites habitudes du quotidien qui soutiennent la santé, expliqués avec leurs sources.',
    },
  ],
  text: {
    home: 'Accueil',
    blog: 'Blog',
    eyebrow: 'Repères de nutrition',
    topic: 'Thème',
    allTopics: 'Tous',
    pageWord: 'Page',
    page: (page) => `Page ${page}`,
    emptyListing: 'Le premier article arrive bientôt. Revenez nous voir !',
    pagination: 'Pagination',
    newer: 'Plus récents',
    older: 'Plus anciens',
    byline: 'L’équipe Nutree',
    published: 'Publié le',
    updated: 'Mis à jour le',
    minutesRead: (minutes) => `${minutes} min de lecture`,
    draftBadge: 'Brouillon : visible uniquement en développement, jamais en production',
    tags: 'Mots-clés',
    toc: 'Dans cet article',
    related: 'Articles liés',
    disclaimerLabel: 'À propos des contenus santé',
    disclaimer:
      'Cet article est donné à titre d’information et ne remplace ni le diagnostic ni l’avis d’un médecin ou d’un diététicien. Si vous êtes enceinte, si vous allaitez, si vous avez un problème de santé ou si vous suivez un traitement, demandez conseil à un professionnel avant de modifier votre alimentation. Découvrez comment Nutree choisit ses',
    disclaimerLink: 'sources scientifiques',
    opensInNewTab: '(s’ouvre dans un nouvel onglet)',
    footnotes: 'Notes',
    footnoteBack: 'Retour au texte',
    callout: { tip: 'Astuce', note: 'Remarque', warning: 'Attention' },
    appCtaTitle: 'Envie de savoir combien de calories contient votre repas ?',
    appCtaBody:
      'Prenez une photo, scannez un code-barres ou saisissez le plat : Nutree estime les calories et les macros, puis ajuste vos objectifs selon vos progrès.',
    appCtaButton: 'Télécharger l’app Nutree',
    readThisArticle: 'Lire cet article en français',
    disclaimerEnd: '.',
  },
};
