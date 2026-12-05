/**
 * Pages in the app's other five languages: /es, /fr, /de, /ja, /zh.
 *
 * Besides the home page they have every calculator in the registry, the tools index, the comparison pages that exist in their language, the seven policies, the FAQ, the
 * account-deletion page, Why Nutree, Science & Sources and Contact. Everything else they link to (blog, quiz) is the English version, so the
 * rest of the site keeps treating these pages as English: the `Locale` they run under is 'en',
 * and only the text and a few links differ.
 */
import { BLOG_LOCALES, BLOG_LOCALE_LIST, type BlogLocale } from './blog-locales';
import { INTL_CALCULATOR_SLUGS, INTL_TOOLS_INDEX_SLUG } from './calculator-tools';
import { isIntlComparePath } from './compare/registry';
import { INTL_SUBPAGE_SLUGS } from './intl-pages/types';

export const INTL_LANGUAGES = ['es', 'fr', 'de', 'ja', 'zh'] as const;
export type IntlLanguage = (typeof INTL_LANGUAGES)[number];

/** Every language the home page is published in. */
export type HomeLanguage = 'vi' | 'en' | IntlLanguage;

export function isIntlLanguage(value: string | null | undefined): value is IntlLanguage {
  return INTL_LANGUAGES.some((language) => language === value);
}

/** Pages that exist under each of the five languages, besides the home page. Not blog or the quiz. */
const INTL_SUBPAGES: readonly string[] = [...INTL_CALCULATOR_SLUGS, INTL_TOOLS_INDEX_SLUG, ...INTL_SUBPAGE_SLUGS];

/** The languages among the five that have a blog (all five). Their blog lives at /<code>/blog. */
export type IntlBlogLanguage = BlogLocale & IntlLanguage;
export const INTL_BLOG_LANGUAGES: readonly IntlBlogLanguage[] = INTL_LANGUAGES.filter(
  (language): language is IntlBlogLanguage =>
    BLOG_LOCALE_LIST.some((locale) => locale === language && BLOG_LOCALES[locale].path === `/${language}/blog`)
);

export function isIntlBlogLanguage(value: string | null | undefined): value is IntlBlogLanguage {
  return INTL_BLOG_LANGUAGES.some((language) => language === value);
}

/**
 * `/es` → 'es', and `/es/bmi-calculator` → 'es'. A language with a blog also owns everything under
 * /<code>/blog, so `/ja/blog/<slug>` → 'ja'. Any other deeper path, such as `/es/unknown`, is not a
 * page in that language and returns undefined.
 */
export function intlLanguageFromPath(pathname: string | null | undefined): IntlLanguage | undefined {
  if (!pathname) return undefined;
  const segments = pathname.replace(/\/$/, '').slice(1).split('/');
  const [segment, subpage, ...rest] = segments;
  if (!isIntlLanguage(segment)) return undefined;
  if (subpage === 'blog' && isIntlBlogLanguage(segment)) return segment;
  // The comparison index and the comparison pages that exist in this language.
  if (isIntlComparePath(segments)) return segment;
  if (rest.length > 0) return undefined;
  if (subpage !== undefined && !INTL_SUBPAGES.some((item) => item === subpage)) return undefined;
  return segment;
}

export const INTL_HOME_PATH: Record<IntlLanguage, string> = {
  es: '/es',
  fr: '/fr',
  de: '/de',
  ja: '/ja',
  zh: '/zh',
};

/** Name of each language in that language, for the language links in the footer. */
export const HOME_LANGUAGE_NAMES: Record<HomeLanguage, string> = {
  vi: 'Tiếng Việt',
  en: 'English',
  es: 'Español',
  fr: 'Français',
  de: 'Deutsch',
  ja: '日本語',
  zh: '简体中文',
};

/** Open Graph locale for each language's home page. */
export const INTL_OG_LOCALE: Record<IntlLanguage, string> = {
  es: 'es_ES',
  fr: 'fr_FR',
  de: 'de_DE',
  ja: 'ja_JP',
  zh: 'zh_CN',
};

/**
 * App Store storefront for each language. The app is listed in all of them (checked with
 * itunes.apple.com/lookup on 2026-12-02); a visitor from another country is sent on by Apple.
 */
export const INTL_APP_STORE_COUNTRY: Record<IntlLanguage, string> = {
  es: 'es',
  fr: 'fr',
  de: 'de',
  ja: 'jp',
  zh: 'cn',
};

export const INTL_HOME_METADATA: Record<IntlLanguage, { title: string; description: string; imageAlt: string }> = {
  es: {
    title: 'Nutree | Escáner de Calorías IA, Contador de Macros y Nutrición',
    description:
      'No es otro contador de calorías. Nutree es un asistente de nutrición con IA que adapta tus objetivos diarios, planifica tus comidas y registra cada macro automáticamente.',
    imageAlt: 'Nutree, asistente de nutrición con IA para iOS y Android',
  },
  fr: {
    title: 'Nutree | Scanner de Calories IA, Suivi Macros et Assistant Repas',
    description:
      'Pas un compteur de calories de plus. Nutree est un assistant nutrition IA qui adapte vos objectifs quotidiens, planifie vos repas et suit chaque macro automatiquement.',
    imageAlt: 'Nutree, assistant nutrition IA sur iOS et Android',
  },
  de: {
    title: 'Nutree | KI-Kalorienscanner App, Makro-Tracker & Ernährungsassistent',
    description:
      'Nicht noch ein Kalorienzähler. Nutree ist ein KI-Ernährungsassistent, der deine Tagesziele anpasst, Mahlzeiten plant und jedes Makro automatisch trackt.',
    imageAlt: 'Nutree, KI-Ernährungsassistent für iOS und Android',
  },
  ja: {
    title: 'Nutree | AIカロリースキャナー・PFC管理・栄養アシスタント',
    description:
      'ただのカロリー計算アプリではありません。NutreeはAI栄養アシスタント。毎日の目標を自動で調整し、食事を提案し、PFCバランスを自動で記録します。',
    imageAlt: 'Nutree、iOSとAndroid対応のAI栄養アシスタント',
  },
  zh: {
    title: 'Nutree | AI 拍照算热量 App：卡路里扫描与宏量营养素追踪',
    description:
      '不只是又一款卡路里计算器。Nutree 是一款 AI 营养助手，自动调整每日目标、规划饮食，并追踪每一项宏量营养素。',
    imageAlt: 'Nutree，适用于 iOS 和 Android 的 AI 营养助手',
  },
};

/** Value for the `lang` attribute. Chinese names its script so browsers pick Simplified glyphs. */
export function htmlLang(language: HomeLanguage): string {
  return language === 'zh' ? 'zh-Hans' : language;
}

/** Every home page, in the order the footer lists them. */
export const HOME_LANGUAGE_LINKS: Array<{ code: HomeLanguage; href: string; name: string }> = [
  { code: 'vi', href: '/', name: HOME_LANGUAGE_NAMES.vi },
  { code: 'en', href: '/en', name: HOME_LANGUAGE_NAMES.en },
  ...INTL_LANGUAGES.map((code) => ({ code, href: INTL_HOME_PATH[code], name: HOME_LANGUAGE_NAMES[code] })),
];
