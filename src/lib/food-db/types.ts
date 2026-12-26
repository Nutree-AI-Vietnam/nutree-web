export type FoodLocale = 'vi' | 'en' | 'ja' | 'ko' | 'es';

export const FOOD_LOCALES: readonly FoodLocale[] = ['vi', 'en', 'ja', 'ko', 'es'] as const;

export type FoodCategory = 'dishes' | 'protein' | 'carbs' | 'fruits-veg' | 'drinks-snacks';

export interface FoodItem {
  slug: string;
  name: string;
  /** Default everyday serving label, e.g. "1 tô vừa (~550 g)" or "1 medium banana (118 g)". */
  servingLabel: string;
  /** Weight in grams for 1 default serving. */
  servingGrams: number;
  /** Nutrition per 1 default serving. */
  kcal: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  fiberG: number;
  category: FoodCategory;
  /** Primary reference source (USDA FoodData Central, Viện Dinh dưỡng Quốc gia, MEXT, KFCT, Nutree 340k+ dataset). */
  source: string;
  /** Practical 1-sentence nutrition note (zero medical claims). */
  tip: string;
  /** Optional deep-dive blog post path if one exists on the same locale. */
  relatedPost?: string;
}

export function foodHubPath(locale: FoodLocale): string {
  if (locale === 'vi') return '/calo';
  return `/${locale}/calories`;
}

export function foodItemPath(locale: FoodLocale, slug: string): string {
  return `${foodHubPath(locale)}/${slug}`;
}

export function isFoodLocale(value: string): value is FoodLocale {
  return (FOOD_LOCALES as readonly string[]).includes(value);
}
