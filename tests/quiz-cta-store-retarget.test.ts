import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { AppCta } from '../src/components/blog/AppCta';
import { BlogCta } from '../src/components/blog/BlogCta';
import { RelatedToolBlock } from '../src/components/blog/RelatedToolBlock';
import { HomePage } from '../src/components/home/HomePage';
import { CalorieScannerPage } from '../src/components/scanner/CalorieScannerPage';
import { getPostBySlug } from '../src/lib/blog';
import type { BlogLocale } from '../src/lib/blog-locales';
import { hrefsFromHtml } from './quiz-link';

const base = process.env.BASE_URL?.replace(/\/$/, '');
const http = { skip: base ? false : 'set BASE_URL to check rendered HTML' } as const;

const SCANNER_PAGES = [
  { path: '/app-scan-calo', locale: 'vi' as const },
  { path: '/en/ai-calorie-scanner', locale: 'en' as const },
  { path: '/es/ai-calorie-scanner', locale: 'es' as const },
];

const BLOG_PAGES = [
  { path: '/blog/meal-prep-la-gi', locale: 'vi' as const, slug: 'meal-prep-la-gi' },
  { path: '/blog/nen-nghi-bao-lau-giua-cac-set', locale: 'vi' as const, slug: 'nen-nghi-bao-lau-giua-cac-set' },
  { path: '/blog/buoi-toi-doi-an-gi-khong-map', locale: 'vi' as const, slug: 'buoi-toi-doi-an-gi-khong-map' },
  {
    path: '/ja/blog/hitorigurashi-kondate-mendokusai',
    locale: 'ja' as const,
    slug: 'hitorigurashi-kondate-mendokusai',
  },
  { path: '/ja/blog/suimin-jikan-6jikan-tarinai', locale: 'ja' as const, slug: 'suimin-jikan-6jikan-tarinai' },
  { path: '/fr/blog/cafe-apres-quelle-heure', locale: 'fr' as const, slug: 'cafe-apres-quelle-heure' },
];

function quizHrefs(hrefs: string[]): string[] {
  return hrefs.filter((href) => {
    try {
      return new URL(href, 'https://nutreeai.com').hostname === 'quiz.nutreeai.com';
    } catch {
      return false;
    }
  });
}

/** Markdown destinations `](href)`, including image sources. */
function markdownHrefs(source: string): string[] {
  const found: string[] = [];
  const marker = '](';
  let cursor = 0;
  while (cursor < source.length) {
    const start = source.indexOf(marker, cursor);
    if (start === -1) break;
    const valueStart = start + marker.length;
    const valueEnd = source.indexOf(')', valueStart);
    if (valueEnd === -1) break;
    const raw = source.slice(valueStart, valueEnd).trim();
    const href = raw.split(/\s+/)[0] ?? '';
    if (href) found.push(href);
    cursor = valueEnd + 1;
  }
  return found;
}

function renderedBlogHtml(locale: BlogLocale, slug: string): string {
  return [
    renderToStaticMarkup(createElement(AppCta, { locale })),
    renderToStaticMarkup(createElement(BlogCta, { locale, placement: 'blog_end' })),
    renderToStaticMarkup(createElement(RelatedToolBlock, { locale, slug })),
  ].join('\n');
}

test('scanner landings and the listed blog posts render no quiz.nutreeai.com links', () => {
  for (const page of SCANNER_PAGES) {
    const html = renderToStaticMarkup(createElement(CalorieScannerPage, { locale: page.locale }));
    assert.deepEqual(quizHrefs(hrefsFromHtml(html)), [], `${page.path} still links to the quiz`);
  }

  for (const page of BLOG_PAGES) {
    const post = getPostBySlug(page.locale, page.slug);
    assert.ok(post, `${page.path} is missing`);
    const hrefs = [...markdownHrefs(post.body), ...hrefsFromHtml(renderedBlogHtml(page.locale, page.slug))];
    assert.deepEqual(quizHrefs(hrefs), [], `${page.path} still links to the quiz`);
  }
});

test('the Vietnamese homepage still has its quiz CTAs', () => {
  const html = renderToStaticMarkup(createElement(HomePage, { language: 'vi' }));
  assert.ok(quizHrefs(hrefsFromHtml(html)).length > 0, 'VI homepage / still has quiz CTAs');
});

test('rendered scanner and blog pages have no quiz.nutreeai.com links, and / still does', http, async () => {
  const paths = [...SCANNER_PAGES.map((page) => page.path), ...BLOG_PAGES.map((page) => page.path)];
  for (const path of paths) {
    const response = await fetch(`${base}${path}`, { redirect: 'manual' });
    assert.equal(response.status, 200, path);
    const html = await response.text();
    assert.deepEqual(quizHrefs(hrefsFromHtml(html)), [], `${path} still links to the quiz`);
  }

  const home = await fetch(`${base}/`, { redirect: 'manual' });
  assert.equal(home.status, 200, '/');
  const homeHtml = await home.text();
  assert.ok(quizHrefs(hrefsFromHtml(homeHtml)).length > 0, 'VI homepage / still has quiz CTAs');
});
