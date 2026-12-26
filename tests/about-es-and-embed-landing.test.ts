import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import sitemap from '../src/app/sitemap';
import { ABOUT_ALTERNATES, ABOUT_COPY, ABOUT_PATH, aboutFromPath, aboutPath, aboutStructuredData } from '../src/lib/about-content';
import { editorialDisclosureCopy, editorialDisclosureLinks } from '../src/lib/editorial-disclosure';
import {
  EMBED_LANDING_ALTERNATES,
  EMBED_LANDING_COPY,
  EMBED_LANDING_PATH,
  embedLandingFromPath,
  embedLandingPath,
} from '../src/lib/embed-landing-content';
import { intlLanguageFromPath } from '../src/lib/intl-languages';
import { LEGAL_COMPANY } from '../src/lib/legal-company';
import { getRouteLocale, languageSwitchHref } from '../src/lib/route-locale';
import { createPageMetadata } from '../src/lib/seo';

test('Spanish about keeps the published company facts and the team byline', () => {
  const copy = ABOUT_COPY.es;
  const company = copy.company.join('\n');
  assert.match(company, new RegExp(LEGAL_COMPANY.legalNameEn));
  assert.match(company, new RegExp(LEGAL_COMPANY.taxId));
  assert.match(company, new RegExp(LEGAL_COMPANY.addressEn.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
  assert.match(copy.editorial.join('\n'), /El equipo de Nutree/);
  assert.equal(copy.h1, 'Sobre Nutree');
  assert.equal(aboutPath('es'), '/es/about');
  assert.equal(aboutFromPath('/es/about'), 'es');
  assert.equal(intlLanguageFromPath('/es/about'), 'es');
  assert.equal(languageSwitchHref('/es/about', 'vi'), '/about');
  assert.equal(languageSwitchHref('/es/about', 'en'), '/en/about');
});

test('about pages share hreflang across Vietnamese, English and Spanish', () => {
  assert.equal(ABOUT_ALTERNATES.es, ABOUT_PATH.es);
  const entries = sitemap();
  const vi = entries.find((entry) => new URL(entry.url).pathname === ABOUT_PATH.vi);
  const en = entries.find((entry) => new URL(entry.url).pathname === ABOUT_PATH.en);
  const es = entries.find((entry) => new URL(entry.url).pathname === ABOUT_PATH.es);
  assert.ok(vi && en && es);
  assert.equal(es.alternates?.languages?.vi, `https://nutreeai.com${ABOUT_PATH.vi}`);
  assert.equal(es.alternates?.languages?.en, `https://nutreeai.com${ABOUT_PATH.en}`);
  assert.equal(vi.alternates?.languages?.es, `https://nutreeai.com${ABOUT_PATH.es}`);
  const graph = aboutStructuredData('es')['@graph'] as Array<Record<string, unknown>>;
  const page = graph.find((node) => node['@type'] === 'AboutPage');
  assert.equal(page?.url, 'https://nutreeai.com/es/about');
  assert.equal(page?.inLanguage, 'es');
  const meta = createPageMetadata({
    title: ABOUT_COPY.es.metaTitle,
    description: ABOUT_COPY.es.metaDescription,
    path: ABOUT_PATH.es,
    languages: ABOUT_ALTERNATES,
  });
  assert.equal(meta.alternates?.canonical, ABOUT_PATH.es);
  assert.equal(meta.robots, undefined);
});

test('Spanish about page source links to the editorial policy and research', () => {
  const source = readFileSync(new URL('../src/components/about/AboutPage.tsx', import.meta.url), 'utf8');
  assert.match(source, /EDITORIAL_PATH/);
  assert.match(source, /pageFamilyPath\('research'/);
  const page = readFileSync(new URL('../src/app/(es)/es/about/page.tsx', import.meta.url), 'utf8');
  assert.match(page, /ABOUT_PATH\.es/);
  assert.match(page, /language="es"/);
});

test('embed landing routes are indexable, self-canonical, and paired by hreflang', () => {
  assert.equal(embedLandingPath('vi'), '/embed');
  assert.equal(embedLandingPath('en'), '/en/embed');
  assert.equal(embedLandingPath('es'), '/es/embed');
  assert.equal(embedLandingPath('fr'), '/en/embed');
  assert.equal(embedLandingFromPath('/embed'), 'vi');
  assert.equal(embedLandingFromPath('/en/embed'), 'en');
  assert.equal(embedLandingFromPath('/es/embed'), 'es');
  assert.equal(embedLandingFromPath('/embed/tdee'), undefined);
  assert.equal(getRouteLocale('/embed'), 'vi');
  assert.equal(getRouteLocale('/en/embed'), 'en');
  assert.equal(intlLanguageFromPath('/es/embed'), 'es');
  assert.equal(languageSwitchHref('/embed', 'en'), '/en/embed');
  assert.equal(languageSwitchHref('/es/embed', 'vi'), '/embed');

  const entries = sitemap();
  for (const language of ['vi', 'en', 'es'] as const) {
    const path = EMBED_LANDING_PATH[language];
    const entry = entries.find((item) => new URL(item.url).pathname === path);
    assert.ok(entry, path);
    assert.equal(entry.alternates?.languages?.vi, `https://nutreeai.com${EMBED_LANDING_PATH.vi}`);
    assert.equal(entry.alternates?.languages?.en, `https://nutreeai.com${EMBED_LANDING_PATH.en}`);
    assert.equal(entry.alternates?.languages?.es, `https://nutreeai.com${EMBED_LANDING_PATH.es}`);
    const meta = createPageMetadata({
      title: EMBED_LANDING_COPY[language].metaTitle,
      description: EMBED_LANDING_COPY[language].metaDescription,
      path,
      languages: EMBED_LANDING_ALTERNATES,
    });
    assert.equal(meta.alternates?.canonical, path);
    assert.equal(meta.robots, undefined);
    assert.doesNotMatch(EMBED_LANDING_COPY[language].intro, /\bfree\b|\bgratis\b|miễn phí/i);
    assert.doesNotMatch(EMBED_LANDING_COPY[language].h1, /\bfree\b|\bgratis\b|miễn phí/i);
  }
});

test('embed landing page uses a brand-only nofollow credit and live widget previews', () => {
  const source = readFileSync(new URL('../src/components/tools/EmbedLandingPage.tsx', import.meta.url), 'utf8');
  assert.match(source, /rel="nofollow noopener noreferrer"/);
  assert.match(source, />\s*Nutree\s*</);
  assert.match(source, /\/embed\/\$\{tool\}/);
  assert.match(source, /buildEmbedSnippet/);
  const urls = source.match(/https?:\/\/[^\s"'`<>]+/g) ?? [];
  for (const match of urls) {
    assert.notEqual(new URL(match).hostname, 'quiz.nutreeai.com', match);
  }
});

test('calculator and blog templates carry the team disclosure without changing headings', () => {
  const shell = readFileSync(new URL('../src/components/tools/CalculatorPageShell.tsx', import.meta.url), 'utf8');
  const tdee = readFileSync(new URL('../src/components/tools/TdeeCalculatorPage.tsx', import.meta.url), 'utf8');
  const blog = readFileSync(new URL('../src/components/blog/blog-routes.tsx', import.meta.url), 'utf8');
  assert.match(shell, /<EditorialDisclosure language=\{language\} \/>/);
  assert.match(tdee, /<EditorialDisclosure language=\{language\} \/>/);
  assert.match(blog, /<EditorialDisclosure language=\{locale\}/);
  assert.match(shell, /\{copy\.h1\}/);
  assert.equal(editorialDisclosureCopy('vi').byline, 'Đội ngũ Nutree');
  assert.equal(editorialDisclosureCopy('en').byline, 'The Nutree team');
  assert.equal(editorialDisclosureCopy('es').byline, 'El equipo de Nutree');
  assert.equal(editorialDisclosureCopy('fr').byline, 'The Nutree team');
  assert.equal(editorialDisclosureCopy('ar').byline, 'فريق Nutree');
  assert.equal(editorialDisclosureCopy('ja').byline, 'Nutreeチーム');
  assert.equal(editorialDisclosureCopy('ko').byline, 'Nutree 팀');
  assert.equal(editorialDisclosureCopy('ru').byline, 'команда Nutree');
  assert.notEqual(editorialDisclosureCopy('ar').before, editorialDisclosureCopy('en').before);
  assert.notEqual(editorialDisclosureCopy('ja').before, editorialDisclosureCopy('en').before);
  assert.notEqual(editorialDisclosureCopy('ko').before, editorialDisclosureCopy('en').before);
  assert.notEqual(editorialDisclosureCopy('ru').before, editorialDisclosureCopy('en').before);
  assert.equal(editorialDisclosureLinks('vi').editorial, '/chinh-sach-bien-tap');
  assert.equal(editorialDisclosureLinks('en').editorial, '/en/editorial-policy');
  assert.equal(editorialDisclosureLinks('es').editorial, '/es/politica-editorial');
  assert.equal(editorialDisclosureLinks('es').research, '/es/research');
  assert.equal(editorialDisclosureLinks('fr').editorial, '/en/editorial-policy');
  assert.equal(editorialDisclosureLinks('fr').research, '/en/research');
  assert.equal(editorialDisclosureLinks('ar').editorial, '/en/editorial-policy');
  assert.equal(editorialDisclosureLinks('ar').research, '/ar/research');
  assert.equal(editorialDisclosureLinks('ja').research, '/ja/research');
  assert.equal(editorialDisclosureLinks('ko').research, '/ko/research');
  assert.equal(editorialDisclosureLinks('ru').research, '/ru/research');
});
