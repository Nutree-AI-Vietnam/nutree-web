import { SITE_CONFIG } from '@/lib/constants';
import { ORGANIZATION_ID } from '@/lib/structured-data';
import { EN_FOODS } from './data-en';
import { ES_FOODS } from './data-es';
import { JA_FOODS } from './data-ja';
import { KO_FOODS } from './data-ko';
import { VI_FOODS } from './data-vi';
import { FOOD_LOCALE_COPY } from './locale-copy';
import { FOOD_LOCALES, foodHubPath, foodItemPath, type FoodItem, type FoodLocale } from './types';

export { FOOD_LOCALE_COPY } from './locale-copy';
export { FOOD_LOCALES, foodHubPath, foodItemPath, isFoodLocale } from './types';
export type { FoodCategory, FoodItem, FoodLocale } from './types';

const FOODS_BY_LOCALE: Record<FoodLocale, readonly FoodItem[]> = {
  vi: VI_FOODS,
  en: EN_FOODS,
  ja: JA_FOODS,
  ko: KO_FOODS,
  es: ES_FOODS,
};

export function getFoodsForLocale(locale: FoodLocale): readonly FoodItem[] {
  return FOODS_BY_LOCALE[locale];
}

export function getFoodBySlug(locale: FoodLocale, slug: string): FoodItem | undefined {
  return FOODS_BY_LOCALE[locale].find((item) => item.slug === slug);
}

export function getRelatedFoods(locale: FoodLocale, item: FoodItem, limit = 6): FoodItem[] {
  const all = FOODS_BY_LOCALE[locale];
  const sameCategory = all.filter((f) => f.category === item.category && f.slug !== item.slug);
  if (sameCategory.length >= limit) return sameCategory.slice(0, limit);
  const others = all.filter((f) => f.category !== item.category && f.slug !== item.slug);
  return [...sameCategory, ...others].slice(0, limit);
}

export function getAllFoodSitemapPaths(): string[] {
  return FOOD_LOCALES.flatMap((locale) => [
    foodHubPath(locale),
    ...FOODS_BY_LOCALE[locale].map((item) => foodItemPath(locale, item.slug)),
  ]);
}

export function isFoodDbPath(pathname: string): boolean {
  if (pathname === '/calo' || pathname.startsWith('/calo/')) return true;
  for (const locale of FOOD_LOCALES) {
    if (locale === 'vi') continue;
    const prefix = `/${locale}/calories`;
    if (pathname === prefix || pathname.startsWith(`${prefix}/`)) return true;
  }
  return false;
}

export function foodHubAlternates(): Record<string, string> {
  return {
    vi: foodHubPath('vi'),
    en: foodHubPath('en'),
    ja: foodHubPath('ja'),
    ko: foodHubPath('ko'),
    es: foodHubPath('es'),
    'x-default': foodHubPath('en'),
  };
}

export function foodItemStructuredData(locale: FoodLocale, item: FoodItem) {
  const copy = FOOD_LOCALE_COPY[locale];
  const hubUrl = `${SITE_CONFIG.url}${foodHubPath(locale)}`;
  const url = `${SITE_CONFIG.url}${foodItemPath(locale, item.slug)}`;
  const faqs = copy.itemFaq(item);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${url}#page`,
        url,
        name: copy.itemH1(item),
        description: copy.itemMetaDescription(item),
        inLanguage: copy.langTag,
        publisher: {
          '@type': 'Organization',
          '@id': ORGANIZATION_ID,
          name: SITE_CONFIG.name,
          url: SITE_CONFIG.url,
        },
        mainEntity: {
          '@type': 'NutritionInformation',
          servingSize: item.servingLabel,
          calories: `${item.kcal} calories`,
          proteinContent: `${item.proteinG} g`,
          carbohydrateContent: `${item.carbsG} g`,
          fatContent: `${item.fatG} g`,
          fiberContent: `${item.fiberG} g`,
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: copy.breadcrumbHome, item: `${SITE_CONFIG.url}/` },
          { '@type': 'ListItem', position: 2, name: copy.breadcrumbHub, item: hubUrl },
          { '@type': 'ListItem', position: 3, name: item.name, item: url },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        url,
        inLanguage: copy.langTag,
        mainEntity: faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        })),
      },
    ],
  };
}

export function foodHubStructuredData(locale: FoodLocale) {
  const copy = FOOD_LOCALE_COPY[locale];
  const foods = FOODS_BY_LOCALE[locale];
  const url = `${SITE_CONFIG.url}${foodHubPath(locale)}`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${url}#page`,
        url,
        name: copy.hubTitle,
        description: copy.hubMetaDescription,
        inLanguage: copy.langTag,
        publisher: {
          '@type': 'Organization',
          '@id': ORGANIZATION_ID,
          name: SITE_CONFIG.name,
          url: SITE_CONFIG.url,
        },
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: foods.length,
          itemListElement: foods.map((item, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: `${item.name} (${item.kcal} kcal)`,
            url: `${SITE_CONFIG.url}${foodItemPath(locale, item.slug)}`,
          })),
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: copy.breadcrumbHome, item: `${SITE_CONFIG.url}/` },
          { '@type': 'ListItem', position: 2, name: copy.breadcrumbHub, item: url },
        ],
      },
    ],
  };
}
