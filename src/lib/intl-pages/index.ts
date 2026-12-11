import type { IntlLanguage } from '../intl-languages';
import { pages as de } from './de';
import { pages as es } from './es';
import { pages as fr } from './fr';
import { pages as ja } from './ja';
import { pages as zh } from './zh';
import type { IntlPagesContent } from './types';
import { pages as zhTw } from './zh-tw';
import { pages as ko } from './ko';
import { pages as th } from './th';
import { pages as id } from './id';
import { pages as ms } from './ms';
import { pages as ru } from './ru';
import { pages as km } from './km';
import { pages as my } from './my';
import { pages as ar } from './ar';

export {
  INTL_LEGAL_SLUGS,
  INTL_SUBPAGE_SLUGS,
  type IntlLegalSlug,
  type IntlPage,
  type IntlPagesContent,
  type IntlPagesUi,
} from './types';

/** Policy, FAQ and delete-account text for the five languages beyond Vietnamese and English. */
export const INTL_PAGES: Record<IntlLanguage, IntlPagesContent> = { es, fr, de, ja, zh, 'zh-tw': zhTw, ko, th, id, ms, ru, km, my, ar };
