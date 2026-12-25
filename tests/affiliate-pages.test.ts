import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import sitemap from '../src/app/sitemap';
import { POST } from '../src/app/api/affiliate-apply/route';
import { AffiliatePage } from '../src/components/affiliate/AffiliatePage';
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
  AFFILIATE_EXAMPLE_HUNDRED_COMMISSION,
  AFFILIATE_EXAMPLE_ONE_COMMISSION,
  AFFILIATE_EXAMPLE_PLAN_PRICE,
  AFFILIATE_EXAMPLE_PLAN_PRICE_VND,
  AFFILIATE_EXAMPLE_PRICE_USD,
  AFFILIATE_EXAMPLE_TEN_COMMISSION,
  formatAffiliateUsd,
  AFFILIATE_LANGUAGES,
  AFFILIATE_LINK_LABEL,
  AFFILIATE_PATH,
  affiliateFromPath,
  affiliatePath,
  affiliateStructuredData,
} from '../src/lib/affiliate-content';
import { intlLanguageFromPath } from '../src/lib/intl-languages';
import { NOINDEX_LOCALES } from '../src/lib/noindex-locales';
import { PAY_AMOUNTS } from '../src/lib/pay-bank';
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

function hostnameOf(value: string): string | undefined {
  try {
    return new URL(value).hostname;
  } catch {
    return undefined;
  }
}

test('affiliate routes are indexable, self-canonical, and paired by hreflang', () => {
  assert.equal(affiliatePath('vi'), '/affiliate');
  assert.equal(affiliatePath('en'), '/en/affiliate');
  assert.equal(affiliatePath('es'), '/es/affiliate');
  assert.equal(affiliatePath('id'), '/id/affiliate');
  assert.equal(affiliatePath('th'), '/th/affiliate');
  assert.equal(affiliatePath('fr'), '/en/affiliate');
  assert.equal(affiliateFromPath('/affiliate'), 'vi');
  assert.equal(affiliateFromPath('/en/affiliate'), 'en');
  assert.equal(affiliateFromPath('/es/affiliate'), 'es');
  assert.equal(affiliateFromPath('/id/affiliate'), 'id');
  assert.equal(affiliateFromPath('/th/affiliate'), 'th');
  assert.equal(affiliateFromPath('/fr/affiliate'), undefined);
  assert.equal(getRouteLocale('/affiliate'), 'vi');
  assert.equal(getRouteLocale('/en/affiliate'), 'en');
  assert.equal(intlLanguageFromPath('/es/affiliate'), 'es');
  assert.equal(intlLanguageFromPath('/id/affiliate'), 'id');
  assert.equal(intlLanguageFromPath('/th/affiliate'), 'th');
  assert.equal(intlLanguageFromPath('/fr/affiliate'), undefined);
  assert.equal(intlLanguageFromPath('/ja/affiliate'), undefined);
  assert.equal(languageSwitchHref('/affiliate', 'en'), '/en/affiliate');
  assert.equal(languageSwitchHref('/en/affiliate', 'vi'), '/affiliate');
  assert.equal(languageSwitchHref('/es/affiliate', 'vi'), '/affiliate');
  assert.equal(languageSwitchHref('/es/affiliate', 'en'), '/en/affiliate');
  assert.equal(languageSwitchHref('/id/affiliate', 'vi'), '/affiliate');
  assert.equal(languageSwitchHref('/id/affiliate', 'en'), '/en/affiliate');
  assert.equal(languageSwitchHref('/th/affiliate', 'vi'), '/affiliate');
  assert.equal(languageSwitchHref('/th/affiliate', 'en'), '/en/affiliate');
  assert.equal(AFFILIATE_ALTERNATES['x-default'], AFFILIATE_PATH.en);

  const entries = sitemap();
  for (const language of AFFILIATE_LANGUAGES) {
    const path = AFFILIATE_PATH[language];
    const entry = entries.find((item) => new URL(item.url).pathname === path);
    assert.ok(entry, path);
    for (const alternate of AFFILIATE_LANGUAGES) {
      assert.equal(entry.alternates?.languages?.[alternate], `https://nutreeai.com${AFFILIATE_PATH[alternate]}`);
    }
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
    const languages = meta.alternates?.languages as Record<string, string> | undefined;
    assert.equal(languages?.vi, AFFILIATE_PATH.vi);
    assert.equal(languages?.en, AFFILIATE_PATH.en);
    assert.equal(languages?.es, AFFILIATE_PATH.es);
    assert.equal(languages?.id, AFFILIATE_PATH.id);
    assert.equal(languages?.th, AFFILIATE_PATH.th);
    assert.equal(languages?.['x-default'], AFFILIATE_PATH.en);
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
  for (const locale of ['fr', 'ja', 'ko', 'ms', 'ru'] as const) {
    assert.equal(
      entries.some((item) => new URL(item.url).pathname === `/${locale}/affiliate`),
      false,
      locale
    );
  }
});

test('five affiliate locales render the commission visual with 30%', () => {
  const exampleLabels = {
    vi: 'Ví dụ minh hoạ',
    en: 'Illustrative example',
    es: 'Ejemplo ilustrativo',
    id: 'Contoh ilustratif',
    th: 'ตัวอย่างประกอบ',
  } as const;

  assert.equal(AFFILIATE_EXAMPLE_PLAN_PRICE_VND, PAY_AMOUNTS.yearly);
  assert.equal(PAY_AMOUNTS.yearly, 899_000);
  assert.equal(AFFILIATE_EXAMPLE_PRICE_USD, 29);
  assert.equal(formatAffiliateUsd(8.7, 'en'), '$8.70');
  assert.equal(formatAffiliateUsd(87, 'en'), '$87');

  for (const language of AFFILIATE_LANGUAGES) {
    const html = renderToStaticMarkup(createElement(AffiliatePage, { language }));
    const copy = AFFILIATE_COPY[language];
    assert.equal(html.includes('id="how-commission-works"'), true, `${language} heading id`);
    assert.equal(html.includes(copy.commissionTitle), true, `${language} heading`);
    assert.equal(html.includes('30%'), true, `${language} 30%`);
    assert.equal(html.includes(exampleLabels[language]), true, `${language} example label`);
    assert.equal(html.includes(copy.exampleLead), true, `${language} example lead`);
    assert.equal(html.includes(copy.exampleOne), true, `${language} one commission`);
    assert.equal(html.includes(copy.exampleTen), true, `${language} ten commission`);
    assert.equal(html.includes(copy.exampleHundred), true, `${language} hundred commission`);
    assert.equal(html.includes(copy.exampleDisclaimer), true, `${language} disclaimer`);
    for (const step of copy.commissionSteps) {
      assert.equal(html.includes(step), true, `${language} step`);
    }
  }

  const viHtml = renderToStaticMarkup(createElement(AffiliatePage, { language: 'vi' }));
  assert.equal(viHtml.includes('269.700đ'), true);
  assert.equal(viHtml.includes(AFFILIATE_EXAMPLE_PLAN_PRICE), true);
  assert.equal(viHtml.includes(AFFILIATE_EXAMPLE_ONE_COMMISSION), true);
  assert.equal(viHtml.includes(AFFILIATE_EXAMPLE_TEN_COMMISSION), true);
  assert.equal(viHtml.includes(AFFILIATE_EXAMPLE_HUNDRED_COMMISSION), true);
  assert.equal(AFFILIATE_EXAMPLE_ONE_COMMISSION, '269.700đ');
});

test('non-Vietnamese pages show the illustrative USD commission example', () => {
  for (const language of ['en', 'es', 'id', 'th'] as const) {
    const html = renderToStaticMarkup(createElement(AffiliatePage, { language }));
    const copy = AFFILIATE_COPY[language];
    const one = formatAffiliateUsd(8.7, language);
    const ten = formatAffiliateUsd(87, language);
    const hundred = formatAffiliateUsd(870, language);
    assert.equal(copy.exampleLead.includes('USD'), true, `${language} example lead mentions USD`);
    assert.equal(copy.exampleLead.includes('VND'), false, `${language} example lead still mentions VND`);
    assert.equal(copy.exampleLead.includes('Vietnam'), false, `${language} example lead still mentions Vietnam`);
    assert.equal(html.includes(one), true, `${language} missing ${one}`);
    assert.equal(html.includes(ten), true, `${language} missing ${ten}`);
    assert.equal(html.includes(hundred), true, `${language} missing ${hundred}`);
    assert.equal(html.includes('899.000'), false, `${language} still shows the VND plan price`);
    assert.equal(html.includes('269.700'), false, `${language} still shows the VND commission`);
  }

  const enHtml = renderToStaticMarkup(createElement(AffiliatePage, { language: 'en' }));
  assert.equal(enHtml.includes('$8.70'), true);
  assert.equal(enHtml.includes('$87'), true);
  assert.equal(enHtml.includes('$870'), true);
  assert.equal(enHtml.includes('USD'), true);
});

test('affiliate copy states the 30% recurring commission in every locale', () => {
  const required: Record<(typeof AFFILIATE_LANGUAGES)[number], string[]> = {
    vi: ['30%', '30% doanh thu định kỳ (recurring rev-share)'],
    en: ['30%', '30% recurring revenue share'],
    es: ['30%', '30% de comisión recurrente', '30% de ingresos recurrentes'],
    id: ['30%', 'bagi hasil 30% berulang'],
    th: ['30%', 'ส่วนแบ่งรายได้ต่อเนื่อง 30%'],
  };

  for (const language of AFFILIATE_LANGUAGES) {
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
    assert.equal(copy.commissionSteps[2].includes('30%'), true, `${language} commission step`);
  }
});

test('affiliate copy stays commission-only, with no quiz links or invented payout figures', () => {
  const sources = [
    '../src/lib/affiliate-content.ts',
    '../src/components/affiliate/AffiliatePage.tsx',
    '../src/components/affiliate/AffiliateCommissionVisual.tsx',
    '../src/components/affiliate/AffiliateApplyForm.tsx',
    '../src/app/(vi-static)/affiliate/page.tsx',
    '../src/app/(en)/en/affiliate/page.tsx',
    '../src/app/(es)/es/affiliate/page.tsx',
    '../src/app/(intl)/[lang]/affiliate/page.tsx',
  ];
  for (const file of sources) {
    const source = readFileSync(new URL(file, import.meta.url), 'utf8');
    const urls = source.match(/https?:\/\/[^\s"'`<>]+/g) ?? [];
    for (const match of urls) {
      assert.notEqual(hostnameOf(match), 'quiz.nutreeai.com', `${file} ${match}`);
    }
  }

  for (const language of AFFILIATE_LANGUAGES) {
    const copy = AFFILIATE_COPY[language];
    const blob = JSON.stringify(copy);
    const percents = blob.match(/\d+\s*%/g) ?? [];
    assert.equal(percents.length > 0, true, `${language} missing percent`);
    for (const percent of percents) {
      assert.equal(percent.replace(/\s+/g, ''), '30%', `${language} unexpected percent ${percent}`);
    }
    if (language === 'vi') {
      assert.equal(/\$\d+/.test(blob), false, 'vi invented dollar amount');
      assert.equal(copy.exampleLead.includes(AFFILIATE_EXAMPLE_PLAN_PRICE), true, 'vi cites plan price');
    } else {
      assert.equal(copy.exampleLead.includes('USD'), true, `${language} cites USD`);
    }
    assert.equal(copy.faq.length >= 4 && copy.faq.length <= 6, true);
    assert.match(copy.intro, /hoa hồng|commission|comisión|komisi|ค่าคอมมิชชัน/i);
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
  assert.match(form, /utm_content/);
  assert.match(form, /affiliate_application_submitted/);
  assert.equal(AFFILIATE_LINK_LABEL.vi, 'Đối tác Affiliate');
  assert.equal(AFFILIATE_LINK_LABEL.en, 'Affiliate');
  assert.equal(AFFILIATE_LINK_LABEL.es, 'Afiliados');
  assert.equal(AFFILIATE_LINK_LABEL.id, 'Afiliasi');
  assert.equal(AFFILIATE_LINK_LABEL.th, 'แอฟฟิลิเอต');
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

  const indonesian = parseAffiliateApplication({ ...VALID, market: 'id', locale: 'id' });
  assert.equal(indonesian.ok, true);
  if (indonesian.ok && !('honeypot' in indonesian)) {
    assert.equal(indonesian.application.market, 'id');
    assert.equal(indonesian.application.locale, 'id');
  }

  const thai = parseAffiliateApplication({ ...VALID, market: 'th', locale: 'th' });
  assert.equal(thai.ok, true);
  if (thai.ok && !('honeypot' in thai)) {
    assert.equal(thai.application.market, 'th');
    assert.equal(thai.application.locale, 'th');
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
    '?utm_source=threads&utm_medium=social&utm_campaign=launch&utm_content=lan-creator'
  );
  assert.deepEqual(fromSearch, {
    utm_source: 'threads',
    utm_medium: 'social',
    utm_campaign: 'launch',
    utm_content: 'lan-creator',
  });
  assert.deepEqual(readAffiliateUtmFromSearch('?utm_source=' + 'y'.repeat(101)), {});

  const withContent = parseAffiliateApplication({
    ...VALID,
    utm_source: 'outreach_email',
    utm_content: ' lan-creator ',
  });
  assert.equal(withContent.ok, true);
  if (withContent.ok && !('honeypot' in withContent)) {
    assert.equal(withContent.application.utm_content, 'lan-creator');
  }

  const tooLongContent = parseAffiliateApplication({ ...VALID, utm_content: 'x'.repeat(101) });
  assert.equal(tooLongContent.ok, false);
  if (!tooLongContent.ok) assert.equal(tooLongContent.field, 'utm_content');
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
    const createdId = await POST(jsonRequest({ ...VALID, market: 'id', locale: 'id' }));
    assert.equal(createdId.status, 201);
    const loggedId = logs.find((line) => line.includes('"event":"affiliate_application"'));
    assert.ok(loggedId);
    assert.equal(loggedId.includes('"market":"id"'), true);
    assert.equal(loggedId.includes('"locale":"id"'), true);

    logs.length = 0;
    const createdTh = await POST(jsonRequest({ ...VALID, market: 'th', locale: 'th' }));
    assert.equal(createdTh.status, 201);
    const loggedTh = logs.find((line) => line.includes('"event":"affiliate_application"'));
    assert.ok(loggedTh);
    assert.equal(loggedTh.includes('"market":"th"'), true);
    assert.equal(loggedTh.includes('"locale":"th"'), true);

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

    logs.length = 0;
    const createdWithContent = await POST(
      jsonRequest({
        ...VALID,
        utm_source: 'outreach_email',
        utm_content: 'lan-creator',
      })
    );
    assert.equal(createdWithContent.status, 201);
    const loggedContent = logs.find((line) => line.includes('"event":"affiliate_application"'));
    assert.ok(loggedContent);
    assert.equal(loggedContent.includes('"utm_content":"lan-creator"'), true);

    const overlongUtm = await POST(jsonRequest({ ...VALID, utm_source: 'z'.repeat(101) }));
    assert.equal(overlongUtm.status, 400);
    const overlongContent = await POST(jsonRequest({ ...VALID, utm_content: 'z'.repeat(101) }));
    assert.equal(overlongContent.status, 400);

    const wrongType = await handleAffiliateApplyRequest(jsonRequest(VALID, 'text/plain'));
    assert.equal(wrongType.status, 415);
  } finally {
    console.info = originalInfo;
  }
});
