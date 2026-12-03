import { calculatorPath, toolsIndexPath, type CalculatorTool } from './calculator-tools';
import { SITE_CONFIG } from './constants';
import { htmlLang, type HomeLanguage } from './intl-languages';
import type { FaqItem } from './calculators/types';
import { ORGANIZATION_ID } from './structured-data';

/** JSON-LD for the tools index: its breadcrumb and a CollectionPage whose ItemList is the tools, in page order. */
export function toolsIndexStructuredData({
  language,
  name,
  description,
  items,
}: {
  language: HomeLanguage;
  name: string;
  description: string;
  items: Array<{ name: string; path: string }>;
}) {
  const url = `${SITE_CONFIG.url}${toolsIndexPath(language)}`;
  const home = `${SITE_CONFIG.url}${language === 'vi' ? '/' : `/${language}`}`;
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
          { '@type': 'ListItem', position: 1, name: 'Nutree', item: home },
          { '@type': 'ListItem', position: 2, name, item: url },
        ],
      },
    ],
  };
}

/**
 * JSON-LD for one calculator page: the tool as a WebApplication, its breadcrumb and, when the
 * page has an FAQ section, the same questions and answers as FAQPage. The FAQ markup must match
 * the text on the page word for word, so both are rendered from the same `faq` list.
 */
export function calculatorStructuredData({
  tool,
  language,
  name,
  description,
  faq,
}: {
  tool: CalculatorTool;
  language: HomeLanguage;
  name: string;
  description: string;
  faq: FaqItem[];
}) {
  const url = `${SITE_CONFIG.url}${calculatorPath(tool, language)}`;
  const home = `${SITE_CONFIG.url}${language === 'vi' ? '/' : `/${language}`}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        '@id': `${url}#calculator`,
        name,
        url,
        description,
        inLanguage: htmlLang(language),
        applicationCategory: 'HealthApplication',
        operatingSystem: 'Any',
        browserRequirements: 'Requires JavaScript',
        publisher: { '@id': ORGANIZATION_ID },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Nutree', item: home },
          { '@type': 'ListItem', position: 2, name, item: url },
        ],
      },
      ...(faq.length > 0
        ? [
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
          ]
        : []),
    ],
  };
}
