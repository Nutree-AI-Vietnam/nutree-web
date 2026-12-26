import type { HomeLanguage } from './intl-languages';

/**
 * Visible caption for the homepage star row. The App Store figure is from the Vietnam
 * storefront (see STORE_RATING). The caption names that storefront and does not show a
 * rating count, because counts go stale and must not be added across stores or countries.
 */
const CAPTION: Record<HomeLanguage, string> = {
  vi: 'App Store Việt Nam',
  en: 'App Store Vietnam',
  es: 'App Store Vietnam',
  fr: 'App Store Vietnam',
  de: 'App Store Vietnam',
  ja: 'ベトナムのApp Store',
  zh: '越南 App Store',
  'zh-tw': '越南 App Store',
  ko: '베트남 App Store',
  th: 'App Store เวียดนาม',
  id: 'App Store Vietnam',
  ms: 'App Store Vietnam',
  ru: 'App Store Вьетнам',
  km: 'App Store វៀតណាម',
  my: 'ဗီယက်နမ် App Store',
  ar: 'App Store فيتنام',
};

export function appStoreRatingCaption(language: HomeLanguage): string {
  return CAPTION[language];
}
