import assert from 'node:assert/strict';
import { test } from 'node:test';
import { getAllPosts, getRelatedPosts } from '../src/lib/blog';
import { BLOG_LOCALE_LIST } from '../src/lib/blog-locales';

test('related posts are deterministic, exclude the current post, and never repeat', () => {
  for (const locale of BLOG_LOCALE_LIST) {
    for (const post of getAllPosts(locale)) {
      const first = getRelatedPosts(post);
      const second = getRelatedPosts(post);
      assert.deepEqual(
        first.map((item) => item.slug),
        second.map((item) => item.slug),
        `${locale}:${post.slug}`
      );
      assert.equal(
        first.some((item) => item.slug === post.slug),
        false,
        `${locale}:${post.slug} self-link`
      );
      assert.equal(new Set(first.map((item) => item.slug)).size, first.length, `${locale}:${post.slug} duplicates`);
      assert.ok(first.length <= 3, `${locale}:${post.slug}`);
      for (const related of first) assert.equal(related.locale, locale, related.slug);
    }
  }
});

test('same-category related posts rotate from the sibling after the current slug', () => {
  for (const locale of BLOG_LOCALE_LIST) {
    const posts = getAllPosts(locale);
    const byCategory = new Map<string, typeof posts>();
    for (const post of posts) {
      const list = byCategory.get(post.category.slug) ?? [];
      list.push(post);
      byCategory.set(post.category.slug, list);
    }

    for (const [category, categoryPosts] of byCategory) {
      if (categoryPosts.length < 2) continue;
      for (const post of categoryPosts) {
        const index = categoryPosts.findIndex((item) => item.slug === post.slug);
        const expected: string[] = [];
        for (let offset = 1; offset < categoryPosts.length && expected.length < 3; offset += 1) {
          expected.push(categoryPosts[(index + offset) % categoryPosts.length].slug);
        }
        const related = getRelatedPosts(post);
        const sameCategory = related.filter((item) => item.category.slug === category).map((item) => item.slug);
        assert.deepEqual(sameCategory, expected.slice(0, sameCategory.length), `${locale}:${post.slug}`);
        if (categoryPosts.length > 3) {
          assert.deepEqual(
            related.map((item) => item.slug),
            expected,
            `${locale}:${post.slug}`
          );
        }
      }
    }
  }
});

test('short categories fill remaining related slots from other posts in the same locale', () => {
  for (const locale of BLOG_LOCALE_LIST) {
    const posts = getAllPosts(locale);
    if (posts.length < 2) continue;
    for (const post of posts) {
      const siblings = posts.filter(
        (candidate) => candidate.category.slug === post.category.slug && candidate.slug !== post.slug
      );
      if (siblings.length >= 3) continue;
      const related = getRelatedPosts(post);
      assert.equal(related.length, Math.min(3, posts.length - 1), `${locale}:${post.slug}`);
      assert.equal(
        related.filter((item) => item.category.slug === post.category.slug).length,
        siblings.length,
        `${locale}:${post.slug}`
      );
    }
  }
});

test('posts beyond index 3 in a category receive inbound related links from siblings', () => {
  for (const locale of BLOG_LOCALE_LIST) {
    const posts = getAllPosts(locale);
    const inboundFromSiblings = new Map<string, number>();
    for (const post of posts) {
      for (const related of getRelatedPosts(post)) {
        if (related.category.slug !== post.category.slug) continue;
        inboundFromSiblings.set(related.slug, (inboundFromSiblings.get(related.slug) ?? 0) + 1);
      }
    }

    const byCategory = new Map<string, typeof posts>();
    for (const post of posts) {
      const list = byCategory.get(post.category.slug) ?? [];
      list.push(post);
      byCategory.set(post.category.slug, list);
    }

    for (const categoryPosts of byCategory.values()) {
      if (categoryPosts.length <= 4) continue;
      for (const post of categoryPosts.slice(4)) {
        assert.ok(
          (inboundFromSiblings.get(post.slug) ?? 0) >= 1,
          `${locale}:${post.slug} has no inbound related link from a sibling`
        );
      }
    }
  }
});
