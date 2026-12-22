import type { BlogLocaleConfig } from './blog-locales';

/**
 * The Spanish blog, at /es/blog. It is a /es page, so the site chrome around it runs as Spanish
 * (see intl-languages.ts) while the quiz and store links stay the English ones. It has no posts
 * until a file lands in content/blog/es/; until then it is hidden from the sitemap and noindex.
 */
export const ES_BLOG_LOCALE: BlogLocaleConfig = {
  locale: 'es',
  path: '/es/blog',
  contentDir: 'content/blog/es',
  categorySegment: 'topic',
  pageSegment: 'page',
  feedPath: '/es/blog/feed.xml',
  name: 'Blog de nutrición de Nutree',
  indexTitle: 'Blog de Nutree: calorías, pérdida de peso y menús saludables',
  description:
    'Nutrición práctica y fácil de aplicar: calorías de los alimentos, macros, pérdida de peso, menús semanales y registro de comidas con IA, siempre con fuentes.',
  htmlLang: 'es',
  ogLocale: 'es_ES',
  dateLocale: 'es-ES',
  nativeName: 'Español',
  readingSpeed: { unit: 'words', perMinute: 200 },
  categories: [
    {
      id: 'es-food-calories',
      slug: 'food-calories',
      label: 'Calorías de los alimentos',
      description:
        'Cuántas calorías tienen el arroz, una tortilla de patatas o un plato de lentejas, con datos de tablas de composición de alimentos.',
    },
    {
      id: 'es-weight-loss',
      slug: 'weight-loss',
      label: 'Pérdida de peso y masa muscular',
      description:
        'Déficit calórico, pérdida de grasa y ganancia de músculo, explicados con cifras y fuentes en lugar de consejos de oídas.',
    },
    {
      id: 'es-nutrition-basics',
      slug: 'nutrition-basics',
      label: 'Nutrición básica y conteo de calorías',
      description:
        'Lo esencial sobre calorías, macronutrientes y gasto energético total, y cómo registrar tus comidas día a día.',
    },
    {
      id: 'es-meal-plans',
      slug: 'meal-plans',
      label: 'Menús y alimentación saludable',
      description:
        'Menús de ejemplo, desayunos con proteínas, preparación de comidas por adelantado y ideas sencillas para comer de forma equilibrada.',
    },
    {
      id: 'es-ai-calorie-tracking',
      slug: 'ai-calorie-tracking',
      label: 'IA y apps de registro de comidas',
      description:
        'Cómo reconoce la IA un plato a partir de una foto y cómo sacarle partido para llevar el registro de lo que comes.',
    },
    {
      id: 'es-fitness',
      slug: 'fitness',
      label: 'Ejercicio y movimiento',
      description:
        'Caminar, entrenar fuerza, cardio y moverse más cada día: cuánto hace falta, qué se gasta y cómo empezar con seguridad.',
    },
    {
      id: 'es-healthy-living',
      slug: 'healthy-living',
      label: 'Sueño, estrés y hábitos',
      description:
        'Sueño, estrés, hidratación y los pequeños hábitos diarios que cuidan tu salud, explicados con fuentes.',
    },
  ],
  text: {
    home: 'Inicio',
    blog: 'Blog',
    eyebrow: 'Guías de nutrición',
    topic: 'Tema',
    allTopics: 'Todos',
    pageWord: 'Página',
    page: (page) => `Página ${page}`,
    emptyListing: 'Estamos preparando el primer artículo. ¡Vuelve pronto!',
    pagination: 'Paginación',
    newer: 'Más recientes',
    older: 'Más antiguos',
    byline: 'El equipo de Nutree',
    published: 'Publicado el',
    updated: 'Actualizado el',
    minutesRead: (minutes) => `${minutes} min de lectura`,
    draftBadge: 'Borrador: solo se muestra en desarrollo, nunca en producción',
    tags: 'Etiquetas',
    toc: 'En este artículo',
    related: 'Artículos relacionados',
    disclaimerLabel: 'Sobre el contenido de salud',
    disclaimer:
      'Este artículo es solo informativo y no sustituye el diagnóstico ni el consejo de un médico o dietista-nutricionista. Si estás embarazada, das el pecho, tienes alguna enfermedad o tomas medicación, consulta con un profesional antes de cambiar tu alimentación. Consulta cómo elige Nutree sus',
    disclaimerLink: 'fuentes científicas',
    opensInNewTab: '(se abre en una pestaña nueva)',
    footnotes: 'Notas',
    footnoteBack: 'Volver al texto',
    callout: { tip: 'Consejo', note: 'Nota', warning: 'Atención' },
    appCtaTitle: '¿Quieres saber cuántas calorías tiene tu comida?',
    appCtaBody:
      'Haz una foto, escanea un código de barras o escribe el plato: Nutree estima las calorías y los macros por ti y ajusta tus objetivos según tu progreso.',
    appCtaButton: 'Descarga la app Nutree',
    readThisArticle: 'Leer este artículo en español',
    disclaimerEnd: '.',
  },
};
