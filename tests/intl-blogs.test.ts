import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import sitemap from '../src/app/sitemap';
import { blogHasPosts, getActiveCategories, getAllPosts, getLanguageAlternates } from '../src/lib/blog';
import { createFeedResponse } from '../src/lib/blog-feed';
import { isBlogLive } from '../src/lib/blog-live';
import { blogIndexMetadata } from '../src/lib/blog-metadata';
import { BLOG_LOCALES, BLOG_LOCALE_LIST, type BlogLocale } from '../src/lib/blog-locales';
import { htmlLang, intlLanguageFromPath } from '../src/lib/intl-languages';
import { isNoindexLocale } from '../src/lib/noindex-locales';
import { languageSwitchHref } from '../src/lib/route-locale';
import { getNavHref } from '../src/lib/translations';
import { liveBlogLocales } from './live-blogs';

/** The four blogs that start empty: a daily job adds their first posts as .mdx files. */
const NEW_BLOGS = [
  { code: 'es', htmlLang: 'es', ogLocale: 'es_ES', dateLocale: 'es-ES', unit: 'words' },
  { code: 'fr', htmlLang: 'fr', ogLocale: 'fr_FR', dateLocale: 'fr-FR', unit: 'words' },
  { code: 'de', htmlLang: 'de', ogLocale: 'de_DE', dateLocale: 'de-DE', unit: 'words' },
  { code: 'zh', htmlLang: 'zh-Hans', ogLocale: 'zh_CN', dateLocale: 'zh-CN', unit: 'characters' },
] as const;

const CATEGORY_SLUGS = [
  'food-calories',
  'weight-loss',
  'nutrition-basics',
  'meal-plans',
  'ai-calorie-tracking',
  'fitness',
  'healthy-living',
];

// The browser-side list of blogs with posts is set by next.config.js; set it the same way here.
process.env.NEXT_PUBLIC_BLOG_LIVE_LOCALES = liveBlogLocales().join(',');

const emptyBlogs = NEW_BLOGS.filter(({ code }) => !blogHasPosts(code));

for (const blog of NEW_BLOGS) {
  const config = BLOG_LOCALES[blog.code];

  test(`${blog.code}: the blog config has the Japanese shape`, () => {
    assert.equal(config.locale, blog.code);
    assert.equal(config.path, `/${blog.code}/blog`);
    assert.equal(config.feedPath, `/${blog.code}/blog/feed.xml`);
    assert.equal(config.contentDir, `content/blog/${blog.code}`);
    assert.equal(config.categorySegment, 'topic');
    assert.equal(config.pageSegment, 'page');
    assert.equal(config.htmlLang, blog.htmlLang);
    assert.equal(config.ogLocale, blog.ogLocale);
    assert.equal(config.dateLocale, blog.dateLocale);
    assert.equal(config.readingSpeed.unit, blog.unit);
    assert.ok(config.readingSpeed.perMinute >= 200);
    assert.deepEqual(
      config.categories.map((category) => category.slug),
      CATEGORY_SLUGS
    );
    assert.deepEqual(
      config.categories.map((category) => category.id),
      CATEGORY_SLUGS.map((slug) => `${blog.code}-${slug}`)
    );
    for (const category of config.categories) {
      assert.ok(category.label.trim() && category.description.trim(), category.id);
    }
    assert.ok(config.text.page(2).includes('2'));
    assert.ok(config.text.minutesRead(3).includes('3'));
    assert.ok(config.text.emptyListing.trim());
  });

  test(`${blog.code}: blog paths belong to the language and the directory may be missing`, () => {
    for (const suffix of ['', '/', '/x', '/topic/food-calories/page/2']) {
      assert.equal(intlLanguageFromPath(`/${blog.code}/blog${suffix}`), blog.code, suffix);
    }
    assert.equal(intlLanguageFromPath(`/${blog.code}/blogger`), undefined);
    assert.equal(fs.existsSync(path.join(process.cwd(), config.contentDir, '.gitkeep')) || blogHasPosts(blog.code), true);
    assert.deepEqual(getActiveCategories(blog.code).length > 0, blogHasPosts(blog.code));
  });

  test(`${blog.code}: the chrome language of the blog matches the home page`, () => {
    // The home page of /zh sets lang="zh-Hans"; its blog says the same.
    assert.equal(config.htmlLang, htmlLang(blog.code));
    assert.equal(languageSwitchHref(`/${blog.code}/blog`, 'en'), '/en/blog');
    assert.equal(languageSwitchHref(`/${blog.code}/blog`, 'vi'), '/blog');
  });
}

for (const { code } of emptyBlogs) {
  test(`${code}: an empty blog is out of the sitemap, with no hreflang listing it`, () => {
    const entries = sitemap();
    assert.equal(
      entries.some((entry) => entry.url.startsWith(`https://nutreeai.com/${code}/blog`)),
      false
    );
    for (const entry of entries) {
      for (const href of Object.values(entry.alternates?.languages ?? {})) {
        assert.equal(String(href).includes(`/${code}/blog`), false, `${entry.url} lists ${href}`);
      }
    }
    // Indexed blogs that have posts stay paired. Which ones do changes as posts are added.
    const index = entries.find((entry) => entry.url === 'https://nutreeai.com/ja/blog');
    const expected: Record<string, string> = { 'x-default': 'https://nutreeai.com/blog' };
    for (const locale of BLOG_LOCALE_LIST.filter((item) => blogHasPosts(item) && !isNoindexLocale(item))) {
      expected[BLOG_LOCALES[locale].htmlLang] = `https://nutreeai.com${BLOG_LOCALES[locale].path}`;
    }
    assert.deepEqual(index?.alternates?.languages, expected);
  });

  test(`${code}: an empty blog index is noindex, and the other blogs' index pages skip it`, () => {
    const empty = blogIndexMetadata(code as BlogLocale);
    assert.deepEqual(empty.robots, { index: false, follow: true });
    assert.equal(empty.alternates?.languages, undefined);
    assert.equal(empty.alternates?.canonical, `/${code}/blog`);
    for (const live of BLOG_LOCALE_LIST.filter(blogHasPosts)) {
      const metadata = blogIndexMetadata(live);
      if (isNoindexLocale(live)) {
        assert.deepEqual(metadata.robots, { index: false, follow: true }, live);
      } else {
        assert.equal(metadata.robots, undefined, live);
      }
      const languages = metadata.alternates?.languages as Record<string, string> | undefined;
      assert.ok(languages, live);
      assert.equal(Object.values(languages).includes(`/${code}/blog`), false, live);
    }
  });

  test(`${code}: the site navigation and the language picker do not link to an empty blog`, () => {
    assert.equal(isBlogLive(code), false);
    assert.equal(getNavHref('/blog', 'en', `/${code}`), '/en/blog');
    assert.equal(getNavHref('/blog', 'vi'), '/blog');
  });

  test(`${code}: the feed is a valid empty feed`, async () => {
    const xml = await createFeedResponse(code as BlogLocale).text();
    assert.match(xml, /^<\?xml version="1.0" encoding="UTF-8"\?>/);
    assert.match(xml, new RegExp(`<language>${BLOG_LOCALES[code as BlogLocale].htmlLang}</language>`));
    assert.match(xml, new RegExp(`https://nutreeai.com/${code}/blog/feed.xml`));
    assert.equal(xml.includes('<item>'), false);
    assert.deepEqual(getAllPosts(code as BlogLocale), []);
  });
}

test('blogs that have posts stay indexable, except noindexed locales, and the browser list agrees', () => {
  // The daily job adds posts, so which blogs are live changes; only the two lists must agree.
  assert.deepEqual([...liveBlogLocales()].sort(), BLOG_LOCALE_LIST.filter(blogHasPosts).sort());
  for (const locale of ['vi', 'en', 'ja'] as const) {
    assert.equal(blogHasPosts(locale), true, locale);
    assert.equal(isBlogLive(locale), true, locale);
    assert.equal(blogIndexMetadata(locale).robots, undefined, locale);
  }
  for (const locale of BLOG_LOCALE_LIST.filter((item) => blogHasPosts(item) && isNoindexLocale(item))) {
    assert.deepEqual(blogIndexMetadata(locale).robots, { index: false, follow: true }, locale);
  }
  assert.equal(getNavHref('/blog', 'en', '/ja'), '/ja/blog');
  assert.deepEqual(getLanguageAlternates({ vi: '/blog', en: '/en/blog' }), {
    vi: '/blog',
    en: '/en/blog',
    'x-default': '/blog',
  });
});

test('the browser list of live blogs follows the folders and skips drafts in production', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'blog-live-'));
  try {
    const write = (dir: string, name: string, body: string) => {
      fs.mkdirSync(path.join(root, 'content/blog', dir), { recursive: true });
      fs.writeFileSync(path.join(root, 'content/blog', dir, name), body);
    };
    assert.deepEqual(liveBlogLocales(root, false), []);
    write('es', '.gitkeep', '');
    write('fr', 'borrador.mdx', '---\ntitle: "x"\ndraft: true\n---\nHola');
    write('de', 'artikel.mdx', '---\ntitle: "x"\n---\nHallo');
    write('images', 'x.mdx', 'not a language folder');
    write('.', 'pho.mdx', '---\ntitle: "x"\n---\nXin chào');
    assert.deepEqual(liveBlogLocales(root, false).sort(), ['de', 'vi']);
    assert.deepEqual(liveBlogLocales(root, true).sort(), ['de', 'fr', 'vi']);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test('the config text of the new blogs has no banned wording', () => {
  const banned = ['free', 'gratis', 'gratuit', 'kostenlos', '免费', 'best', 'mejor', 'meilleur', 'beste', '最好'];
  const strings = (value: unknown): string[] => {
    if (typeof value === 'string') return [value];
    if (typeof value === 'function') return strings((value as (n: number) => unknown)(2));
    if (value && typeof value === 'object') return Object.values(value).flatMap(strings);
    return [];
  };
  for (const { code } of NEW_BLOGS) {
    for (const text of strings(BLOG_LOCALES[code])) {
      const lower = text.toLowerCase();
      for (const word of banned) assert.equal(lower.includes(word), false, `${code}: "${word}" in "${text}"`);
      assert.equal(/[$€£¥]|\d+\s?(?:eur|usd|vnd|€)/i.test(text), false, `${code}: price in "${text}"`);
    }
  }
});

test('the blog disclaimer of every language points at that language\'s own research page', async () => {
  // blog-routes.tsx links text.disclaimerLink to pageFamilyPath('research', locale).
  const { pageFamilyPath } = await import('../src/lib/intl-page-paths');
  for (const locale of ['es', 'fr', 'de', 'ja', 'zh'] as const) {
    assert.equal(pageFamilyPath('research', locale), `/${locale}/research`);
  }
  assert.equal(BLOG_LOCALES.ja.text.disclaimerLink.includes('英語'), false);
  assert.equal(BLOG_LOCALES.ja.text.disclaimerLink.includes('ベトナム語'), false);
});
