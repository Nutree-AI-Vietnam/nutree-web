import type { CompareLanguage, CompetitorCard } from '../../types';

/** Name and one-sentence summary for the index, in each language this competitor has a page in. */
export const FITIA_CARD: Partial<Record<CompareLanguage, CompetitorCard>> = {
  en: {
    name: 'Fitia alternative',
    summary: 'How Nutree compares with Fitia, the nutrition app built for Spanish-speaking countries, including where Fitia is stronger',
  },
  es: {
    name: 'Alternativa a Fitia',
    summary: 'Cómo se compara Nutree con Fitia en registro de comidas, bases de datos de alimentos de cada país, ayuno intermitente y planes, incluido en qué es más fuerte Fitia',
  },
};
