import assert from 'node:assert/strict';
import { test } from 'node:test';
import { cancellationPolicyContent } from '../src/lib/cancellation-policy-content';
import { complaintsPolicyContent } from '../src/lib/complaints-policy-content';
import { deleteAccountContent } from '../src/lib/delete-account-content';
import { researchContent } from '../src/app/(vi)/research/research-content';
import { INTL_LANGUAGES } from '../src/lib/intl-languages';
import { INTL_LEGAL_SLUGS, INTL_PAGES, type IntlLegalSlug } from '../src/lib/intl-pages';
import { privacyContent, type LegalPageContent } from '../src/lib/legal-content';
import { paymentPolicyContent } from '../src/lib/payment-policy-content';
import { pricingPolicyContent } from '../src/lib/pricing-policy-content';
import { termsContent } from '../src/lib/terms-content';
import { translations } from '../src/lib/translations';
import { WHY_DESCRIPTION } from '../src/lib/why-description';
import { usagePolicyContent } from '../src/lib/usage-policy-content';

/**
 * The translated languages must carry the same structure as the English source: nothing
 * dropped, merged or added. This cannot judge wording, only that every piece is there and that
 * the things a translator must not touch (links, emails, dates, images) came through intact.
 */
const ENGLISH: Record<IntlLegalSlug, LegalPageContent> = {
  privacy: privacyContent.en,
  terms: termsContent.en,
  usage: usagePolicyContent.en,
  pricing: pricingPolicyContent.en,
  payment: paymentPolicyContent.en,
  cancellation: cancellationPolicyContent.en,
  complaints: complaintsPolicyContent.en,
};

const TRANSLATED_PATHS = [...INTL_LEGAL_SLUGS, 'faq', 'delete-account'];

/** `/es/privacy` and `/en/privacy` both name the page `/privacy`; other hrefs are left as written. */
function pageOf(href: string): string {
  const match = href.match(/^\/([a-z]{2}(?:-[a-z]{2})?)\/([a-z-]+)$/);
  if (match && match[1] !== 'en' && !(INTL_LANGUAGES as readonly string[]).includes(match[1])) return href;
  return match && TRANSLATED_PATHS.includes(match[2]) ? `/${match[2]}` : href;
}

const sorted = (values: string[]) => [...values].sort();
const markdownHrefs = (text: string) => [...text.matchAll(/\[[^\]]+\]\(([^)]+)\)/g)].map((m) => pageOf(m[1]));
const emails = (text: string) => text.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g) ?? [];
const allText = (page: LegalPageContent) =>
  page.sections.flatMap((section) => [...(section.body ?? []), ...(section.table ?? []).flat()]).join('\n');

for (const language of INTL_LANGUAGES) {
  const pages = INTL_PAGES[language];

  for (const slug of INTL_LEGAL_SLUGS) {
    test(`${language}/${slug} has the structure of the English page`, () => {
      const source = ENGLISH[slug];
      const page = pages.legal[slug];
      assert.equal(page.sections.length, source.sections.length, 'sections');
      assert.equal(page.version, source.version, 'version');
      assert.equal(page.tableHeaders?.length, source.tableHeaders?.length, 'table headers');
      source.sections.forEach((section, index) => {
        const translated = page.sections[index];
        const where = `section ${index + 1} "${section.title}"`;
        assert.equal(translated.body?.length, section.body?.length, `${where}: paragraphs`);
        assert.equal(translated.table?.length, section.table?.length, `${where}: table rows`);
        assert.deepEqual(
          translated.images?.map((image) => image.src),
          section.images?.map((image) => image.src),
          `${where}: images`
        );
        (section.body ?? []).forEach((paragraph, p) => {
          assert.deepEqual(
            sorted(markdownHrefs(translated.body?.[p] ?? '')),
            sorted(markdownHrefs(paragraph)),
            `${where}, paragraph ${p + 1}: links`
          );
        });
      });
      assert.deepEqual(sorted(emails(allText(page))), sorted(emails(allText(source))), 'email addresses');
    });

    test(`${language}/${slug} links stay inside ${language}`, () => {
      for (const href of [...allText(pages.legal[slug]).matchAll(/\]\((\/[^)]*)\)/g)].map((m) => m[1])) {
        const page = pageOf(href);
        if (page !== href || TRANSLATED_PATHS.includes(href.slice(1))) {
          assert.ok(href.startsWith(`/${language}/`), `${href} should be /${language}${page}`);
        }
      }
    });
  }

  test(`${language} FAQ has every English question`, () => {
    const source = translations.en.faq;
    assert.equal(pages.faq.sections.length, source.sections.length);
    source.sections.forEach((section, index) => {
      assert.equal(pages.faq.sections[index].items.length, section.items.length, `FAQ section ${index + 1}`);
    });
  });

  test(`${language} delete-account and labels are complete`, () => {
    for (const [key, value] of Object.entries(pages.deleteAccount)) assert.ok(value.trim().length > 0, key);
    assert.equal(Object.keys(pages.deleteAccount).length, Object.keys(deleteAccountContent.en).length);
    assert.equal(pages.deleteAccount.cancellationHref, `/${language}/cancellation`);
    assert.equal(pages.deleteAccount.faqHref, `/${language}/faq`);
    assert.deepEqual(sorted(Object.keys(pages.ui.legalLinks)), sorted([...INTL_LEGAL_SLUGS]));
    assert.ok(!/prevail|binding/i.test(pages.ui.translationNotice));
  });
}

/** Every key path of a value, with array positions, so two languages can be compared by shape. */
function shape(value: unknown, path = ''): string[] {
  if (Array.isArray(value)) return [`${path}[${value.length}]`, ...value.flatMap((item, i) => shape(item, `${path}[${i}]`))];
  if (value !== null && typeof value === 'object') {
    return Object.entries(value).flatMap(([key, item]) => shape(item, path ? `${path}.${key}` : key));
  }
  return [path];
}

/** Every string in a value. */
function strings(value: unknown): string[] {
  if (typeof value === 'string') return [value];
  if (Array.isArray(value)) return value.flatMap(strings);
  if (value !== null && typeof value === 'object') return Object.values(value).flatMap(strings);
  return [];
}

const digits = (text: string) => text.replace(/\D/g, '');
/** Numbers of two digits or more, with thousands separators of any kind (1,200 / 1.200 / 1 200) removed. */
const numbers = (text: string) => (text.replace(/(\d)[ ,.\u00a0\u202f](?=\d{3}(?!\d))/g, '$1').match(/\d{2,}/g) ?? []).sort();
const englishWhy = translations.en.whyNutree;
const englishContact = translations.en.contact;
const englishResearch = researchContent.en;
const noMoney = /[$€£¥₫]|\b(?:USD|EUR|VND|GBP|JPY|CNY)\b|[0-9]\s?(?:đ|円|元|dollars?|euros?)\b/i;

for (const language of INTL_LANGUAGES) {
  const { why, research, contact } = INTL_PAGES[language];

  test(`${language} Why Nutree has the structure of the English page`, () => {
    assert.deepEqual(shape(why.copy), shape(englishWhy));
    // The same figures from the same sources as English, only written the local way (34.5% / 34,5 %).
    assert.deepEqual(why.copy.cost.stats.map((item) => digits(item.stat)), englishWhy.cost.stats.map((item) => digits(item.stat)));
    assert.deepEqual(why.copy.cost.stats.map((item) => item.source), englishWhy.cost.stats.map((item) => item.source));
    assert.ok(why.copy.dropout.month.includes('{n}'));
    assert.ok(why.copy.journey.monthLabel.includes('{n}'));
    for (const text of strings(why)) assert.ok(text.trim().length > 0);
    // Nothing was left in English.
    assert.notEqual(why.copy.heroTitle, englishWhy.heroTitle);
    assert.notEqual(why.copy.cta.title, englishWhy.cta.title);
    assert.notEqual(why.description, WHY_DESCRIPTION.en);
  });

  test(`${language} Research keeps the English sections and the same sources, links and papers`, () => {
    const page = research.copy;
    assert.deepEqual(shape(page), shape(englishResearch));
    assert.deepEqual(page.sections.map((section) => section.id), englishResearch.sections.map((section) => section.id));
    page.sections.forEach((section, index) => {
      assert.equal(section.paragraphs.length, englishResearch.sections[index].paragraphs.length, section.id);
    });
    // Source links, titles, authors and identifiers come from one list, so they cannot drift.
    page.references.forEach((reference, index) => {
      const source = englishResearch.references[index];
      assert.deepEqual(
        [reference.id, reference.title, reference.authors, reference.publication, reference.identifier, reference.href],
        [source.id, source.title, source.authors, source.publication, source.identifier, source.href]
      );
      assert.ok(reference.supports.trim().length > 0, reference.id);
      assert.notEqual(reference.supports, source.supports, `${reference.id} is still English`);
    });
    // Numbers in the product rules must match English: −300 / +300 / 0 kcal, 1,200 / 1,500 kcal, 85%.
    assert.deepEqual(page.details.map(numbers), englishResearch.details.map(numbers));
    assert.deepEqual(numbers(page.reviewed), numbers(englishResearch.reviewed));
    // The only links on the page are the ten source links above.
    const prose = { ...page, references: page.references.map(({ href, ...rest }) => rest) };
    for (const text of strings(prose)) {
      assert.ok(text.trim().length > 0);
      assert.ok(!/https?:\/\//.test(text), `no link inside the text: ${text.slice(0, 40)}`);
    }
  });

  test(`${language} Contact has the same channels as English`, () => {
    assert.deepEqual(shape(contact.copy), shape(englishContact));
    assert.ok(contact.copy.messenger.name.includes('Messenger'));
    assert.ok(contact.copy.tiktok.name.includes('TikTok'));
    for (const text of strings(contact)) assert.ok(text.trim().length > 0);
    assert.notEqual(contact.copy.title, englishContact.title);
  });

  test(`${language} new pages make no price claim and have their own title and description`, () => {
    for (const page of [why, research, contact]) {
      assert.ok(!noMoney.test(strings(page).join('\n')), 'no price or currency amount');
      assert.ok(page.title.trim().length > 0 && page.description.trim().length > 0);
    }
    const titles = [why.title, research.title, contact.title];
    assert.equal(new Set(titles).size, titles.length, 'titles differ within the language');
    const descriptions = [why.description, research.description, contact.description];
    assert.equal(new Set(descriptions).size, descriptions.length, 'descriptions differ within the language');
  });
}

test('every language has its own title for each new page', () => {
  for (const key of ['why', 'research', 'contact'] as const) {
    const titles = INTL_LANGUAGES.map((language) => INTL_PAGES[language][key].title);
    assert.equal(new Set(titles).size, INTL_LANGUAGES.length, key);
  }
});

test('titles and descriptions of the new pages fit in search results', () => {
  const length = (text: string) => [...text].length;
  for (const language of INTL_LANGUAGES) {
    for (const key of ['why', 'research', 'contact'] as const) {
      const page = INTL_PAGES[language][key];
      assert.ok(length(page.title) <= 60, `${language}/${key} title is ${length(page.title)} characters`);
      assert.ok(length(page.description) <= 160, `${language}/${key} description is ${length(page.description)} characters`);
    }
  }
});
