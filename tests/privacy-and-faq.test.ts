import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { metadata as englishPrivacyMetadata } from '../src/app/(en)/en/privacy/page';
import { vietnamesePrivacyMetadata } from '../src/lib/shared-locale-metadata';
import { LegalPageView } from '../src/components/legal/LegalPageView';
import { FaqAccordion } from '../src/components/sections/FaqAccordion';
import { privacyContent, type LegalPageContent } from '../src/lib/legal-content';
import { PRIVACY_LANGUAGE_ALTERNATES, PRIVACY_PATH, privacyAwareHref, privacyPath } from '../src/lib/privacy-path';
import { termsContent } from '../src/lib/terms-content';
import { getRouteLocale, languageSwitchHref } from '../src/lib/route-locale';
import { translations, type Locale } from '../src/lib/translations';

const englishIntro = privacyContent.en.sections[0]?.body?.[0] ?? '';
const vietnameseIntro = privacyContent.vi.sections[0]?.body?.[0] ?? '';

function faqItems(locale: Locale) {
  return translations[locale].faq.sections.flatMap((section) => section.items);
}

function renderFaq(locale: Locale) {
  return renderToStaticMarkup(
    createElement(FaqAccordion, { sections: translations[locale].faq.sections })
  );
}

/** React escapes quotes in static markup; compare the text a reader gets. */
function decodeHtml(html: string) {
  return html
    .replace(/&#(\d+);/g, (_, code: string) => String.fromCodePoint(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (_, code: string) => String.fromCodePoint(parseInt(code, 16)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&gt;/g, '>')
    .replace(/&lt;/g, '<')
    .replace(/&amp;/g, '&');
}

test('privacy URLs stay paired without a second policy document', () => {
  assert.equal(privacyPath('vi'), '/privacy');
  assert.equal(privacyPath('en'), '/en/privacy');
  assert.equal(PRIVACY_LANGUAGE_ALTERNATES.vi, PRIVACY_PATH.vi);
  assert.equal(PRIVACY_LANGUAGE_ALTERNATES.en, PRIVACY_PATH.en);
  assert.equal(PRIVACY_LANGUAGE_ALTERNATES['x-default'], PRIVACY_PATH.vi);
  assert.equal(englishPrivacyMetadata.title, `${privacyContent.en.title} | Nutree`);
  assert.equal(englishPrivacyMetadata.description, privacyContent.en.description);
  assert.equal(englishPrivacyMetadata.alternates?.canonical, PRIVACY_PATH.en);
  assert.deepEqual(englishPrivacyMetadata.alternates?.languages, PRIVACY_LANGUAGE_ALTERNATES);
  assert.equal(vietnamesePrivacyMetadata.title, 'Chính sách bảo mật | Nutree');
  assert.equal(
    vietnamesePrivacyMetadata.description,
    'Chính sách bảo mật của Nutree: dữ liệu nào được thu thập, dùng để làm gì, chia sẻ với ai, lưu bao lâu và cách yêu cầu xóa.'
  );
  assert.equal(vietnamesePrivacyMetadata.alternates?.canonical, PRIVACY_PATH.vi);
  assert.deepEqual(vietnamesePrivacyMetadata.alternates?.languages, PRIVACY_LANGUAGE_ALTERNATES);
  assert.ok(englishIntro.startsWith('This Policy explains how'));
  assert.ok(vietnameseIntro.startsWith('Chính sách này giải thích'));
});

/** Removes every match and repeats until nothing changes, so no fragment is left that forms a new match. */
function removeAll(text: string, pattern: RegExp): string {
  let previous: string;
  let current = text;
  do {
    previous = current;
    current = current.replace(pattern, '');
  } while (current !== previous);
  return current;
}

function hrefsForLabel(html: string, label: string): string[] {
  const anchors = decodeHtml(html).match(/<a\b[^>]*>[\s\S]*?<\/a>/g) ?? [];
  return anchors
    .filter((anchor) => removeAll(anchor, /<[^>]+>/g) === label)
    .map((anchor) => anchor.match(/href="([^"]+)"/)?.[1] ?? '');
}

test('terms privacy sibling uses the locale privacy URL', () => {
  assert.equal(privacyAwareHref('/privacy', 'en'), '/en/privacy');
  assert.equal(privacyAwareHref('/privacy', 'vi'), '/privacy');
  assert.equal(privacyAwareHref('/terms', 'en'), '/en/terms');
  assert.equal(privacyAwareHref('/terms', 'vi'), '/terms');
  assert.equal(privacyAwareHref('/faq', 'en'), '/en/faq');

  for (const locale of ['en', 'vi'] as const) {
    const page: LegalPageContent = termsContent[locale];
    const html = renderToStaticMarkup(
      createElement(LegalPageView, {
        page,
        locale,
        siblingHref: '/privacy',
        siblingKey: 'privacy',
      })
    );
    const hrefs = hrefsForLabel(html, page.links.privacy);
    assert.ok(hrefs.length >= 2);
    assert.deepEqual(hrefs, Array(hrefs.length).fill(privacyPath(locale)));
  }

  const englishTerms = renderToStaticMarkup(
    createElement(LegalPageView, {
      page: termsContent.en,
      locale: 'en',
      siblingHref: '/terms',
      siblingKey: 'terms',
    })
  );
  const termsHrefs = hrefsForLabel(englishTerms, termsContent.en.links.terms);
  assert.ok(termsHrefs.length >= 1);
  assert.deepEqual(termsHrefs, Array(termsHrefs.length).fill('/en/terms'));
});

test('route locale locks only URL-backed pages', () => {
  assert.equal(getRouteLocale('/en/privacy'), 'en');
  assert.equal(getRouteLocale('/en/privacy/'), 'en');
  assert.equal(getRouteLocale('/en/blog'), 'en');
  assert.equal(getRouteLocale('/en/blog/some-post'), 'en');
  assert.equal(getRouteLocale('/blog'), 'vi');
  assert.equal(getRouteLocale('/blog/some-post'), 'vi');
  assert.equal(getRouteLocale('/privacy'), undefined);
  assert.equal(getRouteLocale('/en/privacy-policy'), undefined);
  assert.equal(getRouteLocale('/en/terms'), 'en');
  assert.equal(getRouteLocale('/en/faq'), 'en');
  assert.equal(getRouteLocale('/terms'), undefined);
  assert.equal(getRouteLocale('/delete-account'), 'vi');
  assert.equal(getRouteLocale('/en/delete-account'), 'en');
  assert.equal(languageSwitchHref('/en', 'vi'), '/');
  assert.equal(languageSwitchHref('/', 'en'), '/en');
  assert.equal(languageSwitchHref('/delete-account', 'en'), '/en/delete-account');
  assert.equal(languageSwitchHref('/en/delete-account', 'vi'), '/delete-account');
  assert.equal(languageSwitchHref('/why', 'en'), '/en/why');
  assert.equal(getRouteLocale('/en/why'), 'en');
  assert.equal(languageSwitchHref('/blog/pho-bo-bao-nhieu-calo', 'en'), '/en/blog');
  assert.equal(getRouteLocale('/'), 'vi');
  assert.equal(getRouteLocale('/en'), 'en');
  assert.equal(getRouteLocale(null), undefined);
});

test('FAQ answers are in the initial markup and the control stays a disclosure', () => {
  for (const locale of ['vi', 'en'] as const) {
    const html = renderFaq(locale);
    const items = faqItems(locale);
    const details = html.split('<details').slice(1);
    assert.equal(details.length, items.length);
    assert.equal(html.match(/<summary/g)?.length, items.length);

    for (const [index, item] of items.entries()) {
      const chunk = decodeHtml(details[index] ?? '');
      assert.match(chunk, /name="nutree-faq"/);
      assert.ok(chunk.includes(item.question));
      assert.ok(chunk.includes(item.answer));
      assert.match(chunk, /<summary[\s\S]*<\/summary>[\s\S]*<p[\s\S]*<\/p>/);
    }
  }

  const vietnamese = renderFaq('vi');
  assert.ok(vietnamese.includes('Làm sao để xóa tài khoản?'));
  assert.ok(vietnamese.includes('nutreeai.com/delete-account'));
  assert.equal(vietnamese.includes('xóa vĩnh viễn'), false);
  assert.match(vietnamese, /aria-hidden="true"/);
});
