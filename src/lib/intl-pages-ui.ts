import type { IntlLanguage } from './intl-languages';
import type { IntlPagesUi } from './intl-pages/types';
import { ui as de } from './intl-pages/de/ui';
import { ui as es } from './intl-pages/es/ui';
import { ui as fr } from './intl-pages/fr/ui';
import { ui as ja } from './intl-pages/ja/ui';
import { ui as zh } from './intl-pages/zh/ui';
import { ui as zhTw } from './intl-pages/zh-tw/ui';
import { ui as ko } from './intl-pages/ko/ui';
import { ui as th } from './intl-pages/th/ui';
import { ui as id } from './intl-pages/id/ui';
import { ui as ms } from './intl-pages/ms/ui';
import { ui as ru } from './intl-pages/ru/ui';
import { ui as km } from './intl-pages/km/ui';
import { ui as my } from './intl-pages/my/ui';
import { ui as ar } from './intl-pages/ar/ui';

/**
 * The page-chrome labels alone, for client components such as the footer. `INTL_PAGES` also holds
 * every policy's full text, which would end up in the browser bundle of every page.
 */
export const INTL_PAGES_UI: Record<IntlLanguage, IntlPagesUi> = { es, fr, de, ja, zh, 'zh-tw': zhTw, ko, th, id, ms, ru, km, my, ar };
