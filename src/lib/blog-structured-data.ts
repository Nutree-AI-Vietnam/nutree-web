import { getCategoryPath, getTranslations, toIsoDateTime, type BlogPost } from './blog';
import type { BlogCategory } from './blog-categories';
import { BLOG_LOCALES, BLOG_LOCALE_LIST, type BlogLocale } from './blog-locales';
import { SITE_CONFIG } from './constants';
import { editorialPath } from './editorial-paths';
import { DEFAULT_OG_IMAGE } from './seo';
import { ORGANIZATION_ID, ORGANIZATION_LOGO, WEBSITE_ID, organization, website } from './structured-data';

export interface Breadcrumb {
  name: string;
  path: string;
}

const absoluteUrl = (path: string) => `${SITE_CONFIG.url}${path}`;

const articleId = (post: BlogPost) => `${absoluteUrl(post.url)}#article`;

/** The blog of one language: /blog and /en/blog are separate Blog entities. */
function blog(locale: BlogLocale) {
  const config = BLOG_LOCALES[locale];
  return {
    '@type': 'Blog',
    '@id': `${absoluteUrl(config.path)}#blog`,
    url: absoluteUrl(config.path),
    name: config.name,
    inLanguage: config.htmlLang,
    publisher: { '@id': ORGANIZATION_ID },
    isPartOf: { '@id': WEBSITE_ID },
  };
}

/** Home › Blog, then an optional category and page, shared by every blog page. */
export function getBlogBreadcrumbs(locale: BlogLocale, category?: BlogCategory, last?: Breadcrumb): Breadcrumb[] {
  const { path, text } = BLOG_LOCALES[locale];
  const homePath = locale === 'vi' ? '/' : `/${locale}`;
  return [
    { name: text.home, path: homePath },
    { name: text.blog, path },
    ...(category ? [{ name: category.label, path: getCategoryPath(locale, category.slug) }] : []),
    ...(last ? [last] : []),
  ];
}

function breadcrumbList(breadcrumbs: Breadcrumb[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.path),
    })),
  };
}

const FAQ_HEADING_PATTERN =
  /^##\s+(?:Câu hỏi thường gặp|Frequently asked questions|よくある質問|Preguntas frecuentes|Questions fréquentes|Häufige Fragen|常见问题|الأسئلة الشائعة)\s*$/im;

function stripMarkdownToPlainText(markdown: string): string {
  return markdown
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/!\[([^\]]*)\]\([^)]+\)/g, '')
    .replace(/[*_`~]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Extracts visible Q&A pairs from a blog post's FAQ section (`## <FAQ heading>` followed by `###`
 * questions) so the FAQPage JSON-LD matches the rendered text word for word.
 */
export function extractPostFaqItems(body: string): Array<{ question: string; answer: string }> {
  const match = FAQ_HEADING_PATTERN.exec(body);
  if (!match) return [];
  const afterHeading = body.slice(match.index + match[0].length);
  const nextSectionIndex = afterHeading.search(/\n##\s+/);
  const faqBlock = nextSectionIndex === -1 ? afterHeading : afterHeading.slice(0, nextSectionIndex);

  const items: Array<{ question: string; answer: string }> = [];
  const parts = faqBlock.split(/\n###\s+/).slice(1);
  for (const part of parts) {
    const newline = part.indexOf('\n');
    if (newline === -1) continue;
    const question = stripMarkdownToPlainText(part.slice(0, newline));
    const answer = stripMarkdownToPlainText(part.slice(newline + 1));
    if (question && answer) items.push({ question, answer });
  }
  return items;
}

export function getPostStructuredData(post: BlogPost) {
  const url = absoluteUrl(post.url);
  const translations = getTranslations(post);
  // The first language of the group (Vietnamese before English before Japanese) counts as the
  // original; every other version is its translation.
  const original = [post, ...translations].sort(
    (a, b) => BLOG_LOCALE_LIST.indexOf(a.locale) - BLOG_LOCALE_LIST.indexOf(b.locale)
  )[0];
  const translationLink =
    translations.length > 0
      ? original === post
        ? { workTranslation: translations.map((translation) => ({ '@id': articleId(translation) })) }
        : { translationOfWork: { '@id': articleId(original) } }
      : undefined;

  const faqItems = extractPostFaqItems(post.body);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      organization,
      blog(post.locale),
      {
        '@type': 'BlogPosting',
        '@id': articleId(post),
        url,
        mainEntityOfPage: url,
        headline: post.title,
        description: post.description,
        // The 16:9 cover first, then the pictures in the article, so search can show any of them.
        image:
          post.images.length > 0
            ? post.images.map((image) => ({
                '@type': 'ImageObject',
                url: absoluteUrl(image.src),
                width: image.width,
                height: image.height,
                ...(image.alt && { description: image.alt }),
                ...(image.caption ? { caption: image.caption } : image.alt ? { caption: image.alt } : {}),
              }))
            : [absoluteUrl(DEFAULT_OG_IMAGE.url)],
        ...(post.image && { thumbnailUrl: absoluteUrl(post.image.src) }),
        datePublished: toIsoDateTime(post.date),
        dateModified: toIsoDateTime(post.updated),
        author: { '@type': 'Organization', '@id': ORGANIZATION_ID, name: SITE_CONFIG.name, url: SITE_CONFIG.url },
        publisher: {
          '@type': 'Organization',
          '@id': ORGANIZATION_ID,
          name: SITE_CONFIG.name,
          url: SITE_CONFIG.url,
          logo: ORGANIZATION_LOGO,
        },
        inLanguage: BLOG_LOCALES[post.locale].htmlLang,
        articleSection: post.category.label,
        publishingPrinciples: absoluteUrl(editorialPath(post.locale)),
        // A word count means words, so a language counted in characters leaves it out.
        ...(BLOG_LOCALES[post.locale].readingSpeed.unit === 'words' && { wordCount: post.wordCount }),
        ...(post.tags.length > 0 && { keywords: post.tags.join(', ') }),
        ...translationLink,
        isPartOf: { '@id': blog(post.locale)['@id'] },
      },
      breadcrumbList(getBlogBreadcrumbs(post.locale, post.category, { name: post.title, path: post.url })),
      ...(faqItems.length > 0
        ? [
            {
              '@type': 'FAQPage',
              '@id': `${url}#faq`,
              url,
              inLanguage: BLOG_LOCALES[post.locale].htmlLang,
              mainEntity: faqItems.map((item) => ({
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

interface ListingStructuredDataInput {
  locale: BlogLocale;
  name: string;
  description: string;
  path: string;
  posts: BlogPost[];
  /** Position of the first post across all pages, so page 2 continues the numbering. */
  firstPosition: number;
  breadcrumbs: Breadcrumb[];
}

export function getListingStructuredData({
  locale,
  name,
  description,
  path,
  posts,
  firstPosition,
  breadcrumbs,
}: ListingStructuredDataInput) {
  const url = absoluteUrl(path);
  const blogEntity = blog(locale);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      organization,
      website,
      blogEntity,
      {
        '@type': 'CollectionPage',
        '@id': `${url}#webpage`,
        url,
        name,
        description,
        inLanguage: BLOG_LOCALES[locale].htmlLang,
        isPartOf: { '@id': WEBSITE_ID },
        about: { '@id': blogEntity['@id'] },
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: posts.map((post, index) => ({
            '@type': 'ListItem',
            position: firstPosition + index,
            url: absoluteUrl(post.url),
            name: post.title,
          })),
        },
      },
      breadcrumbList(breadcrumbs),
    ],
  };
}
