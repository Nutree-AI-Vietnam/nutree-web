import type { ResearchContent } from '../../app/(vi)/research/research-content';
import type { DeleteAccountCopy } from '../delete-account-content';
import type { LegalPageContent } from '../legal-content';
import type { TranslationStrings } from '../translations';

/** The seven policy pages, by the URL segment they are served under (`/es/privacy`, …). */
export const INTL_LEGAL_SLUGS = ['privacy', 'terms', 'usage', 'pricing', 'payment', 'cancellation', 'complaints'] as const;
export type IntlLegalSlug = (typeof INTL_LEGAL_SLUGS)[number];

/**
 * Every page published in all seven languages besides the home page and the TDEE calculator: the
 * seven policies, the FAQ, the account-deletion page, and Why Nutree, Science & Sources and Contact.
 */
export const INTL_SUBPAGE_SLUGS = [...INTL_LEGAL_SLUGS, 'faq', 'delete-account', 'why', 'research', 'contact'] as const;

/** Labels the shared page chrome needs, which the Vietnamese and English pages keep inline. */
export interface IntlPagesUi {
  effectiveDate: string;
  lastUpdated: string;
  version: string;
  /** Heading and accessible name of the list of policies at the foot of each policy page. */
  legalPolicies: string;
  /** Link text for each policy, in the order of INTL_LEGAL_SLUGS. */
  legalLinks: Record<IntlLegalSlug, string>;
  /**
   * One sentence shown at the top of every translated policy: the page is a translation of the
   * English version, provided for convenience. It makes no statement about which version governs.
   */
  translationNotice: string;
  /** Link text that follows the notice and leads to the English page, e.g. "Read the English version". */
  englishVersion: string;
}

/**
 * Everything one of the five languages needs for the pages beyond its home page. Each language
 * exports one of these as `pages` from `src/lib/intl-pages/<lang>/index.ts`. Every value is a
 * translation of the English source; nothing is added or left out.
 */
export interface IntlPagesContent {
  legal: Record<IntlLegalSlug, LegalPageContent>;
  deleteAccount: DeleteAccountCopy;
  faq: TranslationStrings['faq'];
  why: IntlPage<TranslationStrings['whyNutree']>;
  research: IntlPage<ResearchContent>;
  contact: IntlPage<TranslationStrings['contact']>;
  ui: IntlPagesUi;
}

/** A page's search-result text, and the text shown on the page itself. */
export interface IntlPage<Copy> {
  /** The whole `<title>`, brand suffix included where the page has one. */
  title: string;
  description: string;
  copy: Copy;
}
