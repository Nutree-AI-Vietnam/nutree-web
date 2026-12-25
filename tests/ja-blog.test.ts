import assert from 'node:assert/strict';
import { test } from 'node:test';
import sitemap from '../src/app/sitemap';
import {
  blogHasPosts,
  formatPostDate,
  getActiveCategories,
  getAllPosts,
  getCategoryPath,
  getLanguageAlternates,
  getPostPaths,
  pairTranslations,
  parseTranslationOf,
  type BlogPost,
  type ParsedFile,
} from '../src/lib/blog';
import { BLOG_CATEGORIES } from '../src/lib/blog-categories';
import { BLOG_LOCALES, BLOG_LOCALE_LIST, isBlogLocale, type BlogLocale } from '../src/lib/blog-locales';
import { getBlogBreadcrumbs, getPostStructuredData } from '../src/lib/blog-structured-data';
import { INTL_BLOG_LANGUAGES, intlLanguageFromPath } from '../src/lib/intl-languages';
import { isNoindexLocale } from '../src/lib/noindex-locales';
import { languageSwitchHref } from '../src/lib/route-locale';
import { getNavHref } from '../src/lib/translations';
import { liveBlogLocales } from './live-blogs';

// The browser-side list of blogs with posts is set by next.config.js; set it the same way here.
process.env.NEXT_PUBLIC_BLOG_LIVE_LOCALES = liveBlogLocales().join(',');

const base = process.env.BASE_URL?.replace(/\/$/, '');
const http = { skip: base ? false : 'set BASE_URL to check rendered HTML' } as const;

function fakePost(locale: BlogLocale, slug: string): BlogPost {
  return { locale, slug, url: `${BLOG_LOCALES[locale].path}/${slug}`, translations: {} } as BlogPost;
}

function parsed(post: BlogPost, translationOf?: ParsedFile['translationOf']): ParsedFile {
  return { post, file: `${post.locale}/${post.slug}.mdx`, translationOf };
}

const visible = (...files: ParsedFile[]) =>
  Object.fromEntries(
    BLOG_LOCALE_LIST.map((locale) => [locale, files.filter(({ post }) => post.locale === locale)])
  ) as Record<BlogLocale, ParsedFile[]>;

test('Japanese is a blog language that lives under /ja, next to the other six', () => {
  assert.deepEqual([...BLOG_LOCALE_LIST], ['vi', 'en', 'es', 'fr', 'de', 'ja', 'zh']);
  assert.deepEqual([...INTL_BLOG_LANGUAGES], ['es', 'fr', 'de', 'ja', 'zh']);
  assert.equal(isBlogLocale('ja'), true);
  assert.equal(isBlogLocale('es'), true);
  assert.equal(isBlogLocale('it'), false);
  const ja = BLOG_LOCALES.ja;
  assert.equal(ja.path, '/ja/blog');
  assert.equal(ja.htmlLang, 'ja');
  assert.equal(ja.feedPath, '/ja/blog/feed.xml');
  assert.equal(BLOG_CATEGORIES.ja, ja.categories);
});

test('Japanese blog pages belong to /ja, and look-alike paths belong to no language', () => {
  for (const path of ['/ja/blog', '/ja/blog/', '/ja/blog/onigiri-calorie', '/ja/blog/topic/food-calories/page/2']) {
    assert.equal(intlLanguageFromPath(path), 'ja', path);
  }
  for (const path of ['/it/blog', '/ja/blogger', '/ja/blog-x']) {
    assert.equal(intlLanguageFromPath(path), undefined, path);
  }
});

test('the header link and the language switch lead to the right blog', () => {
  assert.equal(getNavHref('/blog', 'en', '/ja'), '/ja/blog');
  // A blog with no post yet is not linked: its pages keep linking to the English blog until then.
  assert.equal(getNavHref('/blog', 'en', '/es'), blogHasPosts('es') ? '/es/blog' : '/en/blog');
  assert.equal(getNavHref('/#features', 'en', '/ja'), '/ja#features');
  assert.equal(languageSwitchHref('/ja/blog', 'vi'), '/blog');
  assert.equal(languageSwitchHref('/ja/blog/onigiri-calorie', 'en'), '/en/blog');
  assert.equal(languageSwitchHref('/ja', 'en'), '/en');
});

test('the three Japanese posts load with Japanese dates, reading time and an own-language canonical path', () => {
  const posts = getAllPosts('ja');
  // The daily job adds posts; the first three must stay.
  const slugs = posts.map((post) => post.slug);
  for (const slug of ['onigiri-calorie', 'pfc-balance-1shoku', 'photo-calorie-keisan']) assert.ok(slugs.includes(slug), slug);
  for (const post of posts) {
    assert.equal(post.locale, 'ja');
    assert.equal(post.url, `/ja/blog/${post.slug}`);
    assert.ok(post.readingMinutes >= 1);
    assert.ok(post.image?.src.startsWith(`/ja/blog/${post.slug}/`));
    // The Japanese posts are written natively, so none claims a translation.
    assert.deepEqual(post.translations, {});
    assert.deepEqual(getPostPaths(post), { ja: post.url });
    assert.equal(getLanguageAlternates(getPostPaths(post)), undefined);
  }
  assert.equal(formatPostDate('2026-12-02', 'ja'), '2026年12月2日');
  assert.equal(BLOG_LOCALES.ja.text.minutesRead(4), '読了目安 約4分');
});

test('the first three Japanese posts link to each other and every post category has a page', () => {
  const posts = getAllPosts('ja');
  const firstThree = ['onigiri-calorie', 'pfc-balance-1shoku', 'photo-calorie-keisan'];
  const originals = posts.filter((post) => firstThree.includes(post.slug));
  assert.equal(originals.length, 3);
  for (const post of originals) {
    for (const other of originals.filter((item) => item.slug !== post.slug)) {
      assert.ok(post.body.includes(`](${other.url})`), `${post.slug} should link to ${other.slug}`);
    }
  }
  for (const post of posts) {
    assert.ok(post.body.includes('](/ja/tdee-calculator)'), `${post.slug} should link to the calculator`);
  }
  const slugs = getActiveCategories('ja').map((category) => category.slug);
  assert.deepEqual(slugs.sort(), [
    'ai-calorie-tracking',
    'food-calories',
    'healthy-living',
    'meal-plans',
    'nutrition-basics',
    'weight-loss',
  ]);
  assert.equal(getCategoryPath('ja', 'food-calories'), '/ja/blog/topic/food-calories');
});

test('an anchor leads to one page only', () => {
  const anchors = new Map<string, Set<string>>();
  for (const post of getAllPosts('ja')) {
    for (const [, text, target] of post.body.matchAll(/\[([^\]]+)\]\((\/ja\/[^)\s]+)\)/g)) {
      anchors.set(text, (anchors.get(text) ?? new Set()).add(target));
    }
  }
  for (const [text, targets] of anchors) assert.equal(targets.size, 1, `"${text}" points at ${[...targets].join(', ')}`);
});

test('translationOf names a language, and only vi and en may leave it out', () => {
  assert.deepEqual(parseTranslationOf('en', 'pho-bo-bao-nhieu-calo'), { locale: 'vi', slug: 'pho-bo-bao-nhieu-calo' });
  assert.deepEqual(parseTranslationOf('vi', 'pho-calories'), { locale: 'en', slug: 'pho-calories' });
  assert.deepEqual(parseTranslationOf('ja', 'en:pho-calories'), { locale: 'en', slug: 'pho-calories' });
  assert.equal(parseTranslationOf('ja', 'pho-calories'), undefined);
  assert.equal(parseTranslationOf('ja', 'ja:pho-calories'), undefined);
  assert.equal(parseTranslationOf('en', 'xx:pho-calories'), undefined);
  assert.equal(parseTranslationOf('en', 'Not A Slug'), undefined);
});

test('translations link every post of a group to all the others, through any member', () => {
  const vi = fakePost('vi', 'a');
  const en = fakePost('en', 'a-en');
  const ja = fakePost('ja', 'a-ja');
  const errors = pairTranslations(
    visible(parsed(vi), parsed(en, { locale: 'vi', slug: 'a' }), parsed(ja, { locale: 'en', slug: 'a-en' }))
  );
  assert.deepEqual(errors, []);
  assert.deepEqual(vi.translations, { en: 'a-en', ja: 'a-ja' });
  assert.deepEqual(en.translations, { vi: 'a', ja: 'a-ja' });
  assert.deepEqual(ja.translations, { vi: 'a', en: 'a-en' });
  // hreflang for the group: all three languages, x-default on the Vietnamese page.
  assert.deepEqual(getLanguageAlternates({ vi: vi.url, en: en.url, ja: ja.url }), {
    vi: '/blog/a',
    en: '/en/blog/a-en',
    ja: '/ja/blog/a-ja',
    'x-default': '/blog/a',
  });
});

test('translations reject a missing target and two posts of one language in a group', () => {
  const missing = pairTranslations(visible(parsed(fakePost('ja', 'x'), { locale: 'en', slug: 'nope' })));
  assert.equal(missing.length, 1);
  assert.match(missing[0], /no published post in content\/blog\/en\/ has the slug "nope"/);

  const en = fakePost('en', 'e');
  const jaOne = fakePost('ja', 'j1');
  const jaTwo = fakePost('ja', 'j2');
  const clash = pairTranslations(
    visible(parsed(en), parsed(jaOne, { locale: 'en', slug: 'e' }), parsed(jaTwo, { locale: 'en', slug: 'e' }))
  );
  assert.equal(clash.length, 1);
  assert.match(clash[0], /at most one post per language/);
  assert.deepEqual(jaOne.translations, {});
});

test('Japanese article data has the Japanese language, breadcrumbs and no word count', () => {
  const [post] = getAllPosts('ja');
  const graph = (getPostStructuredData(post) as { '@graph': Array<Record<string, unknown>> })['@graph'];
  const article = graph.find((item) => item['@type'] === 'BlogPosting');
  const crumbs = graph.find((item) => item['@type'] === 'BreadcrumbList') as {
    itemListElement: Array<{ name: string; item: string }>;
  };
  assert.ok(article);
  assert.equal(article.inLanguage, 'ja');
  assert.equal(article.url, `https://nutreeai.com${post.url}`);
  assert.equal('wordCount' in article, false);
  assert.equal('workTranslation' in article || 'translationOfWork' in article, false);
  assert.deepEqual(
    crumbs.itemListElement.map((crumb) => crumb.name),
    ['ホーム', 'ブログ', post.category.label, post.title]
  );
  assert.deepEqual(getBlogBreadcrumbs('ja').map((crumb) => crumb.path), ['/ja', '/ja/blog']);
});

test('the sitemap lists the Japanese blog, its posts and the index pairing with the other blogs', () => {
  const entries = sitemap();
  const byUrl = new Map(entries.map((entry) => [entry.url, entry]));
  const index = byUrl.get('https://nutreeai.com/ja/blog');
  assert.ok(index);
  // Every indexed blog that has a post is listed, keyed by its hreflang tag.
  const expected: Record<string, string> = { 'x-default': 'https://nutreeai.com/blog' };
  for (const locale of BLOG_LOCALE_LIST.filter((item) => blogHasPosts(item) && !isNoindexLocale(item))) {
    expected[BLOG_LOCALES[locale].htmlLang] = `https://nutreeai.com${BLOG_LOCALES[locale].path}`;
  }
  assert.deepEqual(index.alternates?.languages, expected);
  for (const post of getAllPosts('ja')) {
    const entry = byUrl.get(`https://nutreeai.com${post.url}`);
    assert.ok(entry, post.url);
    // A post with no counterpart in another language has no alternates.
    assert.equal(entry.alternates, undefined);
  }
  assert.ok(byUrl.has('https://nutreeai.com/ja/blog/topic/food-calories'));
  // A blog is in the sitemap only once it has a post.
  assert.equal(byUrl.has('https://nutreeai.com/es/blog'), blogHasPosts('es'));
});

test('rendered Japanese blog', http, async () => {
  const index = await fetch(`${base}/ja/blog`);
  assert.equal(index.status, 200);
  const html = await index.text();
  assert.match(html, /<html lang="ja"/);
  assert.match(html, /<link rel="canonical" href="https:\/\/nutreeai\.com\/ja\/blog"\/>/);
  assert.equal((await fetch(`${base}/es/blog`)).status, 404);
  assert.equal((await fetch(`${base}/ja/blog/feed.xml`)).status, 200);
});
