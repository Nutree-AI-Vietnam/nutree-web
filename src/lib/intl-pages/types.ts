import type { DeleteAccountCopy } from '../delete-account-content';
import type { LegalPageContent } from '../legal-content';
import type { TranslationStrings } from '../translations';

/** The seven policy pages, by the URL segment they are served under (`/es/privacy`, …). */
export const INTL_LEGAL_SLUGS = ['privacy', 'terms', 'usage', 'pricing', 'payment', 'cancellation', 'complaints'] as const;
export type IntlLegalSlug = (typeof INTL_LEGAL_SLUGS)[number];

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
  ui: IntlPagesUi;
}
