import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import sitemap from '../src/app/sitemap';
import { ABOUT_PATH } from '../src/lib/about-content';
import { relatedToolBlock } from '../src/lib/blog-related-tools';
import { getPostBySlug } from '../src/lib/blog';
import { listingMetadata } from '../src/lib/blog-metadata';
import { calorieScannerStructuredData } from '../src/lib/calorie-scanner-content';
import { COMPARE_LABELS } from '../src/lib/compare/labels';
import { INTL_HOME_METADATA } from '../src/lib/intl-languages';
import { getRouteLocale, languageSwitchHref } from '../src/lib/route-locale';
import { SITE_TITLE, postPageTitle } from '../src/lib/seo';
import { STORE_RATING } from '../src/lib/constants';
import { homeStructuredData } from '../src/lib/structured-data';

test('every sitemap URL has a lastmod, and /about is a Vietnamese/English pair', () => {
  const entries = sitemap();
  assert.ok(entries.length > 100);
  for (const entry of entries) {
    assert.ok(entry.lastModified, `missing lastmod ${entry.url}`);
  }
  const vi = entries.find((entry) => entry.url === `https://nutreeai.com${ABOUT_PATH.vi}`);
  const en = entries.find((entry) => entry.url === `https://nutreeai.com${ABOUT_PATH.en}`);
  assert.ok(vi && en);
  assert.equal(vi.alternates?.languages?.en, `https://nutreeai.com${ABOUT_PATH.en}`);
  assert.equal(en.alternates?.languages?.vi, `https://nutreeai.com${ABOUT_PATH.vi}`);
  assert.equal(getRouteLocale('/about'), 'vi');
  assert.equal(getRouteLocale('/en/about'), 'en');
  assert.equal(languageSwitchHref('/about', 'en'), '/en/about');
  assert.equal(languageSwitchHref('/en/about', 'vi'), '/about');
});

test('blog page 2 is noindex, follow', () => {
  const source = readFileSync(new URL('../src/components/blog/blog-routes.tsx', import.meta.url), 'utf8');
  assert.equal(source.match(/noindex: true/g)?.length, 2);
  const meta = listingMetadata('vi', {
    title: 'Blog – Trang 2',
    description: 'Older posts',
    path: '/blog/trang/2',
    noindex: true,
  });
  assert.deepEqual(meta.robots, { index: false, follow: true });
});

test('homepage rating stays on MobileApplication and matches the App Store count', () => {
  const graph = homeStructuredData('vi')['@graph'] as Array<Record<string, unknown>>;
  const organization = graph.find((node) => node['@type'] === 'Organization');
  const app = graph.find((node) => node['@type'] === 'MobileApplication');
  assert.ok(organization && app);
  assert.equal(organization.aggregateRating, undefined);
  const rating = app.aggregateRating as { ratingValue: string; ratingCount: number };
  assert.equal(rating.ratingValue, STORE_RATING.value);
  assert.equal(rating.ratingCount, STORE_RATING.appStoreRatingCount);
});

test('the calorie scanner page does not mark up a rating it does not show', () => {
  const graph = calorieScannerStructuredData('vi')['@graph'] as Array<Record<string, unknown>>;
  for (const node of graph) assert.equal(node.aggregateRating, undefined);
});

test('priority calorie titles state a number and still fit a search result', () => {
  for (const slug of ['bun-cha-bao-nhieu-calo', 'tra-sua-tran-chau-bao-nhieu-calo', 'goi-cuon-bao-nhieu-calo', 'com-ga-bao-nhieu-calo', 'com-tam-bao-nhieu-calo']) {
    const post = getPostBySlug('vi', slug);
    if (!post) throw new Error(slug);
    assert.match(post.title, /\d/);
    assert.match(post.description, /tính TDEE|công cụ/);
    assert.ok([...postPageTitle(post.title)].length <= 60, postPageTitle(post.title));
  }
  assert.ok(relatedToolBlock('vi', 'tdee-la-gi')?.links.some((link) => link.href === '/tinh-tdee'));
  assert.ok(relatedToolBlock('vi', 'bun-cha-bao-nhieu-calo')?.links.some((link) => link.href === '/app-scan-calo'));
  assert.ok(relatedToolBlock('en', 'pho-calories')?.links.some((link) => link.href === '/en/tdee-calculator'));
});

test('document titles called out in the crawl are at most 65 characters, and /so-sanh carries the brand', () => {
  assert.ok([...SITE_TITLE].length <= 65, SITE_TITLE);
  assert.ok([...INTL_HOME_METADATA.de.title].length <= 65, INTL_HOME_METADATA.de.title);
  const compare = COMPARE_LABELS.vi.index.metaTitle;
  assert.ok(compare.endsWith('| Nutree'), compare);
  assert.ok([...compare].length <= 60, compare);
});
