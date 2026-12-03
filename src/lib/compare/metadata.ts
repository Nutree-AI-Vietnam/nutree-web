import type { Metadata } from 'next';
import { INTL_OG_LOCALE, isIntlLanguage } from '../intl-languages';
import { createPageMetadata } from '../seo';
import { COMPARE_CONTENT } from './content';
import { COMPARE_LABELS } from './labels';
import {
  compareAlternates,
  compareIndexAlternates,
  compareIndexPath,
  comparePath,
  type CompareLanguage,
  type CompetitorId,
} from './registry';

function ogLocale(language: CompareLanguage): string {
  if (language === 'vi') return 'vi_VN';
  if (language === 'en') return 'en_US';
  return isIntlLanguage(language) ? INTL_OG_LOCALE[language] : 'en_US';
}

/** Metadata of one comparison page: title, description, canonical, and hreflang for its languages only. */
export async function compareMetadata(id: CompetitorId, language: CompareLanguage): Promise<Metadata> {
  const { copy } = await COMPARE_CONTENT[id].content();
  const page = copy[language];
  if (!page) return {};
  return createPageMetadata({
    title: page.metaTitle,
    description: page.metaDescription,
    path: comparePath(id, language),
    ogLocale: ogLocale(language),
    languages: compareAlternates(id),
  });
}

/** Metadata of the comparison index in one language. */
export function compareIndexMetadata(language: CompareLanguage): Metadata {
  const copy = COMPARE_LABELS[language].index;
  return createPageMetadata({
    title: copy.metaTitle,
    description: copy.metaDescription,
    path: compareIndexPath(language),
    ogLocale: ogLocale(language),
    languages: compareIndexAlternates(),
  });
}
