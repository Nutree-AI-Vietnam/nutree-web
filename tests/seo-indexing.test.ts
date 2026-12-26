import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import sitemap from '../src/app/sitemap';
import { GET as robotsTxt } from '../src/app/robots.txt/route';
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
import { NOINDEX_LOCALES } from '../src/lib/noindex-locales';
import { englishRootMetadata, vietnameseRootMetadata } from '../src/lib/root-metadata';
import { newestContentDate, sourceFilesForSitemapPath } from '../src/lib/sitemap-lastmod';
import { SITEMAP_FILE_DATES } from '../src/lib/sitemap-lastmod-map';
import { homeStructuredData } from '../src/lib/structured-data';

test('every sitemap URL has a lastmod, and /about is a Vietnamese/English/Spanish set', () => {
  const entries = sitemap();
  assert.ok(entries.length > 100);
  const days = entries.map((entry) => {
    assert.ok(entry.lastModified, `missing lastmod ${entry.url}`);
    const day = String(entry.lastModified).slice(0, 10);
    assert.match(day, /^\d{4}-\d{2}-\d{2}$/, entry.url);
    return day;
  });
  assert.ok(new Set(days).size >= 8, `lastmod collapsed to ${new Set(days).size} day(s)`);
  const post = getPostBySlug('vi', 'bun-cha-bao-nhieu-calo');
  if (!post) throw new Error('missing post');
  const postEntry = entries.find((entry) => entry.url.endsWith(post.url));
  assert.equal(String(postEntry?.lastModified).slice(0, 10), post.updated);
  for (const entry of entries) {
    const pathname = new URL(entry.url).pathname;
    assert.equal(pathname === '/embed/tdee' || pathname === '/embed/bmi' || pathname === '/embed/macro', false, entry.url);
    assert.equal(pathname.startsWith('/api'), false, entry.url);
    assert.equal(pathname.includes('opengraph-image') || pathname.includes('twitter-image'), false, entry.url);
    const locale = pathname.split('/')[1];
    assert.equal(NOINDEX_LOCALES.includes(locale as (typeof NOINDEX_LOCALES)[number]), false, entry.url);
  }
  const logged = entries.find((entry) => entry.url.endsWith('/blog/mon-viet-duoc-log-nhieu-nhat'));
  const loggedPost = getPostBySlug('vi', 'mon-viet-duoc-log-nhieu-nhat');
  assert.ok(logged && loggedPost);
  assert.equal(String(logged.lastModified).slice(0, 10), loggedPost.updated);
  assert.equal(loggedPost.updated, '2026-12-14');
  const vi = entries.find((entry) => entry.url === `https://nutreeai.com${ABOUT_PATH.vi}`);
  const en = entries.find((entry) => entry.url === `https://nutreeai.com${ABOUT_PATH.en}`);
  const es = entries.find((entry) => entry.url === `https://nutreeai.com${ABOUT_PATH.es}`);
  assert.ok(vi && en && es);
  assert.equal(vi.alternates?.languages?.en, `https://nutreeai.com${ABOUT_PATH.en}`);
  assert.equal(vi.alternates?.languages?.es, `https://nutreeai.com${ABOUT_PATH.es}`);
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

test('route lastmod comes from git or the static map, never a file mtime or the build clock', () => {
  const source = readFileSync(new URL('../src/lib/sitemap-lastmod.ts', import.meta.url), 'utf8');
  assert.equal(source.includes('mtime'), false);
  assert.equal(source.includes('statSync'), false);
  assert.equal(source.includes('new Date'), false);
  assert.equal(newestContentDate(['missing'], () => undefined), undefined);
  assert.equal(
    newestContentDate(['older', 'newer'], (file) => (file === 'newer' ? '2024-03-01T12:00:00Z' : '2020-01-02')),
    '2024-03-01'
  );

  const entries = sitemap();
  for (const entry of entries) {
    const pathname = new URL(entry.url).pathname;
    if (pathname.includes('/blog')) continue;
    const files = sourceFilesForSitemapPath(pathname);
    assert.ok(files.length > 0, pathname);
    assert.ok(
      files.some((file) => SITEMAP_FILE_DATES[file]),
      `shallow build would have no honest lastmod for ${pathname}`
    );
  }
  const mapped = Object.values(SITEMAP_FILE_DATES);
  assert.ok(new Set(mapped).size >= 5, `map has ${new Set(mapped).size} distinct days`);
  const recent = mapped.filter((day) => day === '2026-12-13' || day === '2026-12-14').length;
  assert.ok(recent < mapped.length / 2, `${recent} of ${mapped.length} mapped dates are the deploy days`);
});

test('root layouts do not publish a canonical for child routes to inherit', () => {
  assert.equal(vietnameseRootMetadata.alternates?.canonical, undefined);
  assert.equal(englishRootMetadata.alternates?.canonical, undefined);
  const canonicals = JSON.stringify({
    vi: vietnameseRootMetadata.alternates,
    en: englishRootMetadata.alternates,
  });
  assert.equal(canonicals.includes('localhost'), false);
  assert.equal(canonicals.includes('vercel.app'), false);
});

test('robots.txt leaves CSS, JavaScript and Next static files crawlable and does not block _rsc', async () => {
  const text = await robotsTxt().text();
  assert.match(text, /Allow: \//);
  assert.match(text, /Disallow: \/api\//);
  assert.equal(/Disallow:[^\n]*(_next|\.css|\.js|_rsc)/.test(text), false);
  assert.equal(text.includes('_rsc'), false);
});

test('the TDEE page keeps one disclaimer: the tool limits, not a second medical note', () => {
  const page = readFileSync(new URL('../src/components/tools/TdeeCalculatorPage.tsx', import.meta.url), 'utf8');
  assert.equal(page.includes('showDisclaimer={false}'), true);
  assert.equal(page.includes('copy.limits'), true);
  assert.equal(page.includes('showDisclaimer={true}'), false);
  assert.equal((page.match(/<CalculatorTrust/g) ?? []).length, 1);
});
