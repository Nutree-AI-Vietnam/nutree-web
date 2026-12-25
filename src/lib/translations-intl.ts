import type { IntlLanguage } from './intl-languages';
import { translations, type TranslationStrings } from './translations';
import { home as zhTwHome } from './locales/zh-tw/home';
import { home as koHome } from './locales/ko/home';
import { home as thHome } from './locales/th/home';
import { home as idHome } from './locales/id/home';
import { home as msHome } from './locales/ms/home';
import { home as ruHome } from './locales/ru/home';
import { home as kmHome } from './locales/km/home';
import { home as myHome } from './locales/my/home';
import { home as arHome } from './locales/ar/home';

/**
 * Home page text for /es, /fr, /de, /ja and /zh. Each language overrides the sections the home
 * page, header, footer and cookie banner render; everything else falls back to English, which is
 * also the language of the pages these home pages link to.
 *
 * Translated from the English strings in `translations.ts`. Keep the same claims and no more:
 * no price, no "free", no medical promise. The testimonials are the same four as in English.
 */
export type HomeOverrides = Pick<
  TranslationStrings,
  'common' | 'nav' | 'hero' | 'socialProof' | 'howItWorks' | 'features' | 'comparison' | 'testimonials' | 'finalCta' | 'cookies'
> & { footer: Partial<TranslationStrings['footer']> };

const es: HomeOverrides = {
  common: {
    backHome: 'Volver al inicio',
    home: 'Inicio',
    appStoreDownloadLabel: 'Descarga Nutree en el App Store',
    googlePlayDownloadLabel: 'Consigue Nutree en Google Play',
    startupPartners: 'Socios para startups',
    partnerWebsiteLabel: (name) => `Sitio web de ${name}`,
    goToFeature: (index) => `Ir a la función ${index}`,
    dashboardScreenshotAlt: 'Captura del panel diario de Nutree',
    featureScreenshotAlt: (title) => `Captura de ${title}`,
    ctaScreenshotAlt: 'Captura de la bienvenida de la app Nutree',
    pauseAnimation: 'Pausar animación',
    playAnimation: 'Reproducir animación',
  },
  nav: { howItWorks: 'Cómo funciona', features: 'Funciones', blog: 'Blog', purchase: 'Comprar', download: 'Descargar' },
  hero: {
    badge: 'Contador de calorías y nutrición con IA',
    headlines: ['IDEAS.', 'REGISTRA.', 'LOGRA.'],
    subheadline:
      'No es otro contador de calorías. Nutree adapta tus objetivos diarios, planifica tus comidas y registra cada macro, de forma automática.',
    primaryCta: 'Crear mi plan',
    primaryCtaHint: 'Responde unas preguntas y recibe un plan hecho para tu cuerpo y tu objetivo.',
    orDownload: 'o descarga la app',
    trustBadges: { personalizedPlan: 'Planes Premium personalizados', languages: '16 idiomas' },
  },
  socialProof: {
    appStore: 'App Store',
    playStore: 'Google Play',
    essential: 'Essential Health & Fitness Apps',
    ratingLabel: 'App contador de calorías con IA',
    ratingDetail: 'Valoración en App Store y Google Play',
  },
  howItWorks: {
    eyebrow: 'Tres pasos al día',
    title: 'Cómo funciona {Nutree}',
    subtitle: 'Tú registras lo que comes. Nutree hace los cálculos y adapta tus objetivos; solo te queda comer y entrenar.',
    steps: [
      { title: 'Registra', description: 'Haz una foto, escanea un código de barras o describe tu comida con tus palabras' },
      { title: 'Adapta', description: 'La IA desglosa los macros y reequilibra tu presupuesto semanal automáticamente' },
      { title: 'Logra', description: 'Definición, volumen o recomposición: alcanza tu meta con objetivos diarios que se adaptan' },
    ],
  },
  features: {
    eyebrow: 'Todo en una app',
    title: '¿Qué incluye {Nutree}?',
    subtitle: 'Desde tu primer cálculo de TDEE hasta la sugerencia para la cena de hoy.',
    swipeHint: 'Desliza para ver las funciones',
    items: [
      {
        id: 'tdee',
        title: 'Ciencia del TDEE para ganar músculo',
        description:
          'Calculamos tu gasto energético diario total (TDEE) con fórmulas respaldadas por la ciencia y fijamos un objetivo de calorías preciso para ganar músculo magro y perder grasa a la vez: la recomposición.',
      },
      { id: 'ai-scanning', title: 'Registro de comidas sin esfuerzo', description: 'Haz una foto, escanea un código de barras o escribe lo que comiste. La IA hace el resto.' },
      { id: 'meal-suggestions', title: 'Sugerencias de comidas cada día', description: 'Comidas personalizadas con porciones exactas y recetas paso a paso, ajustadas a tus objetivos.' },
      {
        id: 'dashboard',
        title: 'Objetivos diarios que se adaptan',
        description:
          'Nutree usa un presupuesto semanal de calorías. Las calorías que sobran o faltan se reparten entre los días restantes: mañana no vuelve a tu plan diario original.',
      },
      { id: 'edit', title: 'Objetivos basados en la ciencia', description: 'Definición, volumen o recomposición: macros según tu peso (g/kg) y un TDEE personalizado para tu cuerpo.' },
      {
        id: 'languages',
        title: '16 idiomas',
        description:
          'Usa Nutree en inglés, vietnamita, español, francés, alemán, japonés, chino simplificado, chino tradicional, coreano, tailandés, indonesio, malayo, ruso, jemer, birmano o árabe, con tema claro u oscuro y unidades métricas o imperiales.',
      },
    ],
  },
  comparison: {
    eyebrow: 'No es otro contador de calorías',
    title: 'Un contador de calorías vs. {Nutree}',
    subtitle: 'Contar es la parte fácil. Nutree está hecho para lo que pasa después de saltarte el almuerzo, de una cena grande o de una semana larga.',
    columns: { counter: 'Contador de calorías', nutree: 'Nutree' },
    rows: [
      { label: 'Objetivos diarios', counter: 'El mismo número todos los días.', nutree: 'Un presupuesto semanal que reequilibra los días que te quedan.' },
      { label: 'Registrar una comida', counter: 'Pesarla, buscarla, elegir la porción.', nutree: 'Una foto, un código de barras o una frase. La IA desglosa cada ingrediente.' },
      { label: 'Qué comer después', counter: 'Lo decides tú.', nutree: 'Sugerencias con porciones exactas y recetas que encajan con lo que te queda hoy.' },
      { label: 'Después de un día de excesos', counter: 'Empezar de cero mañana.', nutree: 'Las calorías extra se reparten en la semana. La proteína se mantiene; los carbohidratos y la grasa se ajustan.' },
    ],
    footnote: '¿Quieres las reglas exactas del presupuesto semanal y sus límites diarios?',
    footnoteLink: 'Lee las preguntas frecuentes',
  },
  testimonials: {
    title: '¿Por qué elegir {Nutree}?',
    disclaimer:
      'Los resultados varían de una persona a otra. Los cambios de peso de estos testimonios son relatos individuales. Las cifras de calorías y macros de Nutree son estimaciones de la IA, no consejo médico. Esta nota no verifica los resultados anteriores.',
    items: [
      { id: '1', quote: 'Nutree cambió por completo mi forma de registrar lo que como. La IA es increíblemente precisa y me ahorra muchísimo tiempo cada día. ¡Por fin cumplo mis objetivos de proteína de forma constante!', author: 'Sarah M.', role: 'Aficionada al fitness', achievement: 'Perdió 7 kg en 3 meses' },
      { id: '2', quote: 'Con mi trabajo nunca tenía tiempo de registrar las comidas a mano. Ahora hago una foto y listo. La planificación de comidas me ha cambiado la preparación de la semana.', author: 'David K.', role: 'Ingeniero de software', achievement: 'Ganó 5 kg de músculo' },
      { id: '3', quote: 'He probado todas las apps de nutrición. Nutree es, con diferencia, la más precisa y la más fácil de usar.', author: 'Linh T.', role: 'Madre trabajadora', achievement: 'La más fácil de usar' },
      { id: '4', quote: 'Las sugerencias de comidas de la IA dan en el clavo. Aprendió mis gustos rápido y ahora me propone platos que de verdad quiero comer. ¡Llevo 9 kg menos y sigo!', author: 'Marcus J.', role: 'Entrenador personal', achievement: 'La recomienda a sus clientes' },
    ],
  },
  finalCta: {
    badge: 'Empieza tu cambio',
    headline: 'La vida se complica. Nutree mantiene tus objetivos de nutrición en marcha.',
    subtext: 'Responde unas preguntas, recibe tu plan y deja que Nutree lo adapte a la vida real, para que nunca tengas que empezar de cero.',
    primaryCta: 'Crear mi plan',
    orDownload: 'o descarga la app',
    trustMessage: 'Hecho en torno a tus objetivos',
  },
  footer: {
    description: 'No es otro contador de calorías. Nutree es un asistente de nutrición con IA que adapta tus objetivos diarios, planifica tus comidas y registra cada macro automáticamente.',
    quickLinks: 'Enlaces rápidos',
    getInTouch: 'Contacto',
    contactPrompt: '¿Tienes preguntas o comentarios? Nos encantará leerte.',
    contactSupport: 'Contactar con soporte',
    copyright: 'Nutree. Todos los derechos reservados.',
    privacyPolicy: 'Política de privacidad',
    termsOfService: 'Términos del servicio',
    research: 'Ciencia y fuentes',
    faq: 'Preguntas frecuentes',
    why: 'Por qué Nutree',
    blog: 'Blog de nutrición',
    contact: 'Contáctanos',
    cookieChoices: 'Preferencias de cookies',
    deleteAccount: 'Eliminar cuenta',
  },
  cookies: {
    title: 'Cookies',
    body: 'PostHog mide las visitas por defecto para mejorar el sitio. Las cookies de TikTok y Google para anuncios solo se activan si las permites. Rechazar desactiva la medición de visitas.',
    privacy: 'Política de privacidad',
    reject: 'Rechazar',
    accept: 'Permitir cookies',
  },
};

const fr: HomeOverrides = {
  common: {
    backHome: 'Retour à l’accueil',
    home: 'Accueil',
    appStoreDownloadLabel: 'Télécharger Nutree dans l’App Store',
    googlePlayDownloadLabel: 'Obtenir Nutree sur Google Play',
    startupPartners: 'Partenaires startups',
    partnerWebsiteLabel: (name) => `Site de ${name}`,
    goToFeature: (index) => `Aller à la fonctionnalité ${index}`,
    dashboardScreenshotAlt: 'Capture du tableau de bord quotidien de Nutree',
    featureScreenshotAlt: (title) => `Capture : ${title}`,
    ctaScreenshotAlt: 'Capture de l’écran d’accueil de l’app Nutree',
    pauseAnimation: 'Mettre l’animation en pause',
    playAnimation: 'Lancer l’animation',
  },
  nav: { howItWorks: 'Fonctionnement', features: 'Fonctionnalités', blog: 'Blog', purchase: 'Acheter', download: 'Télécharger' },
  hero: {
    badge: 'Compteur de calories et nutrition par IA',
    headlines: ['IDÉES.', 'SUIVI.', 'PROGRÈS.'],
    subheadline:
      'Pas un compteur de calories de plus. Nutree adapte vos objectifs quotidiens, planifie vos repas et suit chaque macro, automatiquement.',
    primaryCta: 'Créer mon plan',
    primaryCtaHint: 'Répondez à quelques questions et recevez un plan conçu pour votre corps et votre objectif.',
    orDownload: 'ou téléchargez l’app',
    trustBadges: { personalizedPlan: 'Plans Premium personnalisés', languages: '16 langues' },
  },
  socialProof: {
    appStore: 'App Store',
    playStore: 'Google Play',
    essential: 'Essential Health & Fitness Apps',
    ratingLabel: 'App compteur de calories par IA',
    ratingDetail: 'Note sur l’App Store et Google Play',
  },
  howItWorks: {
    eyebrow: 'Trois étapes par jour',
    title: 'Comment fonctionne {Nutree}',
    subtitle: 'Vous notez ce que vous mangez. Nutree fait les calculs et adapte vos objectifs : il ne vous reste qu’à manger et à vous entraîner.',
    steps: [
      { title: 'Notez', description: 'Prenez une photo, scannez un code-barres ou décrivez votre repas en une phrase' },
      { title: 'Adaptez', description: 'L’IA détaille les macros et rééquilibre automatiquement votre budget hebdomadaire' },
      { title: 'Réussissez', description: 'Sèche, prise de masse ou recomposition : atteignez votre objectif avec des cibles quotidiennes qui s’adaptent' },
    ],
  },
  features: {
    eyebrow: 'Tout dans une seule app',
    title: 'Que contient {Nutree} ?',
    subtitle: 'De votre premier calcul de TDEE à la suggestion pour le dîner de ce soir.',
    swipeHint: 'Faites défiler pour voir les fonctionnalités',
    items: [
      {
        id: 'tdee',
        title: 'La science du TDEE pour prendre du muscle',
        description:
          'Nous calculons votre dépense énergétique journalière totale (TDEE) avec des formules validées scientifiquement, puis fixons un objectif calorique précis pour prendre du muscle et perdre du gras en même temps : la recomposition.',
      },
      { id: 'ai-scanning', title: 'Un suivi des repas sans effort', description: 'Prenez une photo, scannez un code-barres ou écrivez ce que vous avez mangé. L’IA s’occupe du reste.' },
      { id: 'meal-suggestions', title: 'Des idées de repas chaque jour', description: 'Des repas personnalisés avec les portions exactes et des recettes pas à pas, adaptés à vos objectifs.' },
      {
        id: 'dashboard',
        title: 'Des objectifs quotidiens qui s’adaptent',
        description:
          'Nutree utilise un budget calorique hebdomadaire. Les calories en trop ou en moins sont réparties sur les jours restants : demain ne repart pas de votre plan quotidien d’origine.',
      },
      { id: 'edit', title: 'Des objectifs fondés sur la science', description: 'Sèche, prise de masse ou recomposition : des macros selon votre poids (g/kg) et un TDEE adapté à votre corps.' },
      {
        id: 'languages',
        title: '16 langues',
        description:
          'Utilisez Nutree en anglais, vietnamien, espagnol, français, allemand, japonais, chinois simplifié, chinois traditionnel, coréen, thaï, indonésien, malais, russe, khmer, birman ou arabe, avec thème clair ou sombre et unités métriques ou impériales.',
      },
    ],
  },
  comparison: {
    eyebrow: 'Pas un compteur de calories de plus',
    title: 'Un compteur de calories vs. {Nutree}',
    subtitle: 'Compter, c’est la partie facile. Nutree est conçu pour ce qui se passe après un déjeuner sauté, un gros dîner ou une longue semaine.',
    columns: { counter: 'Compteur de calories', nutree: 'Nutree' },
    rows: [
      { label: 'Objectifs quotidiens', counter: 'Le même chiffre tous les jours.', nutree: 'Un budget hebdomadaire qui rééquilibre les jours qu’il vous reste.' },
      { label: 'Noter un repas', counter: 'Peser, chercher, choisir une portion.', nutree: 'Une photo, un code-barres ou une phrase. L’IA détaille chaque ingrédient.' },
      { label: 'Quoi manger ensuite', counter: 'À vous de trouver.', nutree: 'Des suggestions avec portions exactes et recettes, adaptées à ce qu’il vous reste aujourd’hui.' },
      { label: 'Après un gros écart', counter: 'Repartir de zéro demain.', nutree: 'Les calories en trop sont réparties sur la semaine. Les protéines restent fixes ; glucides et lipides s’ajustent.' },
    ],
    footnote: 'Vous voulez les règles exactes du budget hebdomadaire et de ses limites quotidiennes ?',
    footnoteLink: 'Lire la FAQ',
  },
  testimonials: {
    title: 'Pourquoi choisir {Nutree} ?',
    disclaimer:
      'Les résultats varient d’une personne à l’autre. Les changements de poids cités sont des témoignages individuels. Les chiffres de calories et de macros de Nutree sont des estimations de l’IA, pas un avis médical. Cette note ne vérifie pas les résultats ci-dessus.',
    items: [
      { id: '1', quote: 'Nutree a complètement changé ma façon de suivre ce que je mange. L’IA est incroyablement précise et me fait gagner un temps fou chaque jour. J’atteins enfin mes objectifs de protéines régulièrement !', author: 'Sarah M.', role: 'Passionnée de fitness', achievement: '7 kg perdus en 3 mois' },
      { id: '2', quote: 'Avec mon travail, je n’avais jamais le temps de noter mes repas à la main. Maintenant je prends une photo et c’est fait. La planification des repas a changé ma préparation de la semaine.', author: 'David K.', role: 'Ingénieur logiciel', achievement: '5 kg de muscle gagnés' },
      { id: '3', quote: 'J’ai essayé toutes les apps de nutrition. Nutree est de loin la plus précise et la plus simple.', author: 'Linh T.', role: 'Maman active', achievement: 'La plus simple à utiliser' },
      { id: '4', quote: 'Les suggestions de repas de l’IA tombent juste. Elle a vite compris mes goûts et propose maintenant des plats que j’ai vraiment envie de manger. Déjà 9 kg en moins, et ça continue !', author: 'Marcus J.', role: 'Coach sportif', achievement: 'La recommande à ses clients' },
    ],
  },
  finalCta: {
    badge: 'Commencez votre transformation',
    headline: 'La vie est chargée. Nutree garde vos objectifs nutrition sur les rails.',
    subtext: 'Répondez à quelques questions, recevez votre plan et laissez Nutree l’adapter à la vraie vie, pour ne jamais avoir à repartir de zéro.',
    primaryCta: 'Créer mon plan',
    orDownload: 'ou téléchargez l’app',
    trustMessage: 'Conçu autour de vos objectifs',
  },
  footer: {
    description: 'Pas un compteur de calories de plus. Nutree est un assistant nutrition IA qui adapte vos objectifs quotidiens, planifie vos repas et suit chaque macro automatiquement.',
    quickLinks: 'Liens rapides',
    getInTouch: 'Nous contacter',
    contactPrompt: 'Une question ou un retour ? Nous serons ravis de vous lire.',
    contactSupport: 'Contacter le support',
    copyright: 'Nutree. Tous droits réservés.',
    privacyPolicy: 'Politique de confidentialité',
    termsOfService: 'Conditions d’utilisation',
    research: 'Science et sources',
    faq: 'FAQ',
    why: 'Pourquoi Nutree',
    blog: 'Blog nutrition',
    contact: 'Contact',
    cookieChoices: 'Choix des cookies',
    deleteAccount: 'Supprimer le compte',
  },
  cookies: {
    title: 'Cookies',
    body: 'PostHog mesure les visites par défaut pour améliorer le site. Les cookies TikTok et Google pour les publicités restent désactivés tant que vous ne les autorisez pas. Refuser désactive la mesure des visites.',
    privacy: 'Politique de confidentialité',
    reject: 'Refuser',
    accept: 'Accepter',
  },
};

const de: HomeOverrides = {
  common: {
    backHome: 'Zurück zur Startseite',
    home: 'Startseite',
    appStoreDownloadLabel: 'Nutree im App Store laden',
    googlePlayDownloadLabel: 'Nutree bei Google Play holen',
    startupPartners: 'Startup-Partner',
    partnerWebsiteLabel: (name) => `Website von ${name}`,
    goToFeature: (index) => `Zu Funktion ${index}`,
    dashboardScreenshotAlt: 'Screenshot des Nutree-Tagesdashboards',
    featureScreenshotAlt: (title) => `Screenshot: ${title}`,
    ctaScreenshotAlt: 'Screenshot des Einstiegs in die Nutree-App',
    pauseAnimation: 'Animation pausieren',
    playAnimation: 'Animation abspielen',
  },
  nav: { howItWorks: 'So funktioniert’s', features: 'Funktionen', blog: 'Blog', purchase: 'Kaufen', download: 'Download' },
  hero: {
    badge: 'KI-Kalorienzähler & Ernährungsassistent',
    headlines: ['PLANEN.', 'TRACKEN.', 'SCHAFFEN.'],
    subheadline:
      'Nicht noch ein Kalorienzähler. Nutree passt deine Tagesziele an, plant deine Mahlzeiten und trackt jedes Makro – automatisch.',
    primaryCta: 'Meinen Plan erstellen',
    primaryCtaHint: 'Beantworte ein paar Fragen und erhalte einen Plan für deinen Körper und dein Ziel.',
    orDownload: 'oder App laden',
    trustBadges: { personalizedPlan: 'Personalisierte Premium-Pläne', languages: '16 Sprachen' },
  },
  socialProof: {
    appStore: 'App Store',
    playStore: 'Google Play',
    essential: 'Essential Health & Fitness Apps',
    ratingLabel: 'KI-Kalorienzähler-App',
    ratingDetail: 'Bewertung im App Store & bei Google Play',
  },
  howItWorks: {
    eyebrow: 'Drei Schritte am Tag',
    title: 'So funktioniert {Nutree}',
    subtitle: 'Du trägst ein, was du isst. Nutree rechnet und passt deine Ziele an – dir bleibt nur noch essen und trainieren.',
    steps: [
      { title: 'Eintragen', description: 'Foto machen, Barcode scannen oder die Mahlzeit einfach in Worten beschreiben' },
      { title: 'Anpassen', description: 'Die KI schlüsselt die Makros auf und gleicht dein Wochenbudget automatisch aus' },
      { title: 'Erreichen', description: 'Diät, Aufbau oder Rekomposition – erreiche dein Ziel mit Tageszielen, die sich anpassen' },
    ],
  },
  features: {
    eyebrow: 'Alles in einer App',
    title: 'Was steckt in {Nutree}?',
    subtitle: 'Von deiner ersten TDEE-Berechnung bis zum Vorschlag fürs Abendessen heute.',
    swipeHint: 'Wischen, um die Funktionen zu sehen',
    items: [
      {
        id: 'tdee',
        title: 'TDEE-Wissenschaft für den Aufbau',
        description:
          'Wir berechnen deinen Gesamtenergieumsatz (TDEE) mit wissenschaftlich fundierten Formeln und setzen ein genaues Kalorienziel, damit du gleichzeitig Muskeln aufbaust und Fett verlierst – die Rekomposition.',
      },
      { id: 'ai-scanning', title: 'Mahlzeiten mühelos eintragen', description: 'Foto machen, Barcode scannen oder eintippen, was du gegessen hast. Den Rest erledigt die KI.' },
      { id: 'meal-suggestions', title: 'Tägliche Essensvorschläge', description: 'Persönliche Mahlzeiten mit genauen Portionen und Schritt-für-Schritt-Rezepten, passend zu deinen Zielen.' },
      {
        id: 'dashboard',
        title: 'Tagesziele, die sich anpassen',
        description:
          'Nutree arbeitet mit einem Kalorienbudget pro Woche. Übrige oder zusätzliche Kalorien werden auf die restlichen Tage verteilt – morgen startet nicht wieder mit deinem ursprünglichen Tagesplan.',
      },
      { id: 'edit', title: 'Wissenschaftlich fundierte Ziele', description: 'Diät, Aufbau oder Rekomposition – Makros nach Körpergewicht (g/kg) und ein TDEE, der zu deinem Körper passt.' },
      {
        id: 'languages',
        title: '16 Sprachen',
        description:
          'Nutze Nutree auf Englisch, Vietnamesisch, Spanisch, Französisch, Deutsch, Japanisch, vereinfachtem oder traditionellem Chinesisch, Koreanisch, Thai, Indonesisch, Malaiisch, Russisch, Khmer, Birmanisch oder Arabisch – mit hellem oder dunklem Design und metrischen oder imperialen Einheiten.',
      },
    ],
  },
  comparison: {
    eyebrow: 'Nicht noch ein Kalorienzähler',
    title: 'Ein Kalorienzähler vs. {Nutree}',
    subtitle: 'Zählen ist der leichte Teil. Nutree ist für das gemacht, was nach einem ausgelassenen Mittagessen, einem großen Abendessen oder einer langen Woche passiert.',
    columns: { counter: 'Kalorienzähler', nutree: 'Nutree' },
    rows: [
      { label: 'Tagesziele', counter: 'Jeden Tag dieselbe Zahl.', nutree: 'Ein Wochenbudget, das die verbleibenden Tage neu ausgleicht.' },
      { label: 'Eine Mahlzeit eintragen', counter: 'Wiegen, suchen, Portion auswählen.', nutree: 'Ein Foto, ein Barcode oder ein Satz. Die KI schlüsselt jede Zutat auf.' },
      { label: 'Was als Nächstes essen', counter: 'Das überlegst du selbst.', nutree: 'Vorschläge mit genauen Portionen und Rezepten, passend zu dem, was heute noch übrig ist.' },
      { label: 'Nach einem großen Tag', counter: 'Morgen von vorn anfangen.', nutree: 'Zusätzliche Kalorien verteilen sich über die Woche. Protein bleibt fest; Kohlenhydrate und Fett bewegen sich.' },
    ],
    footnote: 'Du willst die genauen Regeln des Wochenbudgets und seiner Tagesgrenzen kennen?',
    footnoteLink: 'Zur FAQ',
  },
  testimonials: {
    title: 'Warum {Nutree}?',
    disclaimer:
      'Ergebnisse sind von Person zu Person verschieden. Die genannten Gewichtsveränderungen sind persönliche Berichte. Die Kalorien- und Makrowerte von Nutree sind KI-Schätzungen und keine medizinische Beratung. Dieser Hinweis bestätigt die obigen Ergebnisse nicht.',
    items: [
      { id: '1', quote: 'Nutree hat komplett verändert, wie ich mein Essen tracke. Die KI ist unglaublich genau und spart mir jeden Tag viel Zeit. Endlich erreiche ich meine Proteinziele regelmäßig!', author: 'Sarah M.', role: 'Fitness-Fan', achievement: '7 kg in 3 Monaten abgenommen' },
      { id: '2', quote: 'Im Job hatte ich nie Zeit, Mahlzeiten von Hand einzutragen. Jetzt mache ich ein Foto und bin fertig. Die Essensplanung hat meine Wochenvorbereitung verändert.', author: 'David K.', role: 'Softwareentwickler', achievement: '5 kg Muskeln aufgebaut' },
      { id: '3', quote: 'Ich habe jede Ernährungs-App ausprobiert. Nutree ist mit Abstand die genaueste und am einfachsten zu bedienen.', author: 'Linh T.', role: 'Berufstätige Mutter', achievement: 'Am einfachsten zu bedienen' },
      { id: '4', quote: 'Die Essensvorschläge der KI treffen genau. Sie hat meine Vorlieben schnell gelernt und schlägt jetzt Gerichte vor, die ich wirklich essen möchte. Schon 9 kg weniger!', author: 'Marcus J.', role: 'Personal Trainer', achievement: 'Empfiehlt es seinen Kunden' },
    ],
  },
  finalCta: {
    badge: 'Starte deine Veränderung',
    headline: 'Das Leben ist voll. Nutree hält deine Ernährungsziele auf Kurs.',
    subtext: 'Beantworte ein paar Fragen, erhalte deinen Plan und lass Nutree ihn an den Alltag anpassen – damit du nie wieder von vorn anfangen musst.',
    primaryCta: 'Meinen Plan erstellen',
    orDownload: 'oder App laden',
    trustMessage: 'Auf deine Ziele zugeschnitten',
  },
  footer: {
    description: 'Nicht noch ein Kalorienzähler. Nutree ist ein KI-Ernährungsassistent, der deine Tagesziele anpasst, Mahlzeiten plant und jedes Makro automatisch trackt.',
    quickLinks: 'Schnellzugriff',
    getInTouch: 'Kontakt',
    contactPrompt: 'Fragen oder Feedback? Wir freuen uns auf deine Nachricht.',
    contactSupport: 'Support kontaktieren',
    copyright: 'Nutree. Alle Rechte vorbehalten.',
    privacyPolicy: 'Datenschutzerklärung',
    termsOfService: 'Nutzungsbedingungen',
    research: 'Wissenschaft & Quellen',
    faq: 'FAQ',
    why: 'Warum Nutree',
    blog: 'Ernährungsblog',
    contact: 'Kontakt',
    cookieChoices: 'Cookie-Einstellungen',
    deleteAccount: 'Konto löschen',
  },
  cookies: {
    title: 'Cookies',
    body: 'PostHog misst Besuche standardmäßig, damit wir die Seite verbessern können. TikTok- und Google-Cookies für Anzeigen bleiben aus, bis du sie erlaubst. Ablehnen schaltet die Besuchsmessung aus.',
    privacy: 'Datenschutzerklärung',
    reject: 'Ablehnen',
    accept: 'Cookies erlauben',
  },
};

const ja: HomeOverrides = {
  common: {
    backHome: 'ホームに戻る',
    home: 'ホーム',
    appStoreDownloadLabel: 'App StoreでNutreeをダウンロード',
    googlePlayDownloadLabel: 'Google PlayでNutreeを入手',
    startupPartners: 'スタートアップパートナー',
    partnerWebsiteLabel: (name) => `${name}のウェブサイト`,
    goToFeature: (index) => `機能${index}へ`,
    dashboardScreenshotAlt: 'Nutreeの毎日のダッシュボード画面',
    featureScreenshotAlt: (title) => `${title}の画面`,
    ctaScreenshotAlt: 'Nutreeアプリの初期設定画面',
    pauseAnimation: 'アニメーションを一時停止',
    playAnimation: 'アニメーションを再生',
  },
  nav: { howItWorks: '使い方', features: '機能', blog: 'ブログ', purchase: '購入', download: 'ダウンロード' },
  hero: {
    badge: 'AIカロリー計算・栄養アシスタント',
    headlines: ['提案。', '記録。', '達成。'],
    subheadline: 'ただのカロリー計算アプリではありません。Nutreeは毎日の目標を調整し、食事を提案し、すべてのPFCを自動で記録します。',
    primaryCta: 'プランを作成する',
    primaryCtaHint: 'いくつかの質問に答えるだけで、体と目標に合わせたプランが届きます。',
    orDownload: 'またはアプリを入手',
    trustBadges: { personalizedPlan: 'あなた専用のPremiumプラン', languages: '16言語対応' },
  },
  socialProof: {
    appStore: 'App Store',
    playStore: 'Google Play',
    essential: 'Essential Health & Fitness Apps',
    ratingLabel: 'AIカロリー計算アプリ',
    ratingDetail: 'App StoreとGoogle Playの評価',
  },
  howItWorks: {
    eyebrow: '1日3ステップ',
    title: '{Nutree}の使い方',
    subtitle: '食べたものを記録するだけ。計算と目標の調整はNutreeにおまかせ。あとは食べて、トレーニングするだけです。',
    steps: [
      { title: '記録する', description: '写真を撮る、バーコードを読み取る、または食事を文章で入力するだけ' },
      { title: '調整する', description: 'AIがPFCを分析し、1週間の予算を自動でバランスし直します' },
      { title: '達成する', description: '減量・増量・リコンプ。自動で調整される毎日の目標でゴールへ' },
    ],
  },
  features: {
    eyebrow: 'すべてをひとつのアプリで',
    title: '{Nutree}でできること',
    subtitle: '最初のTDEE計算から、今夜の夕食の提案まで。',
    swipeHint: 'スワイプして機能を見る',
    items: [
      {
        id: 'tdee',
        title: 'TDEEの科学で体づくり',
        description:
          '科学的根拠のある計算式で1日の総消費カロリー（TDEE）を算出し、正確なカロリー目標を設定。筋肉を増やしながら脂肪を落とす「リコンプ」を目指せます。',
      },
      { id: 'ai-scanning', title: '手間のない食事記録', description: '写真を撮る、バーコードを読み取る、または食べたものを入力するだけ。あとはAIが処理します。' },
      { id: 'meal-suggestions', title: '毎日の食事提案', description: '目標に合わせた食事を、正確な分量と手順つきのレシピで提案します。' },
      {
        id: 'dashboard',
        title: '自動で調整される毎日の目標',
        description: 'Nutreeは1週間単位のカロリー予算を使います。余ったカロリーや超えたカロリーは残りの日に配分され、翌日に元の計画へリセットされることはありません。',
      },
      { id: 'edit', title: '科学に基づく目標設定', description: '減量・増量・リコンプ。体重あたり（g/kg）のPFCと、あなたの体に合わせたTDEEで設定します。' },
      {
        id: 'languages',
        title: '16言語対応',
        description: '英語、ベトナム語、スペイン語、フランス語、ドイツ語、日本語、簡体字中国語、繁体字中国語、韓国語、タイ語、インドネシア語、マレー語、ロシア語、クメール語、ミャンマー語、アラビア語で使えます。ダーク／ライトテーマ、メートル法／ヤード・ポンド法にも対応。',
      },
    ],
  },
  comparison: {
    eyebrow: 'ただのカロリー計算ではありません',
    title: 'カロリー計算アプリ vs. {Nutree}',
    subtitle: '数えるのは簡単な部分。Nutreeは、昼食を抜いた日、食べすぎた夜、忙しい1週間の「そのあと」のために作られています。',
    columns: { counter: 'カロリー計算アプリ', nutree: 'Nutree' },
    rows: [
      { label: '毎日の目標', counter: '毎日同じ数字。', nutree: '残りの日を自動でバランスし直す1週間の予算。' },
      { label: '食事の記録', counter: '量って、検索して、分量を選ぶ。', nutree: '写真、バーコード、またはひとこと。AIが食材ごとに分析します。' },
      { label: '次に何を食べるか', counter: '自分で考える。', nutree: '今日の残りに合う、正確な分量とレシピつきの提案。' },
      { label: '食べすぎた日のあと', counter: '明日また最初から。', nutree: '超えたカロリーは1週間に配分。たんぱく質は固定、炭水化物と脂質が動きます。' },
    ],
    footnote: '1週間の予算と1日の変動幅の正確なルールを知りたい方は',
    footnoteLink: 'FAQを読む',
  },
  testimonials: {
    title: '{Nutree}が選ばれる理由',
    disclaimer:
      '結果には個人差があります。ここに記載の体重の変化は個人の報告です。Nutreeのカロリーと栄養素の数値はAIによる推定で、医療上の助言ではありません。この注記は上記の結果を保証するものではありません。',
    items: [
      { id: '1', quote: 'Nutreeで食事の記録のしかたがすっかり変わりました。AIは驚くほど正確で、毎日かなりの時間が節約できます。やっとたんぱく質の目標を安定して達成できるようになりました！', author: 'Sarah M.', role: 'フィットネス愛好家', achievement: '3か月で7kg減' },
      { id: '2', quote: '仕事が忙しく、食事を手入力する時間がありませんでした。今は写真を撮るだけで完了。食事プラン機能のおかげで、1週間の作り置きが変わりました。', author: 'David K.', role: 'ソフトウェアエンジニア', achievement: '筋肉5kg増' },
      { id: '3', quote: '栄養管理アプリはひと通り試しました。Nutreeがいちばん正確で、いちばん使いやすいです。', author: 'Linh T.', role: '働くママ', achievement: 'いちばん使いやすい' },
      { id: '4', quote: 'AIの食事提案がとても的確です。好みをすぐに覚えて、本当に食べたいものを提案してくれます。9kg減って、まだ続いています！', author: 'Marcus J.', role: 'パーソナルトレーナー', achievement: 'クライアントにもおすすめ' },
    ],
  },
  finalCta: {
    badge: '今日から始めよう',
    headline: '毎日は忙しい。Nutreeが栄養目標を軌道に保ちます。',
    subtext: 'いくつかの質問に答えてプランを受け取ったら、あとはNutreeが実際の生活に合わせて調整。もう最初からやり直す必要はありません。',
    primaryCta: 'プランを作成する',
    orDownload: 'またはアプリを入手',
    trustMessage: 'あなたの目標に合わせて設計',
  },
  footer: {
    description: 'ただのカロリー計算アプリではありません。NutreeはAI栄養アシスタント。毎日の目標を調整し、食事を計画し、すべてのPFCを自動で記録します。',
    quickLinks: 'クイックリンク',
    getInTouch: 'お問い合わせ',
    contactPrompt: 'ご質問やご意見をお待ちしています。',
    contactSupport: 'サポートに連絡',
    copyright: 'Nutree. 全著作権所有。',
    privacyPolicy: 'プライバシーポリシー',
    termsOfService: '利用規約',
    research: '科学的根拠と出典',
    faq: 'よくある質問',
    why: 'Nutreeを選ぶ理由',
    blog: '栄養ブログ',
    contact: 'お問い合わせ',
    cookieChoices: 'Cookieの設定',
    deleteAccount: 'アカウントを削除',
    companyInfo: '会社の連絡先',
    companyName: '会社名',
    taxId: '税番号（MST）',
    taxIssuedDate: '発行日',
    taxIssuedPlace: '発行機関',
    address: '登記住所',
    email: 'メール',
  },
  cookies: {
    title: 'Cookie',
    body: 'PostHogはサイト改善のため、初期状態で訪問を計測します。広告用のTikTokとGoogleのCookieは許可するまでオフです。拒否すると訪問の計測を止めます。',
    privacy: 'プライバシーポリシー',
    reject: '拒否',
    accept: '許可',
  },
};

const zh: HomeOverrides = {
  common: {
    backHome: '返回首页',
    home: '首页',
    appStoreDownloadLabel: '在 App Store 下载 Nutree',
    googlePlayDownloadLabel: '在 Google Play 获取 Nutree',
    startupPartners: '创业合作伙伴',
    partnerWebsiteLabel: (name) => `${name} 网站`,
    goToFeature: (index) => `前往功能 ${index}`,
    dashboardScreenshotAlt: 'Nutree 每日仪表盘截图',
    featureScreenshotAlt: (title) => `${title}截图`,
    ctaScreenshotAlt: 'Nutree 应用引导页截图',
    pauseAnimation: '暂停动画',
    playAnimation: '播放动画',
  },
  nav: { howItWorks: '使用方法', features: '功能', blog: '博客', purchase: '购买', download: '下载' },
  hero: {
    badge: 'AI 卡路里计算与营养助手',
    headlines: ['推荐。', '记录。', '达成。'],
    subheadline: '不只是又一款卡路里计算器。Nutree 自动调整你的每日目标、规划饮食，并追踪每一项宏量营养素。',
    primaryCta: '生成我的计划',
    primaryCtaHint: '回答几个问题，获得一份根据你的身体和目标制定的计划。',
    orDownload: '或下载应用',
    trustBadges: { personalizedPlan: '个性化 Premium 计划', languages: '16 种语言' },
  },
  socialProof: {
    appStore: 'App Store',
    playStore: 'Google Play',
    essential: 'Essential Health & Fitness Apps',
    ratingLabel: 'AI 卡路里计算应用',
    ratingDetail: 'App Store 与 Google Play 评分',
  },
  howItWorks: {
    eyebrow: '每天三步',
    title: '{Nutree} 如何使用',
    subtitle: '你只需记录吃了什么。Nutree 负责计算并调整目标，你只管吃饭和训练。',
    steps: [
      { title: '记录', description: '拍一张照片、扫描条形码，或用一句话描述你的这一餐' },
      { title: '调整', description: 'AI 分析宏量营养素，并自动重新平衡你的每周预算' },
      { title: '达成', description: '减脂、增肌或身体重组，用会自动调整的每日目标达成你的目标' },
    ],
  },
  features: {
    eyebrow: '一个应用，全部搞定',
    title: '{Nutree} 有哪些功能？',
    subtitle: '从第一次计算 TDEE，到今晚晚餐的建议。',
    swipeHint: '滑动查看功能',
    items: [
      {
        id: 'tdee',
        title: '用 TDEE 科学塑造体型',
        description: '我们用有科学依据的公式计算你的每日总能量消耗（TDEE），再设定精确的卡路里目标，帮助你在增加瘦肌肉的同时减少脂肪，也就是身体重组。',
      },
      { id: 'ai-scanning', title: '轻松记录饮食', description: '拍照、扫描条形码，或输入你吃了什么。剩下的交给 AI。' },
      { id: 'meal-suggestions', title: '每日饮食建议', description: '根据你的目标推荐个性化餐食，附带精确分量和分步食谱。' },
      {
        id: 'dashboard',
        title: '自动调整的每日目标',
        description: 'Nutree 使用每周卡路里预算。剩余或超出的卡路里会分摊到本周剩下的几天，明天不会重置回最初的每日计划。',
      },
      { id: 'edit', title: '以科学为依据的目标', description: '减脂、增肌或身体重组，按体重（克/公斤）设定宏量营养素，TDEE 也根据你的身体量身计算。' },
      {
        id: 'languages',
        title: '16 种语言',
        description: '支持英语、越南语、西班牙语、法语、德语、日语、简体中文、繁体中文、韩语、泰语、印尼语、马来语、俄语、高棉语、缅甸语和阿拉伯语，并提供深色/浅色主题和公制/英制单位。',
      },
    ],
  },
  comparison: {
    eyebrow: '不只是卡路里计算器',
    title: '卡路里计算器 vs. {Nutree}',
    subtitle: '计数是最简单的部分。Nutree 是为之后的事情而设计的：漏掉的午餐、丰盛的晚餐，或漫长的一周。',
    columns: { counter: '卡路里计算器', nutree: 'Nutree' },
    rows: [
      { label: '每日目标', counter: '每天都是同一个数字。', nutree: '每周预算，自动重新平衡剩下的几天。' },
      { label: '记录一餐', counter: '称重、搜索、选择分量。', nutree: '一张照片、一个条形码或一句话。AI 会拆解每一种食材。' },
      { label: '接下来吃什么', counter: '自己想办法。', nutree: '给出带精确分量和食谱的建议，正好符合你今天剩余的额度。' },
      { label: '吃多了的一天之后', counter: '明天从头再来。', nutree: '多出的卡路里分摊到整周。蛋白质保持不变，碳水和脂肪相应调整。' },
    ],
    footnote: '想了解每周预算及其每日浮动上限的具体规则？',
    footnoteLink: '阅读常见问题',
  },
  testimonials: {
    title: '为什么选择 {Nutree}？',
    disclaimer: '结果因人而异。这些评价中提到的体重变化均为个人反馈。Nutree 的卡路里和宏量营养素数值是 AI 估算值，不构成医疗建议。本说明不对上述结果作出证实。',
    items: [
      { id: '1', quote: 'Nutree 彻底改变了我记录饮食的方式。AI 非常准确，每天为我节省了大量时间。我终于能稳定达到蛋白质目标了！', author: 'Sarah M.', role: '健身爱好者', achievement: '3 个月减重 7 公斤' },
      { id: '2', quote: '工作太忙，我以前根本没时间手动记录每一餐。现在拍张照片就完成了。饮食规划功能让我每周的备餐轻松了很多。', author: 'David K.', role: '软件工程师', achievement: '增肌 5 公斤' },
      { id: '3', quote: '市面上的营养应用我都试过。Nutree 是最准确、也最好用的。', author: 'Linh T.', role: '职场妈妈', achievement: '最好用的一款' },
      { id: '4', quote: 'AI 的饮食建议非常到位。它很快就了解了我的口味，现在推荐的都是我真正想吃的。已经减了 9 公斤，还在继续！', author: 'Marcus J.', role: '私人教练', achievement: '推荐给学员使用' },
    ],
  },
  finalCta: {
    badge: '现在开始改变',
    headline: '生活再忙，Nutree 也让你的营养目标不偏离。',
    subtext: '回答几个问题，拿到你的计划，然后让 Nutree 根据真实生活来调整它，你再也不用从头开始。',
    primaryCta: '生成我的计划',
    orDownload: '或下载应用',
    trustMessage: '围绕你的目标而设计',
  },
  footer: {
    description: '不只是又一款卡路里计算器。Nutree 是一款 AI 营养助手，自动调整每日目标、规划饮食，并追踪每一项宏量营养素。',
    quickLinks: '快速链接',
    getInTouch: '联系我们',
    contactPrompt: '有问题或建议？欢迎随时联系我们。',
    contactSupport: '联系客服',
    copyright: 'Nutree. 保留所有权利。',
    privacyPolicy: '隐私政策',
    termsOfService: '服务条款',
    research: '科学依据与来源',
    faq: '常见问题',
    why: '为什么选择 Nutree',
    blog: '营养博客',
    contact: '联系我们',
    cookieChoices: 'Cookie 设置',
    deleteAccount: '删除账户',
  },
  cookies: {
    title: 'Cookie',
    body: 'PostHog 默认统计访问，以便改进网站。用于广告的 TikTok 和 Google Cookie 在你允许之前保持关闭。拒绝后将停止访问统计。',
    privacy: '隐私政策',
    reject: '拒绝',
    accept: '允许',
  },
};

function withEnglishFallback(overrides: HomeOverrides): TranslationStrings {
  const english = translations.en;
  return { ...english, ...overrides, footer: { ...english.footer, ...overrides.footer } };
}

export const intlTranslations: Record<IntlLanguage, TranslationStrings> = {
  es: withEnglishFallback(es),
  fr: withEnglishFallback(fr),
  de: withEnglishFallback(de),
  ja: withEnglishFallback(ja),
  zh: withEnglishFallback(zh),
  'zh-tw': withEnglishFallback(zhTwHome),
  ko: withEnglishFallback(koHome),
  th: withEnglishFallback(thHome),
  id: withEnglishFallback(idHome),
  ms: withEnglishFallback(msHome),
  ru: withEnglishFallback(ruHome),
  km: withEnglishFallback(kmHome),
  my: withEnglishFallback(myHome),
  ar: withEnglishFallback(arHome),
};
