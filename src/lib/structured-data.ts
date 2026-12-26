import { SITE_CONFIG, STORE_RATING } from './constants';
import { editorialPath } from './editorial-paths';
import { HOME_APP_FEATURE_LIST, HOME_FAQ_CONTENT } from './home-faq-content';
import { htmlLang, INTL_HOME_METADATA, isIntlLanguage, type HomeLanguage, type IntlLanguage } from './intl-languages';
import { pageFamilyPath } from './intl-page-paths';
import { LEGAL_COMPANY } from './legal-company';
import { SITE_DESCRIPTION, SITE_DESCRIPTION_EN } from './seo';
import { translations, type Locale, type TranslationStrings } from './translations';

export const ORGANIZATION_ID = `${SITE_CONFIG.url}/#organization`;
export const WEBSITE_ID = `${SITE_CONFIG.url}/#website`;
const LOGO_URL = `${SITE_CONFIG.url}/logo-512.png`;

/** Logo file is 512×512. ImageObject so Article publisher logo has a size. */
export const ORGANIZATION_LOGO = {
  '@type': 'ImageObject',
  url: LOGO_URL,
  width: 512,
  height: 512,
} as const;
const ALL_APP_LANGUAGES = [
  'vi',
  'en',
  'es',
  'fr',
  'de',
  'ja',
  'zh-Hans',
  'zh-Hant',
  'ko',
  'th',
  'id',
  'ms',
  'ru',
  'km',
  'my',
  'ar',
] as const;

export function organizationFor(language: HomeLanguage = 'vi') {
  return {
    '@type': 'Organization',
    '@id': ORGANIZATION_ID,
    name: SITE_CONFIG.name,
    legalName: LEGAL_COMPANY.legalName,
    alternateName: LEGAL_COMPANY.legalNameEn,
    url: SITE_CONFIG.url,
    logo: ORGANIZATION_LOGO,
    email: LEGAL_COMPANY.email,
    taxID: LEGAL_COMPANY.taxId,
    address: {
      '@type': 'PostalAddress',
      streetAddress: LEGAL_COMPANY.addressStreet,
      addressLocality: 'Cần Thơ',
      addressCountry: 'VN',
    },
    publishingPrinciples: `${SITE_CONFIG.url}${editorialPath(language)}`,
    knowsAbout: [
      'Nutrition',
      'Calorie counting',
      'Total Daily Energy Expenditure (TDEE)',
      'Macronutrients',
      'Vietnamese food nutrition',
      'Sleep cycles',
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      email: LEGAL_COMPANY.email,
      url: language === 'vi' ? `${SITE_CONFIG.url}/contact` : `${SITE_CONFIG.url}/en/contact`,
      availableLanguage: ['Vietnamese', 'English'],
    },
    sameAs: [
      SITE_CONFIG.social.tiktok,
      SITE_CONFIG.stores.appStore,
      SITE_CONFIG.stores.googlePlay,
      'https://www.producthunt.com/products/nutree',
    ],
  };
}

export const organization = organizationFor('vi');

export const website = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: SITE_CONFIG.url,
  name: SITE_CONFIG.name,
  inLanguage: 'vi',
  publisher: { '@id': ORGANIZATION_ID },
};

function faqUrlFor(language: HomeLanguage): string {
  if (language === 'vi') return `${SITE_CONFIG.url}/faq`;
  if (language === 'en') return `${SITE_CONFIG.url}/en/faq`;
  return `${SITE_CONFIG.url}${isIntlLanguage(language) ? pageFamilyPath('faq', language) : '/en/faq'}`;
}

function buildMobileApplication(language: HomeLanguage) {
  const url = language === 'vi' ? SITE_CONFIG.url : `${SITE_CONFIG.url}/${language}`;
  const description =
    language === 'vi'
      ? SITE_DESCRIPTION
      : language === 'en'
        ? SITE_DESCRIPTION_EN
        : INTL_HOME_METADATA[language].description;
  const dashboardShot =
    language === 'vi'
      ? `${SITE_CONFIG.url}/images/vi/dashboard.webp`
      : `${SITE_CONFIG.url}/images/dashboard.webp`;

  // The rating is the App Store figure the home page shows next to the Vietnam storefront and an
  // App Store link (STORE_RATING). It sits on MobileApplication, not on Organization. The offer is
  // the store price of the download: the listing is free to install and sells plans inside the app.
  // ratingCount is omitted so a stale hard-coded count is not published.
  return {
    '@type': 'MobileApplication',
    name: SITE_CONFIG.name,
    alternateName: 'Nutree: Eat With Science',
    description,
    url,
    image: LOGO_URL,
    screenshot: [
      `${SITE_CONFIG.url}/images/dart/scan-grilled-chicken-bowl.webp`,
      `${SITE_CONFIG.url}/images/dart/suggest-salmon-avocado.webp`,
      dashboardShot,
    ],
    operatingSystem: 'iOS, Android',
    applicationCategory: 'HealthApplication',
    applicationSubCategory: 'AI Calorie Scanner & Nutrition Assistant',
    inLanguage: [...ALL_APP_LANGUAGES],
    featureList: [...HOME_APP_FEATURE_LIST[language]],
    softwareHelp: {
      '@type': 'CreativeWork',
      url: faqUrlFor(language),
    },
    downloadUrl: [SITE_CONFIG.stores.appStore, SITE_CONFIG.stores.googlePlay],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: STORE_RATING.value,
      bestRating: '5',
    },
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: language === 'vi' ? 'VND' : 'USD',
    },
    publisher: { '@id': ORGANIZATION_ID },
  };
}

function buildHomeFaqNode(language: HomeLanguage) {
  const faq = HOME_FAQ_CONTENT[language];
  return {
    '@type': 'FAQPage',
    inLanguage: htmlLang(language),
    mainEntity: faq.items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

/** Home page graph: publisher, website, rich MobileApplication, and homepage FAQPage. */
export const HOME_STRUCTURED_DATA = homeStructuredData('vi');

export function homeStructuredData(language: HomeLanguage) {
  const url = language === 'vi' ? SITE_CONFIG.url : `${SITE_CONFIG.url}/${language}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      organizationFor(language),
      { ...website, inLanguage: htmlLang(language), url },
      buildMobileApplication(language),
      buildHomeFaqNode(language),
    ],
  };
}

/** FAQPage JSON-LD. The five other languages pass their own FAQ text, since it is not in `translations`. */
export function faqStructuredData(language: Locale): ReturnType<typeof buildFaqStructuredData>;
export function faqStructuredData(language: IntlLanguage, faq: TranslationStrings['faq']): ReturnType<typeof buildFaqStructuredData>;
export function faqStructuredData(language: HomeLanguage, faq?: TranslationStrings['faq']) {
  return buildFaqStructuredData(language, faq ?? translations[language === 'vi' ? 'vi' : 'en'].faq);
}

function buildFaqStructuredData(language: HomeLanguage, faq: TranslationStrings['faq']) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: htmlLang(language),
    mainEntity: faq.sections.flatMap((section) =>
      section.items.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer },
      }))
    ),
  };
}
