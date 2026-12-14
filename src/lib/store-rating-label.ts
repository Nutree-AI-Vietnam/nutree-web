import { STORE_RATING } from './constants';
import { numberLocale, type HomeLanguage } from './intl-languages';

/**
 * Visible caption for the homepage star row. The number is STORE_RATING.appStoreRatingCount,
 * read from the App Store listing (see constants.ts). The structured data uses that same count,
 * so the caption has to name the App Store and no other store.
 */
const CAPTION: Record<HomeLanguage, (count: string) => string> = {
  vi: (count) => `${count} đánh giá trên App Store`,
  en: (count) => `${count} ratings on the App Store`,
  es: (count) => `${count} valoraciones en el App Store`,
  fr: (count) => `${count} notes sur l’App Store`,
  de: (count) => `${count} Bewertungen im App Store`,
  ja: (count) => `App Storeの評価${count}件`,
  zh: (count) => `App Store 上的 ${count} 条评分`,
  'zh-tw': (count) => `App Store 上的 ${count} 則評分`,
  ko: (count) => `App Store 평점 ${count}개`,
  th: (count) => `${count} คะแนนบน App Store`,
  id: (count) => `${count} penilaian di App Store`,
  ms: (count) => `${count} penilaian di App Store`,
  ru: (count) => `${count} оценок в App Store`,
  km: (count) => `ការវាយតម្លៃ ${count} នៅលើ App Store`,
  my: (count) => `App Store မှ အဆင့်သတ်မှတ်ချက် ${count}`,
  ar: (count) => `${count} تقييمًا على App Store`,
};

export function appStoreRatingCaption(language: HomeLanguage): string {
  const count = new Intl.NumberFormat(numberLocale(language)).format(STORE_RATING.appStoreRatingCount);
  return CAPTION[language](count);
}
