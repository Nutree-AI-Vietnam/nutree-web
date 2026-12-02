import type { IntlLanguage } from './intl-languages';
import type { IntlPagesUi } from './intl-pages/types';
import { ui as de } from './intl-pages/de/ui';
import { ui as es } from './intl-pages/es/ui';
import { ui as fr } from './intl-pages/fr/ui';
import { ui as ja } from './intl-pages/ja/ui';
import { ui as zh } from './intl-pages/zh/ui';

/**
 * The page-chrome labels alone, for client components such as the footer. `INTL_PAGES` also holds
 * every policy's full text, which would end up in the browser bundle of every page.
 */
export const INTL_PAGES_UI: Record<IntlLanguage, IntlPagesUi> = { es, fr, de, ja, zh };
