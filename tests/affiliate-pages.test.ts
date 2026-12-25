import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import sitemap from '../src/app/sitemap';
import { POST } from '../src/app/api/affiliate-apply/route';
import {
  handleAffiliateApplyRequest,
  isHttpUrl,
  parseAffiliateApplication,
  readAffiliateUtmFromSearch,
} from '../src/lib/affiliate-apply';
import {
  AFFILIATE_ALTERNATES,
  AFFILIATE_CONTACT_EMAIL,
  AFFILIATE_COPY,
  AFFILIATE_LINK_LABEL,
  AFFILIATE_PATH,
  affiliateFromPath,
  affiliatePath,
  affiliateStructuredData,
} from '../src/lib/affiliate-content';
import { intlLanguageFromPath } from '../src/lib/intl-languages';
import { NOINDEX_LOCALES } from '../src/lib/noindex-locales';
import { getRouteLocale, languageSwitchHref } from '../src/lib/route-locale';
import { createPageMetadata } from '../src/lib/seo';

const VALID = {
  name: 'Lan Nguyen',
  email: 'lan@example.com',
  platform: 'threads',
  channelUrl: 'https://www.threads.net/@lan',
  audienceNote: 'Chạy bộ và meal prep',
  market: 'vi',
  locale: 'vi',
};

function jsonRequest(body: unknown, contentType = 'application/json') {
  return new Request('https://nutreeai.com/api/affiliate-apply', {
    method: 'POST',
    headers: { 'content-type': contentType },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });
}

test('affiliate routes are indexable, self-canonical, and paired by hreflang', () => {
  assert.equal(affiliatePath('vi'), '/affiliate');
  assert.equal(affiliatePath('en'), '/en/affiliate');
  assert.equal(affiliatePath('es'), '/es/affiliate');
  assert.equal(affiliatePath('fr'), '/en/affiliate');
  assert.equal(affiliateFromPath('/affiliate'), 'vi');
  assert.equal(affiliateFromPath('/en/affiliate'), 'en');
  assert.equal(affiliateFromPath('/es/affiliate'), 'es');
  assert.equal(getRouteLocale('/affiliate'), 'vi');
  assert.equal(getRouteLocale('/en/affiliate'), 'en');
  assert.equal(intlLanguageFromPath('/es/affiliate'), 'es');
  assert.equal(languageSwitchHref('/affiliate', 'en'), '/en/affiliate');
  assert.equal(languageSwitchHref('/en/affiliate', 'vi'), '/affiliate');
  assert.equal(languageSwitchHref('/es/affiliate', 'vi'), '/affiliate');
  assert.equal(languageSwitchHref('/es/affiliate', 'en'), '/en/affiliate');
  assert.equal(AFFILIATE_ALTERNATES['x-default'], AFFILIATE_PATH.en);

  const entries = sitemap();
  for (const language of ['vi', 'en', 'es'] as const) {
    const path = AFFILIATE_PATH[language];
    const entry = entries.find((item) => new URL(item.url).pathname === path);
    assert.ok(entry, path);
    assert.equal(entry.alternates?.languages?.vi, `https://nutreeai.com${AFFILIATE_PATH.vi}`);
    assert.equal(entry.alternates?.languages?.en, `https://nutreeai.com${AFFILIATE_PATH.en}`);
    assert.equal(entry.alternates?.languages?.es, `https://nutreeai.com${AFFILIATE_PATH.es}`);
    assert.equal(entry.alternates?.languages?.['x-default'], `https://nutreeai.com${AFFILIATE_PATH.en}`);
    const copy = AFFILIATE_COPY[language];
    assert.ok([...copy.metaDescription].length <= 160, `${language} description length`);
    const meta = createPageMetadata({
      title: copy.metaTitle,
      description: copy.metaDescription,
      path,
      languages: AFFILIATE_ALTERNATES,
    });
    assert.equal(meta.alternates?.canonical, path);
    assert.equal(meta.robots, undefined);
    const graph = affiliateStructuredData(language)['@graph'] as Array<Record<string, unknown>>;
    const faq = graph.find((node) => node['@type'] === 'FAQPage');
    assert.ok(faq);
    const questions = faq.mainEntity as Array<{ name: string }>;
    assert.equal(questions.length, copy.faq.length);
    assert.deepEqual(
      questions.map((item) => item.name),
      copy.faq.map((item) => item.question)
    );
  }

  for (const locale of NOINDEX_LOCALES) {
    assert.equal(
      entries.some((item) => new URL(item.url).pathname === `/${locale}/affiliate`),
      false,
      locale
    );
  }
});

test('affiliate copy states the 30% recurring commission in every locale', () => {
  const required: Record<'vi' | 'en' | 'es', string[]> = {
    vi: ['30%', '30% doanh thu định kỳ (recurring rev-share)'],
    en: ['30%', '30% recurring revenue share'],
    es: ['30%', '30% de comisión recurrente', '30% de ingresos recurrentes'],
  };

  for (const language of ['vi', 'en', 'es'] as const) {
    const copy = AFFILIATE_COPY[language];
    const blob = JSON.stringify(copy);
    for (const phrase of required[language]) {
      assert.equal(blob.includes(phrase), true, `${language} missing ${phrase}`);
    }
    assert.equal(copy.intro.includes('30%'), true, `${language} intro`);
    assert.equal(
      copy.pitch.some((paragraph) => paragraph.includes('30%')),
      true,
      `${language} pitch`
    );
    assert.equal(copy.metaDescription.includes('30%'), true, `${language} meta`);
    assert.equal(
      copy.faq.some((item) => item.answer.includes('30%')),
      true,
      `${language} faq`
    );
  }
});

test('affiliate copy stays commission-only, with no quiz links or invented payout figures', () => {
  const sources = [
    '../src/lib/affiliate-content.ts',
    '../src/components/affiliate/AffiliatePage.tsx',
    '../src/components/affiliate/AffiliateApplyForm.tsx',
    '../src/app/(vi-static)/affiliate/page.tsx',
    '../src/app/(en)/en/affiliate/page.tsx',
    '../src/app/(es)/es/affiliate/page.tsx',
  ];
  for (const file of sources) {
    const source = readFileSync(new URL(file, import.meta.url), 'utf8');
    const urls = source.match(/https?:\/\/[^\s"'`<>]+/g) ?? [];
    for (const match of urls) {
      assert.notEqual(new URL(match).hostname, 'quiz.nutreeai.com', `${file} ${match}`);
    }
  }

  for (const language of ['vi', 'en', 'es'] as const) {
    const copy = AFFILIATE_COPY[language];
    const blob = JSON.stringify(copy);
    const percents = blob.match(/\d+\s*%/g) ?? [];
    assert.equal(percents.length > 0, true, `${language} missing percent`);
    for (const percent of percents) {
      assert.equal(percent.replace(/\s+/g, ''), '30%', `${language} unexpected percent ${percent}`);
    }
    assert.equal(/\$\d+/.test(blob), false, `${language} invented dollar amount`);
    assert.equal(copy.faq.length >= 4 && copy.faq.length <= 6, true);
    assert.match(copy.intro, /hoa hồng|commission|comisión/i);
  }

  const footer = readFileSync(new URL('../src/components/layout/Footer.tsx', import.meta.url), 'utf8');
  const picker = readFileSync(new URL('../src/components/layout/LanguagePicker.tsx', import.meta.url), 'utf8');
  const form = readFileSync(new URL('../src/components/affiliate/AffiliateApplyForm.tsx', import.meta.url), 'utf8');
  assert.match(footer, /AFFILIATE_LINK_LABEL/);
  assert.match(picker, /affiliateFromPath/);
  assert.match(picker, /AFFILIATE_PATH\[code\]/);
  assert.match(form, /scrollIntoView/);
  assert.match(form, /mailto:\$\{AFFILIATE_CONTACT_EMAIL\}/);
  assert.match(form, /readAffiliateUtmFromSearch/);
  assert.match(form, /utm_source/);
  assert.match(form, /affiliate_application_submitted/);
  assert.equal(AFFILIATE_LINK_LABEL.vi, 'Đối tác Affiliate');
  assert.equal(AFFILIATE_LINK_LABEL.en, 'Affiliate');
  assert.equal(AFFILIATE_LINK_LABEL.es, 'Afiliados');
});

test('channel URLs are accepted only when URL parsing reports http or https', () => {
  assert.equal(isHttpUrl('https://example.com/channel'), true);
  assert.equal(isHttpUrl('http://example.com/channel'), true);
  assert.equal(isHttpUrl('javascript:alert(1)'), false);
  assert.equal(isHttpUrl('ftp://example.com/file'), false);
  assert.equal(isHttpUrl('example.com'), false);
  assert.equal(isHttpUrl('https://'), false);
  assert.equal(isHttpUrl('https://evil.example/?next=https://ok.example'), true);
});

test('affiliate application validation rejects bad input and treats a filled honeypot as ignored', () => {
  const missingName = parseAffiliateApplication({ ...VALID, name: '  ' });
  assert.equal(missingName.ok, false);
  if (!missingName.ok) assert.equal(missingName.field, 'name');

  const badEmail = parseAffiliateApplication({ ...VALID, email: 'not-an-email' });
  assert.equal(badEmail.ok, false);
  if (!badEmail.ok) assert.equal(badEmail.field, 'email');

  const badUrl = parseAffiliateApplication({ ...VALID, channelUrl: 'javascript:alert(1)' });
  assert.equal(badUrl.ok, false);
  if (!badUrl.ok) assert.equal(badUrl.field, 'channelUrl');

  const badPlatform = parseAffiliateApplication({ ...VALID, platform: 'linkedin' });
  assert.equal(badPlatform.ok, false);

  const honeypot = parseAffiliateApplication({ ...VALID, company: 'Spam LLC' });
  assert.equal(honeypot.ok, true);
  if (honeypot.ok) assert.equal('honeypot' in honeypot, true);

  const ok = parseAffiliateApplication(VALID);
  assert.equal(ok.ok, true);
  if (ok.ok && !('honeypot' in ok)) {
    assert.equal(ok.application.email, 'lan@example.com');
    assert.equal(ok.application.platform, 'threads');
    assert.equal(ok.application.utm_source, undefined);
  }

  const withUtm = parseAffiliateApplication({
    ...VALID,
    utm_source: ' threads ',
    utm_medium: 'social',
    utm_campaign: 'creator-directory',
  });
  assert.equal(withUtm.ok, true);
  if (withUtm.ok && !('honeypot' in withUtm)) {
    assert.equal(withUtm.application.utm_source, 'threads');
    assert.equal(withUtm.application.utm_medium, 'social');
    assert.equal(withUtm.application.utm_campaign, 'creator-directory');
  }

  const tooLong = parseAffiliateApplication({ ...VALID, utm_campaign: 'x'.repeat(101) });
  assert.equal(tooLong.ok, false);
  if (!tooLong.ok) assert.equal(tooLong.field, 'utm_campaign');

  const fromSearch = readAffiliateUtmFromSearch(
    '?utm_source=threads&utm_medium=social&utm_campaign=launch&utm_content=ignored'
  );
  assert.deepEqual(fromSearch, {
    utm_source: 'threads',
    utm_medium: 'social',
    utm_campaign: 'launch',
  });
  assert.deepEqual(readAffiliateUtmFromSearch('?utm_source=' + 'y'.repeat(101)), {});
});

test('POST /api/affiliate-apply validates, logs, and returns the matching status', async () => {
  const logs: string[] = [];
  const originalInfo = console.info;
  console.info = (message?: unknown) => {
    logs.push(String(message));
  };

  try {
    const invalid = await POST(jsonRequest({ ...VALID, email: 'bad' }));
    assert.equal(invalid.status, 400);

    const honeypot = await POST(jsonRequest({ ...VALID, company: 'bot' }));
    assert.equal(honeypot.status, 200);
    assert.equal(logs.some((line) => line.includes('affiliate_application_honeypot')), true);
    assert.equal(logs.some((line) => line.includes('lan@example.com')), false);

    logs.length = 0;
    const created = await POST(jsonRequest(VALID));
    assert.equal(created.status, 201);
    const payload = (await created.json()) as { ok?: boolean };
    assert.equal(payload.ok, true);
    const logged = logs.find((line) => line.includes('"event":"affiliate_application"'));
    assert.ok(logged);
    assert.equal(logged.includes('lan@example.com'), true);
    assert.equal(logged.includes(AFFILIATE_CONTACT_EMAIL), true);

    logs.length = 0;
    const createdWithUtm = await POST(
      jsonRequest({
        ...VALID,
        utm_source: 'threads',
        utm_medium: 'social',
        utm_campaign: 'creator-directory',
      })
    );
    assert.equal(createdWithUtm.status, 201);
    const loggedUtm = logs.find((line) => line.includes('"event":"affiliate_application"'));
    assert.ok(loggedUtm);
    assert.equal(loggedUtm.includes('"utm_source":"threads"'), true);
    assert.equal(loggedUtm.includes('"utm_medium":"social"'), true);
    assert.equal(loggedUtm.includes('"utm_campaign":"creator-directory"'), true);

    const overlongUtm = await POST(jsonRequest({ ...VALID, utm_source: 'z'.repeat(101) }));
    assert.equal(overlongUtm.status, 400);

    const wrongType = await handleAffiliateApplyRequest(jsonRequest(VALID, 'text/plain'));
    assert.equal(wrongType.status, 415);
  } finally {
    console.info = originalInfo;
  }
});
