import type { IntlLanguage } from '../intl-languages';
import { pages as de } from './de';
import { pages as es } from './es';
import { pages as fr } from './fr';
import { pages as ja } from './ja';
import { pages as zh } from './zh';
import type { IntlPagesContent } from './types';

export {
  INTL_LEGAL_SLUGS,
  INTL_SUBPAGE_SLUGS,
  type IntlLegalSlug,
  type IntlPage,
  type IntlPagesContent,
  type IntlPagesUi,
} from './types';

/** Policy, FAQ and delete-account text for the five languages beyond Vietnamese and English. */
export const INTL_PAGES: Record<IntlLanguage, IntlPagesContent> = { es, fr, de, ja, zh };
