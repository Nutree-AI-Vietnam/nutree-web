import type { Metadata } from 'next';
import type { ReactElement } from 'react';
import { notFound } from 'next/navigation';
import {
  blogIndexRoute,
  blogNumberedRoute,
  categoryNumberedRoute,
  categoryRoute,
  postRoute,
} from '@/components/blog/blog-routes';
import { INTL_BLOG_LANGUAGES, isIntlBlogLanguage, type IntlBlogLanguage } from '@/lib/intl-languages';

/*
 * The blog routes of the languages that sit under /<lang>/ (/es, /fr, /de, /ja, /zh). The page files
 * in src/app/(intl)/[lang]/blog only re-export these. The layout accepts every intl language, so a
 * language without a blog must answer 404 here and is left out of the static params;
 * dynamicParams = false on each page makes that final. A blog with no posts still has its index
 * (noindex, see blogIndexRoute) but no post, topic or numbered page.
 */

type LangParams<P> = Promise<{ lang: string } & P>;

interface InnerRoute<P> {
  generateStaticParams: () => P[];
  generateMetadata: (props: { params: Promise<P> }) => Promise<Metadata>;
  Page: (props: { params: Promise<P> }) => Promise<ReactElement>;
}

/** The inner route of the language in the URL; 404 when that language has no blog. */
async function resolve<P, R>(
  table: Record<IntlBlogLanguage, R>,
  params: LangParams<P>
): Promise<{ route: R; rest: P } | undefined> {
  const { lang, ...rest } = await params;
  return isIntlBlogLanguage(lang) ? { route: table[lang], rest: rest as unknown as P } : undefined;
}

function perLanguage<R>(build: (language: IntlBlogLanguage) => R): Record<IntlBlogLanguage, R> {
  return Object.fromEntries(INTL_BLOG_LANGUAGES.map((language) => [language, build(language)])) as Record<
    IntlBlogLanguage,
    R
  >;
}

function nested<P extends object>(build: (language: IntlBlogLanguage) => InnerRoute<P>) {
  const table = perLanguage(build);
  return {
    generateStaticParams: () =>
      INTL_BLOG_LANGUAGES.flatMap((lang) => table[lang].generateStaticParams().map((params) => ({ lang, ...params }))),
    generateMetadata: async ({ params }: { params: LangParams<P> }): Promise<Metadata> => {
      const found = await resolve(table, params);
      return found ? found.route.generateMetadata({ params: Promise.resolve(found.rest) }) : {};
    },
    Page: async function IntlBlogPage({ params }: { params: LangParams<P> }) {
      const found = await resolve(table, params);
      if (!found) notFound();
      return found.route.Page({ params: Promise.resolve(found.rest) });
    },
  };
}

/** /<lang>/blog */
export function intlBlogIndexRoute() {
  const table = perLanguage(blogIndexRoute);
  return {
    generateStaticParams: () => INTL_BLOG_LANGUAGES.map((lang) => ({ lang })),
    generateMetadata: async ({ params }: { params: LangParams<object> }): Promise<Metadata> => {
      const found = await resolve(table, params);
      return found ? found.route.metadata : {};
    },
    Page: async function IntlBlogIndexPage({ params }: { params: LangParams<object> }) {
      const found = await resolve(table, params);
      if (!found) notFound();
      return found.route.Page();
    },
  };
}

/** /<lang>/blog/<slug> */
export const intlPostRoute = () => nested(postRoute);

/** /<lang>/blog/page/<n> */
export const intlBlogNumberedRoute = () => nested(blogNumberedRoute);

/** /<lang>/blog/topic/<category> */
export const intlCategoryRoute = () => nested(categoryRoute);

/** /<lang>/blog/topic/<category>/page/<n> */
export const intlCategoryNumberedRoute = () => nested(categoryNumberedRoute);
