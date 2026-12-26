import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { createElement, isValidElement, type ReactElement, type ReactNode } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { ProteinCalculatorPage } from '../src/components/tools/ProteinCalculatorPage';
import { ProteinReferenceTable, showsProteinReferenceTable } from '../src/components/tools/ProteinReferenceTable';
import { getPostBySlug } from '../src/lib/blog';
import { PROTEIN_EN } from '../src/lib/calculators/protein/en';
import { PROTEIN_ES } from '../src/lib/calculators/protein/es';
import { PROTEIN_FR } from '../src/lib/calculators/protein/fr';
import { PROTEIN_ID } from '../src/lib/calculators/protein/id';
import { PROTEIN_MS } from '../src/lib/calculators/protein/ms';
import { PROTEIN_RU } from '../src/lib/calculators/protein/ru';
import { PROTEIN_TH } from '../src/lib/calculators/protein/th';
import { PROTEIN_VI } from '../src/lib/calculators/protein/vi';
import { calculateProtein, poundsToKg, PROTEIN_PER_KG } from '../src/lib/protein';
import { PROTEIN_ARTICLE } from '../src/lib/protein-content';
import { gramsPerPound, proteinReferenceRows } from '../src/lib/protein-reference';
import { hrefsFromHtml } from './quiz-link';

const BANNED = /\b(free|gratis|miễn phí|percuma)\b|ฟรี|бесплатн/i;

function htmlHasQuizHost(html: string): boolean {
  return hrefsFromHtml(html).some((href) => {
    try {
      return new URL(href, 'https://nutreeai.com').hostname === 'quiz.nutreeai.com';
    } catch {
      return false;
    }
  });
}

function flatten(node: ReactNode): ReactNode[] {
  if (node == null || typeof node === 'boolean') return [];
  if (Array.isArray(node)) return node.flatMap(flatten);
  return [node];
}

function childNodes(node: ReactNode): ReactNode[] {
  if (!isValidElement(node)) return flatten(node);
  return flatten((node as ReactElement<{ children?: ReactNode }>).props.children);
}

function childElements(node: ReactNode): ReactElement<{ children?: ReactNode; id?: string; className?: string }>[] {
  return childNodes(node).filter(isValidElement) as ReactElement<{
    children?: ReactNode;
    id?: string;
    className?: string;
  }>[];
}

function textContent(node: ReactNode): string {
  if (node == null || typeof node === 'boolean') return '';
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(textContent).join('');
  if (isValidElement(node)) return textContent((node as ReactElement<{ children?: ReactNode }>).props.children);
  return '';
}

function findFirst(
  node: ReactNode,
  type: string,
): ReactElement<{ children?: ReactNode; id?: string; className?: string }> | undefined {
  if (isValidElement(node) && node.type === type) {
    return node as ReactElement<{ children?: ReactNode; id?: string; className?: string }>;
  }
  for (const child of childElements(node)) {
    const found = findFirst(child, type);
    if (found) return found;
  }
  return undefined;
}

test('general adults get the WHO/FAO/UNU safe level of 0.83 g/kg', () => {
  const result = calculateProtein({ weightKg: 60, profile: 'general' });
  assert.ok(result);
  assert.equal(result.perKgLow, 0.83);
  assert.equal(result.gramsLow, 50); // 49.8
  assert.equal(result.gramsHigh, 50);
  assert.equal(result.perMeal, null);
});

test('adults over 65 get 1.0 to 1.2 g/kg (PROT-AGE)', () => {
  const result = calculateProtein({ weightKg: 70, profile: 'older' });
  assert.equal(result?.gramsLow, 70);
  assert.equal(result?.gramsHigh, 84);
  assert.equal(result?.perMeal, null);
});

test('people who exercise get 1.4 to 2.0 g/kg and a 0.25 g/kg meal dose (ISSN)', () => {
  const result = calculateProtein({ weightKg: 70, profile: 'active' });
  assert.equal(result?.gramsLow, 98);
  assert.equal(result?.gramsHigh, 140);
  assert.equal(result?.perMeal, 18); // 17.5 rounds to 18
});

test('no result outside 35 to 250 kg, or for a missing weight', () => {
  assert.equal(calculateProtein({ weightKg: 34, profile: 'active' }), null);
  assert.equal(calculateProtein({ weightKg: 251, profile: 'active' }), null);
  assert.equal(calculateProtein({ weightKg: Number.NaN, profile: 'general' }), null);
  assert.equal(calculateProtein({ weightKg: 0, profile: 'general' }), null);
});

test('pounds convert to kilograms', () => {
  assert.ok(Math.abs(poundsToKg(150) - 68.0388555) < 1e-6);
  assert.equal(calculateProtein({ weightKg: poundsToKg(154), profile: 'active' })?.gramsLow, 98);
});

test('the English reference table uses the calculator’s rounded grams and g/lb figures', () => {
  const rows = proteinReferenceRows();
  assert.deepEqual(
    rows.map((row) => row.weightKg),
    [50, 60, 70, 80, 90, 100],
  );
  assert.deepEqual(rows[0], { weightKg: 50, general: '42 g', older: '50–60 g', active: '70–100 g' });
  assert.deepEqual(rows[2], { weightKg: 70, general: '58 g', older: '70–84 g', active: '98–140 g' });
  assert.deepEqual(rows[5], { weightKg: 100, general: '83 g', older: '100–120 g', active: '140–200 g' });
  for (const row of rows) {
    for (const profile of ['general', 'older', 'active'] as const) {
      const result = calculateProtein({ weightKg: row.weightKg, profile });
      assert.ok(result, `${row.weightKg} ${profile}`);
      const label = result.gramsLow === result.gramsHigh ? `${result.gramsLow} g` : `${result.gramsLow}–${result.gramsHigh} g`;
      assert.equal(row[profile], label);
    }
  }
  assert.equal(gramsPerPound(PROTEIN_PER_KG.general.low), 0.38);
  assert.equal(gramsPerPound(PROTEIN_PER_KG.older.low), 0.45);
  assert.equal(gramsPerPound(PROTEIN_PER_KG.older.high), 0.54);
  assert.equal(gramsPerPound(PROTEIN_PER_KG.active.low), 0.64);
  assert.equal(gramsPerPound(PROTEIN_PER_KG.active.high), 0.91);
});

test('the English protein page links the weight-loss protein guide once and keeps its FAQ', () => {
  assert.match(
    PROTEIN_EN.how.paragraphs.join('\n'),
    /\[how much protein per day to lose weight\]\(\/en\/blog\/how-much-protein-per-day-to-lose-weight\)/,
  );
  assert.equal(
    (PROTEIN_EN.how.paragraphs.join('\n').match(/\/en\/blog\/how-much-protein-per-day-to-lose-weight/g) ?? []).length,
    1,
  );
  assert.equal(PROTEIN_EN.faq.length, 5);
  assert.equal(PROTEIN_EN.metaTitle, 'Protein calculator: daily protein by body weight | Nutree');
  assert.equal(PROTEIN_EN.h1, 'Protein calculator');
  const page = readFileSync(new URL('../src/components/tools/ProteinCalculatorPage.tsx', import.meta.url), 'utf8');
  assert.match(page, /ProteinReferenceTable/);
  assert.match(page, /showsProteinReferenceTable/);
});

test('the Spanish protein title and H1 stay unchanged, and the description stays within 155 characters', () => {
  assert.equal(PROTEIN_ES.metaTitle, 'Calculadora de proteínas: cuánta proteína al día | Nutree');
  assert.equal(PROTEIN_ES.h1, 'Calculadora de proteínas');
  assert.equal(
    PROTEIN_ES.metaDescription,
    'Calcula tu proteína diaria en g/kg según tu peso y grupo, con una tabla de referencia de 50 a 100 kg para adulto, 65 años o más y entrenamiento.',
  );
  assert.ok([...PROTEIN_ES.metaDescription].length <= 155);
  assert.doesNotMatch(PROTEIN_ES.metaDescription, /\b(gratis|gratuito|free)\b/i);
  assert.equal(PROTEIN_ES.faq.length, 6);
  assert.equal(
    PROTEIN_ES.faq.at(-1)?.question,
    '¿Cómo repartir un objetivo diario de 100–150 g de proteína entre las comidas?',
  );
  assert.match(PROTEIN_ES.faq.at(-1)?.answer ?? '', /0,25 g/);
  assert.match(PROTEIN_ES.faq.at(-1)?.answer ?? '', /20–40 g/);
  assert.match(PROTEIN_ES.faq.at(-1)?.answer ?? '', /3–4 horas/);
  assert.match(PROTEIN_ES.faq.at(-1)?.answer ?? '', /ISSN/);
});

test('the Indonesian, Malay and Thai protein titles, descriptions and H1s stay unchanged', () => {
  assert.equal(PROTEIN_ID.metaTitle, 'Kalkulator protein: protein harian per berat badan | Nutree');
  assert.equal(
    PROTEIN_ID.metaDescription,
    'Hitung protein harian dari berat badan dan kelompok Anda: dewasa, usia 65+, atau berlatih membangun otot, dengan acuan gram per kg yang bersumber jelas.',
  );
  assert.equal(PROTEIN_ID.h1, 'Kalkulator protein');
  assert.equal(PROTEIN_MS.metaTitle, 'Kalkulator protein: protein harian ikut berat badan | Nutree');
  assert.equal(
    PROTEIN_MS.metaDescription,
    'Kira protein harian daripada berat badan dan kumpulan anda: dewasa, 65 tahun ke atas, atau berlatih untuk membina otot, berdasarkan rujukan g/kg bersumber.',
  );
  assert.equal(PROTEIN_MS.h1, 'Kalkulator protein');
  assert.equal(PROTEIN_TH.metaTitle, 'คำนวณโปรตีน: โปรตีนต่อวันตามน้ำหนักตัว | Nutree');
  assert.equal(
    PROTEIN_TH.metaDescription,
    'คำนวณโปรตีนต่อวันจากน้ำหนักตัวและกลุ่มของคุณ: ผู้ใหญ่ อายุ 65 ปีขึ้นไป หรือออกกำลังกายเพื่อสร้างและรักษากล้ามเนื้อ อิงค่ากรัมต่อกิโลกรัมที่มีแหล่งอ้างอิง',
  );
  assert.equal(PROTEIN_TH.h1, 'เครื่องคำนวณโปรตีน');
});

test('localized protein tables use calculator grams for 50–100 kg and keep the English columns', () => {
  const headings = {
    en: 'Daily protein by body weight',
    es: 'Proteína diaria según el peso corporal',
    id: 'Protein harian menurut berat badan',
    ms: 'Protein harian mengikut berat badan',
    th: 'โปรตีนต่อวันตามน้ำหนักตัว',
    ru: 'Суточная норма белка по массе тела',
  } as const;
  const expectedRows = proteinReferenceRows();

  for (const language of ['en', 'es', 'id', 'ms', 'th', 'ru'] as const) {
    const tree = ProteinReferenceTable({ language });
    const h2 = findFirst(tree, 'h2');
    assert.ok(h2, `${language} h2`);
    assert.equal(h2.props.id, 'protein-by-weight');
    assert.equal(textContent(h2), headings[language]);

    const intro = childElements(tree).find((child) => child.type === 'p');
    assert.ok(intro, `${language} intro`);
    const introText = textContent(intro);
    assert.equal(introText.length > 40, true, `${language} intro`);
    if (language === 'id') {
      assert.equal(introText.includes('bukan anjuran pribadi'), true);
      assert.equal(introText.includes('resep'), false);
    }
    if (language === 'es') {
      const words = introText.trim().split(/\s+/);
      assert.ok(words.length >= 40 && words.length <= 65, `es intro has ${words.length} words`);
      assert.equal(introText.includes('0,83'), true);
      assert.equal(introText.includes('1,0–1,2'), true);
      assert.equal(introText.includes('1,4–2,0'), true);
      assert.equal(introText.includes('estimaciones de la calculadora'), true);
      assert.equal(introText.includes('prescripción médica personal'), true);
    }
    if (language === 'ru') {
      const words = introText.trim().split(/\s+/);
      assert.ok(words.length >= 40 && words.length <= 65, `ru intro has ${words.length} words`);
      assert.equal(introText.includes('0,83'), true);
      assert.equal(introText.includes('1,0–1,2'), true);
      assert.equal(introText.includes('1,4–2,0'), true);
      assert.equal(introText.includes('оценки калькулятора'), true);
    }
    const seventy = expectedRows.find((row) => row.weightKg === 70);
    assert.ok(seventy);
    const gramLabel = (label: string) =>
      language === 'ru' && label.endsWith(' g') ? `${label.slice(0, -2)} г` : label;
    assert.equal(introText.includes(gramLabel(seventy.general)), true, `${language} 70 kg general`);
    assert.equal(introText.includes(gramLabel(seventy.older)), true, `${language} 70 kg older`);
    assert.equal(introText.includes(gramLabel(seventy.active)), true, `${language} 70 kg active`);

    const table = findFirst(tree, 'table');
    assert.ok(table, `${language} table`);
    if (language === 'es') {
      const caption = findFirst(table, 'caption');
      assert.ok(caption, 'es caption');
      assert.equal(textContent(caption), 'Proteína diaria según el peso corporal y el grupo');
      const headers = childElements(findFirst(findFirst(table, 'thead')!, 'tr')!).filter((child) => child.type === 'th');
      assert.equal(textContent(headers[0]!), 'Peso');
      assert.equal(textContent(headers[1]!).startsWith('Adulto general'), true);
      assert.equal(textContent(headers[2]!).startsWith('65 años o más'), true);
      assert.equal(textContent(headers[3]!).startsWith('Entrenamiento'), true);
    }
    const headerRow = findFirst(table, 'thead');
    assert.ok(headerRow, `${language} thead`);
    const headers = childElements(findFirst(headerRow, 'tr')!).filter((child) => child.type === 'th');
    assert.equal(headers.length, 4, `${language} goal columns`);

    const body = findFirst(table, 'tbody');
    assert.ok(body, `${language} tbody`);
    const rows = childElements(body).filter((child) => child.type === 'tr');
    assert.equal(rows.length, 6, `${language} weight rows`);
    assert.deepEqual(
      rows.map((row) => textContent(childElements(row).find((child) => child.type === 'th')!)),
      ['50 kg', '60 kg', '70 kg', '80 kg', '90 kg', '100 kg'],
    );

    for (const [index, expected] of expectedRows.entries()) {
      const cells = childElements(rows[index]!).filter((child) => child.type === 'th' || child.type === 'td');
      assert.equal(textContent(cells[1]!), gramLabel(expected.general), `${language} ${expected.weightKg} general`);
      assert.equal(textContent(cells[2]!), gramLabel(expected.older), `${language} ${expected.weightKg} older`);
      assert.equal(textContent(cells[3]!), gramLabel(expected.active), `${language} ${expected.weightKg} active`);
      for (const profile of ['general', 'older', 'active'] as const) {
        const result = calculateProtein({ weightKg: expected.weightKg, profile });
        assert.ok(result, `${expected.weightKg} ${profile}`);
        const label =
          result.gramsLow === result.gramsHigh ? `${result.gramsLow} g` : `${result.gramsLow}–${result.gramsHigh} g`;
        assert.equal(expected[profile], label);
      }
    }

    const rendered = renderToStaticMarkup(tree);
    assert.doesNotMatch(rendered, BANNED);
    assert.equal(htmlHasQuizHost(rendered), false);
  }
});

test('showsProteinReferenceTable is true for English, Spanish, Indonesian, Malay, Thai and Russian only', () => {
  for (const language of ['en', 'es', 'id', 'ms', 'th', 'ru'] as const) {
    assert.equal(showsProteinReferenceTable(language), true, language);
  }
  for (const language of ['vi', 'fr', 'de', 'ja', 'zh', 'zh-tw', 'ko', 'km', 'my', 'ar'] as const) {
    assert.equal(showsProteinReferenceTable(language), false, language);
  }
});

test('Indonesian, Malay, Thai, Spanish and Russian protein pages show the weight table and keep H1', () => {
  const english = renderToStaticMarkup(createElement(ProteinCalculatorPage, { language: 'en' }));
  const indonesian = renderToStaticMarkup(createElement(ProteinCalculatorPage, { language: 'id' }));
  const malay = renderToStaticMarkup(createElement(ProteinCalculatorPage, { language: 'ms' }));
  const thai = renderToStaticMarkup(createElement(ProteinCalculatorPage, { language: 'th' }));
  const spanish = renderToStaticMarkup(createElement(ProteinCalculatorPage, { language: 'es' }));
  const russian = renderToStaticMarkup(createElement(ProteinCalculatorPage, { language: 'ru' }));
  const vietnamese = renderToStaticMarkup(createElement(ProteinCalculatorPage, { language: 'vi' }));
  const french = renderToStaticMarkup(createElement(ProteinCalculatorPage, { language: 'fr' }));

  assert.match(english, /<h1[^>]*>Protein calculator<\/h1>/);
  assert.match(indonesian, /<h1[^>]*>Kalkulator protein<\/h1>/);
  assert.match(malay, /<h1[^>]*>Kalkulator protein<\/h1>/);
  assert.match(thai, /<h1[^>]*>เครื่องคำนวณโปรตีน<\/h1>/);
  assert.match(spanish, /<h1[^>]*>Calculadora de proteínas<\/h1>/);
  assert.match(russian, /<h1[^>]*>Калькулятор белка<\/h1>/);
  assert.equal(PROTEIN_RU.metaTitle, 'Калькулятор белка: норма белка в день по весу | Nutree');
  assert.equal(PROTEIN_RU.h1, 'Калькулятор белка');

  for (const html of [english, indonesian, malay, thai, spanish, russian]) {
    assert.equal(html.includes('id="protein-by-weight"'), true);
    assert.doesNotMatch(html, BANNED);
    assert.equal(htmlHasQuizHost(html), false);
  }

  assert.equal(russian.includes('58 г'), true);
  assert.equal(russian.includes('0,83'), true);
  assert.equal(vietnamese.includes('protein-by-weight'), false);
  assert.equal(french.includes('protein-by-weight'), false);
  assert.equal(PROTEIN_VI.metaTitle, 'Tính protein: lượng đạm cần mỗi ngày theo cân nặng | Nutree');
  assert.equal(PROTEIN_VI.h1, 'Tính protein (đạm) mỗi ngày theo cân nặng');
  assert.equal(PROTEIN_FR.metaTitle, 'Calculateur de protéines : besoin quotidien | Nutree');
  assert.equal(PROTEIN_FR.h1, 'Calculateur de protéines');
  assert.equal(PROTEIN_EN.metaTitle, 'Protein calculator: daily protein by body weight | Nutree');
  assert.equal(PROTEIN_EN.h1, 'Protein calculator');
});

test('the Spanish protein page links the existing fat-loss article and keeps FAQPage questions', () => {
  assert.ok(getPostBySlug('es', 'perder-grasa-y-perder-peso-es-lo-mismo'));
  assert.equal(PROTEIN_ARTICLE.es?.href, '/es/blog/perder-grasa-y-perder-peso-es-lo-mismo');
  assert.equal(
    PROTEIN_ARTICLE.es?.intro,
    '¿Quieres entender cómo cuidar la masa muscular mientras bajas de grasa? Lee nuestra guía sobre',
  );
  assert.equal(PROTEIN_ARTICLE.es?.anchor, 'la diferencia entre perder grasa y perder peso');
  assert.equal(PROTEIN_ARTICLE.vi?.href, '/blog/an-bao-nhieu-protein-de-giam-mo');

  const spanish = renderToStaticMarkup(createElement(ProteinCalculatorPage, { language: 'es' }));
  assert.equal(spanish.includes('href="/es/blog/perder-grasa-y-perder-peso-es-lo-mismo"'), true);
  assert.equal(spanish.includes('la diferencia entre perder grasa y perder peso'), true);
  assert.equal(spanish.includes('¿Cómo repartir un objetivo diario de 100–150 g de proteína entre las comidas?'), true);
  assert.equal(spanish.includes('"@type":"FAQPage"') || spanish.includes('"@type": "FAQPage"'), true);
  for (const item of PROTEIN_ES.faq) {
    assert.equal(spanish.includes(item.question), true, item.question);
  }
  assert.equal(htmlHasQuizHost(spanish), false);
});
