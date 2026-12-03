import { SITE_CONFIG } from '../constants';
import { htmlLang } from '../intl-languages';
import { ORGANIZATION_ID } from '../structured-data';
import { compareIndexPath, comparePath, type CompareLanguage, type CompetitorId } from './registry';
import type { CompareSource, FaqItem } from './types';

function homeUrl(language: CompareLanguage): string {
  return `${SITE_CONFIG.url}${language === 'vi' ? '/' : `/${language}`}`;
}

/** Newest `checked` date among the sources: the page's `dateModified`. */
export function newestChecked(sources: readonly CompareSource[]): string {
  return sources.reduce((newest, source) => (source.checked > newest ? source.checked : newest), '0000-00-00');
}

/**
 * JSON-LD for one comparison page: the WebPage (with `dateModified` from the newest source check),
 * its breadcrumb and the FAQPage. The FAQ markup must match the text on the page word for word, so
 * both are rendered from the same `faq` list.
 */
export function compareStructuredData({
  id,
  language,
  name,
  description,
  breadcrumb,
  faq,
  sources,
}: {
  id: CompetitorId;
  language: CompareLanguage;
  name: string;
  description: string;
  breadcrumb: string;
  faq: FaqItem[];
  sources: readonly CompareSource[];
}) {
  const url = `${SITE_CONFIG.url}${comparePath(id, language)}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        name,
        url,
        description,
        inLanguage: htmlLang(language),
        dateModified: newestChecked(sources),
        publisher: { '@id': ORGANIZATION_ID },
        breadcrumb: { '@id': `${url}#breadcrumb` },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Nutree', item: homeUrl(language) },
          { '@type': 'ListItem', position: 2, name: breadcrumb, item: `${SITE_CONFIG.url}${compareIndexPath(language)}` },
          { '@type': 'ListItem', position: 3, name, item: url },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        url,
        inLanguage: htmlLang(language),
        mainEntity: faq.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: { '@type': 'Answer', text: item.answer },
        })),
      },
    ],
  };
}

/** JSON-LD for the index: its breadcrumb and a CollectionPage whose ItemList is the comparisons. */
export function compareIndexStructuredData({
  language,
  name,
  description,
  items,
}: {
  language: CompareLanguage;
  name: string;
  description: string;
  items: Array<{ name: string; path: string }>;
}) {
  const url = `${SITE_CONFIG.url}${compareIndexPath(language)}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${url}#collection`,
        name,
        url,
        description,
        inLanguage: htmlLang(language),
        publisher: { '@id': ORGANIZATION_ID },
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: items.length,
          itemListElement: items.map((item, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: item.name,
            url: `${SITE_CONFIG.url}${item.path}`,
          })),
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Nutree', item: homeUrl(language) },
          { '@type': 'ListItem', position: 2, name, item: url },
        ],
      },
    ],
  };
}
