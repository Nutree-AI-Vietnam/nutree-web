import type { CompetitorFacts } from '../../types';

/**
 * Fitia, from its OWN pages only. Each source was opened on 2026-12-03 and the sentence confirmed
 * (the quoted text is what the page said that day):
 *
 * - app-store (https://apps.apple.com/es/app/id1448277011, seller "Nutrition Technologies SAC",
 *   Spanish listing): "Registra alimentos con foto, voz o escribiendo (como notas)" / "Toma una foto
 *   y obtén las calorías automáticamente" / "Registra calorías, macros, fibra, azúcares, grasas
 *   saturadas y más" / "Información nutricional original de Latinoamérica y España para un registro
 *   preciso" / "Planes de comida personalizados" / "Recetas personalizadas hechas por nutricionistas" /
 *   "Lista de compras automática" / "Ayuno intermitente con temporizadores automáticos" / "Fitia Teams:
 *   Crea equipos con amigos o familia" / "Seguimiento de peso, grasa corporal y medidas" /
 *   "Sincronización con Apple Health, Garmin, Fitbit y más" / the language list (EN FR DE IT PT ES).
 * - google-play (https://play.google.com/store/apps/details?id=com.nutrition.technologies.Fitia,
 *   Spanish listing): "Escanea un código de barras" / "Solo di lo que comiste y el registro por voz" /
 *   "busca en nuestra base de datos verificada" / "Micronutrientes: vitaminas y minerales" / "agua" /
 *   "Calidad de los alimentos: … sin procesar, procesados y ultraprocesados" / "Puntaje Nutricional
 *   diario" / "Fitia Coach" / "Ayuno intermitente" / "plan de comidas … lista de compras".
 * - home (https://fitia.app/es/, the company site; answered the page reader but returned 429 to a plain
 *   request, so its sentences were read through the page reader and re-checked as verbatim quotes):
 *   "Fitia tiene una versión gratuita para registrar alimentos, contar calorías y llevar un seguimiento
 *   nutricional básico." / "Premium añade planes de alimentación personalizados, listas de compras y
 *   herramientas nutricionales avanzadas." / "Nuestras recetas son creadas por profesionales de
 *   nutrición." / "Nuestro equipo de nutrición verifica que la información de los alimentos de marca
 *   coincida con la de su envase." / the country list with a food database page for Mexico, Chile,
 *   Argentina, Peru, Colombia, Costa Rica, Ecuador, Dominican Republic, Uruguay, Spain and Brazil.
 *
 * Left out because no official page we could read states it: a web app (the home page only says a
 * subscription can be started from the site), a weekly calorie budget, medication tracking. The
 * listings also quote user counts, a rating and "number one" claims; none of it is used.
 */
export const FITIA_FACTS: CompetitorFacts = {
  name: 'Fitia',
  maker: { name: 'Nutrition Technologies SAC', sourceIds: ['app-store'] },
  officialDomains: ['fitia.app'],
  sources: [
    {
      id: 'home',
      title: 'Fitia: sitio oficial (preguntas frecuentes y bases de datos por país)',
      url: 'https://fitia.app/es/',
      checked: '2026-12-03',
    },
    {
      id: 'app-store',
      title: 'Fitia: Contador de Calorías, ficha de la App Store (España)',
      url: 'https://apps.apple.com/es/app/id1448277011',
      checked: '2026-12-03',
    },
    {
      id: 'google-play',
      title: 'Fitia: Contar Calorías. Dietas, ficha de Google Play (España)',
      url: 'https://play.google.com/store/apps/details?id=com.nutrition.technologies.Fitia&hl=es&gl=es',
      checked: '2026-12-03',
    },
  ],
  facts: {
    platforms: { status: 'yes', detail: 'iOS, Android', sourceIds: ['app-store', 'google-play'] },
    photoLogging: { status: 'yes', sourceIds: ['app-store', 'google-play'] },
    barcodeScan: { status: 'yes', sourceIds: ['google-play'] },
    textLogging: { status: 'yes', sourceIds: ['app-store'] },
    voiceLogging: { status: 'yes', sourceIds: ['app-store', 'google-play'] },
    foodSearch: { status: 'yes', sourceIds: ['google-play'] },
    macros: { status: 'yes', sourceIds: ['app-store', 'google-play'] },
    micronutrients: { status: 'yes', sourceIds: ['google-play'] },
    weeklyBudget: { status: 'unknown', sourceIds: [] },
    mealIdeas: { status: 'yes', sourceIds: ['app-store', 'home'], tier: 'paid' },
    exerciseLogging: { status: 'unknown', sourceIds: [] },
    waterTracking: { status: 'yes', sourceIds: ['app-store', 'google-play'] },
    integrations: { status: 'yes', detail: 'Apple Health, Garmin, Fitbit', sourceIds: ['app-store'] },
    languages: { status: 'yes', detail: 'EN, FR, DE, IT, PT, ES', sourceIds: ['app-store'] },
  },
  extras: {
    aiCoach: { status: 'yes', sourceIds: ['app-store', 'google-play'] },
    intermittentFasting: { status: 'yes', sourceIds: ['app-store', 'google-play'] },
  },
  plan: { noCostTier: true, paidTiers: ['Premium'], sourceIds: ['home'] },
};
