import type { CompareLanguage, CompetitorCard } from '../../types';

/** Name and one-sentence summary for the index, in each language this competitor has a page in. */
export const WELMI_CARD: Partial<Record<CompareLanguage, CompetitorCard>> = {
  vi: {
    name: 'Ứng dụng thay thế Welmi',
    summary: 'So sánh Nutree với Welmi về quét ảnh AI, ngân sách calo tuần, kho món ăn toàn cầu, ngôn ngữ và các điểm Welmi làm tốt',
  },
  en: {
    name: 'Welmi alternative',
    summary: 'How Nutree compares with Welmi on AI meal logging, weekly calorie budgets, micronutrients and languages, plus what Welmi does well',
  },
  es: {
    name: 'Alternativa a Welmi',
    summary: 'Cómo se compara Nutree con Welmi en registro con IA, presupuesto semanal de calorías, idiomas y planes, incluido lo que Welmi hace bien',
  },
};
