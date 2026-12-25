import type { HomeLanguage } from './intl-languages';

/** Published 2026-12-14. There is no earlier edition of this page to date. */
export const EDITORIAL_POLICY_DATE = '2026-12-14';

export const EDITORIAL_PATH = {
  vi: '/chinh-sach-bien-tap',
  en: '/en/editorial-policy',
  es: '/es/politica-editorial',
} as const;

export type EditorialLanguage = keyof typeof EDITORIAL_PATH;

export const EDITORIAL_ALTERNATES: Record<string, string> = {
  vi: EDITORIAL_PATH.vi,
  en: EDITORIAL_PATH.en,
  es: EDITORIAL_PATH.es,
  'x-default': EDITORIAL_PATH.en,
};

export const EDITORIAL_LINK_LABEL: Record<EditorialLanguage, string> = {
  vi: 'Chính sách biên tập',
  en: 'Editorial policy',
  es: 'Política editorial',
};

const BLOG_BYLINE: Partial<Record<HomeLanguage, string>> = {
  vi: 'Đội ngũ Nutree',
  en: 'The Nutree team',
  es: 'El equipo de Nutree',
  fr: 'L’équipe Nutree',
  de: 'Das Nutree-Team',
  ja: 'Nutreeチーム',
  zh: 'Nutree 团队',
  ar: 'فريق Nutree',
  ko: 'Nutree 팀',
  ru: 'команда Nutree',
};

/** The byline already used on that language's blog. Other languages keep the organization name. */
export function editorialByline(language: HomeLanguage): string {
  return BLOG_BYLINE[language] ?? 'Nutree';
}

/** Vietnamese, English and Spanish have their own page. Every other language uses the English one. */
export function editorialPath(language: string): string {
  if (language === 'vi') return EDITORIAL_PATH.vi;
  if (language === 'es') return EDITORIAL_PATH.es;
  return EDITORIAL_PATH.en;
}

export function editorialFromPath(pathname: string | null | undefined): EditorialLanguage | undefined {
  if (!pathname) return undefined;
  const path = pathname.split('?')[0].split('#')[0].replace(/\/$/, '') || '/';
  if (path === EDITORIAL_PATH.vi) return 'vi';
  if (path === EDITORIAL_PATH.en) return 'en';
  if (path === EDITORIAL_PATH.es) return 'es';
  return undefined;
}

export function isEditorialLanguage(language: string): language is EditorialLanguage {
  return language === 'vi' || language === 'en' || language === 'es';
}
