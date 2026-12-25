import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement, isValidElement, type ReactElement, type ReactNode } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { BmiCalculatorPage } from '../src/components/tools/BmiCalculatorPage';
import { ThBmiGuide } from '../src/components/tools/ThBmiGuide';
import { BMI_COPY, bmiSources } from '../src/lib/bmi-content';
import {
  TH_BMI_GUIDE,
  TH_BMI_HEIGHTS_CM,
  thBmiAsianPointRows,
  thBmiCategoryRows,
  thBmiHeightRows,
} from '../src/lib/bmi-th-guide';
import { BMI_EN } from '../src/lib/calculators/bmi/en';
import { BMI_ES } from '../src/lib/calculators/bmi/es';
import { BMI_TH } from '../src/lib/calculators/bmi/th';
import { BMI_VI } from '../src/lib/calculators/bmi/vi';
import { calculatorStructuredData } from '../src/lib/calculator-structured-data';
import {
  ASIAN_ACTION_POINTS,
  asianActionPoint,
  bodyMassIndex,
  calculateBmi,
  chinaCategory,
  inchesToCm,
  japanCategory,
  poundsToKg,
  whoCategory,
} from '../src/lib/bmi';
import { hrefsFromHtml } from './quiz-link';

test('BMI is weight in kg over height in metres squared', () => {
  assert.equal(bodyMassIndex(65, 170), 65 / 1.7 ** 2);
  assert.equal(calculateBmi({ age: 30, heightCm: 170, weightKg: 65 })?.bmi, 22.5);
});

test('WHO adult categories sit on 18.5, 25, 30, 35 and 40 (TRS 894, table 2.1)', () => {
  assert.equal(whoCategory(18.4), 'underweight');
  assert.equal(whoCategory(18.5), 'normal');
  assert.equal(whoCategory(24.9), 'normal');
  assert.equal(whoCategory(25), 'overweight');
  assert.equal(whoCategory(29.9), 'overweight');
  assert.equal(whoCategory(30), 'obese1');
  assert.equal(whoCategory(35), 'obese2');
  assert.equal(whoCategory(40), 'obese3');
});

test('Asian action points are 23.0, 27.5, 32.5 and 37.5', () => {
  assert.equal(asianActionPoint(22.9), null);
  assert.equal(asianActionPoint(23), 23);
  assert.equal(asianActionPoint(27.4), 23);
  assert.equal(asianActionPoint(27.5), 27.5);
  assert.equal(asianActionPoint(32.5), 32.5);
  assert.equal(asianActionPoint(41), 37.5);
});

test('Japan (JASSO) calls BMI 25 and over obesity, in four classes', () => {
  assert.equal(japanCategory(18.4), 'low');
  assert.equal(japanCategory(24.9), 'normal');
  assert.equal(japanCategory(25), 'obese1');
  assert.equal(japanCategory(30), 'obese2');
  assert.equal(japanCategory(35), 'obese3');
  assert.equal(japanCategory(40), 'obese4');
});

test('China (WS/T 428-2013) draws overweight at 24.0 and obesity at 28.0', () => {
  assert.equal(chinaCategory(18.4), 'low');
  assert.equal(chinaCategory(23.9), 'normal');
  assert.equal(chinaCategory(24), 'overweight');
  assert.equal(chinaCategory(27.9), 'overweight');
  assert.equal(chinaCategory(28), 'obese');
});

test('the category follows the BMI as displayed, to one decimal', () => {
  // 24.96 shows as 25.0, so it is classed as 25.0
  const result = calculateBmi({ age: 30, heightCm: 100 * Math.sqrt(100 / 24.96) , weightKg: 100 });
  assert.equal(result?.bmi, 25);
  assert.equal(result?.who, 'overweight');
});

test('the healthy weight range is BMI 18.5 to 24.9 at the entered height', () => {
  const result = calculateBmi({ age: 30, heightCm: 170, weightKg: 65 });
  assert.equal(result?.healthyLowKg, 53.5); // 18.5 × 2.89
  assert.equal(result?.healthyHighKg, 72); // 24.9 × 2.89 = 71.96
});

test('no result for children, or for heights and weights outside the adult range', () => {
  assert.equal(calculateBmi({ age: 17, heightCm: 170, weightKg: 65 }), null);
  assert.equal(calculateBmi({ age: 30, heightCm: 100, weightKg: 65 }), null);
  assert.equal(calculateBmi({ age: 30, heightCm: 170, weightKg: 20 }), null);
  assert.equal(calculateBmi({ age: 30, heightCm: Number.NaN, weightKg: 65 }), null);
  assert.equal(calculateBmi({ age: 30, heightCm: 170, weightKg: 0 }), null);
});

test('imperial units convert exactly', () => {
  assert.equal(inchesToCm(10), 25.4);
  assert.ok(Math.abs(poundsToKg(100) - 45.359237) < 1e-9);
});

test('every source link is https and the Japanese and Chinese pages cite their national standard', () => {
  for (const language of ['vi', 'en', 'es', 'fr', 'de', 'ja', 'zh'] as const) {
    for (const source of bmiSources(language)) assert.ok(source.href.startsWith('https://'));
  }
  assert.ok(bmiSources('ja').some((source) => source.href.includes('mhlw.go.jp')));
  assert.ok(bmiSources('zh').some((source) => source.href.includes('gov.cn')));
  assert.equal(bmiSources('en').length, 2);
});

const BANNED = /\b(free|gratis|miễn phí)\b|ฟรี/i;
const LOCKED_TH_TITLE = 'คำนวณ BMI: ดัชนีมวลกายและเกณฑ์ WHO | Nutree';
const LOCKED_TH_H1 = 'เครื่องคำนวณ BMI';
const EXISTING_TH_FAQ = [
  'BMI เท่าไรถึงจะปกติ?',
  'BMI คำนวณอย่างไร?',
  'ทำไม BMI อาจไม่สะท้อนร่างกายของฉัน?',
  'ควรทำอย่างไรกับผลลัพธ์ BMI ของฉัน?',
];

function thaiWordCount(text: string): number {
  const segmenter = new Intl.Segmenter('th', { granularity: 'word' });
  return [...segmenter.segment(text)].filter((part) => part.isWordLike).length;
}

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

function childElements(node: ReactNode): ReactElement<{ children?: ReactNode; id?: string }>[] {
  return childNodes(node).filter(isValidElement) as ReactElement<{ children?: ReactNode; id?: string }>[];
}

function findAll(node: ReactNode, type: string): ReactElement<{ children?: ReactNode; id?: string }>[] {
  const found: ReactElement<{ children?: ReactNode; id?: string }>[] = [];
  const visit = (current: ReactNode) => {
    if (Array.isArray(current)) {
      current.forEach(visit);
      return;
    }
    if (!isValidElement(current)) return;
    if (current.type === type) found.push(current as ReactElement<{ children?: ReactNode; id?: string }>);
    visit((current as ReactElement<{ children?: ReactNode }>).props.children);
  };
  visit(node);
  return found;
}

function textContent(node: ReactNode): string {
  if (node == null || typeof node === 'boolean') return '';
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(textContent).join('');
  if (!isValidElement(node)) return '';
  return textContent((node as ReactElement<{ children?: ReactNode }>).props.children);
}

function tableRows(table: ReactElement<{ children?: ReactNode }>): ReactElement<{ children?: ReactNode }>[] {
  const body = findAll(table, 'tbody')[0];
  if (!body) return [];
  return childElements(body).filter((child) => child.type === 'tr');
}

function rowCells(row: ReactElement<{ children?: ReactNode }>): string[] {
  return childElements(row)
    .filter((child) => child.type === 'th' || child.type === 'td')
    .map((cell) => textContent(cell));
}

test('Thai BMI tables, FAQs and locked title follow the calculator', () => {
  assert.equal(BMI_TH.metaTitle, LOCKED_TH_TITLE);
  assert.equal(BMI_TH.h1, LOCKED_TH_H1);
  assert.ok([...BMI_TH.metaDescription].length <= 160);
  assert.equal(BMI_TH.metaDescription.includes('คำนวณค่า BMI'), true);
  assert.equal(BMI_TH.metaDescription.includes('ดัชนีมวลกาย'), true);
  assert.doesNotMatch(BMI_TH.metaDescription, BANNED);

  assert.deepEqual(
    BMI_TH.faq.slice(0, 4).map((item) => item.question),
    EXISTING_TH_FAQ,
  );
  assert.equal(BMI_TH.faq.length, 8);
  assert.equal(new Set(BMI_TH.faq.map((item) => item.question)).size, BMI_TH.faq.length);
  const added = BMI_TH.faq.slice(4).map((item) => `${item.question} ${item.answer}`).join('\n');
  assert.equal(added.includes('คำนวณค่า BMI'), true);
  assert.equal(added.includes('คำนวณ BMI ผู้หญิง'), true);
  assert.equal(added.includes('คำนวณดัชนีมวลกาย'), true);
  assert.equal(added.includes('ชาวเอเชีย'), true);
  assert.doesNotMatch(JSON.stringify(BMI_TH.faq), BANNED);

  const data = calculatorStructuredData({
    tool: 'bmi',
    language: 'th',
    name: BMI_TH.h1,
    description: BMI_TH.metaDescription,
    faq: BMI_TH.faq,
  });
  const faq = data['@graph'].find((node) => node['@type'] === 'FAQPage');
  assert.ok(faq && 'mainEntity' in faq && faq.mainEntity);
  assert.equal(faq.mainEntity.length, 8);
  for (const [index, item] of BMI_TH.faq.entries()) {
    assert.equal(faq.mainEntity[index]?.name, item.question);
    assert.equal(faq.mainEntity[index]?.acceptedAnswer.text, item.answer);
  }

  for (const language of ['vi', 'en', 'es'] as const) {
    assert.equal(BMI_COPY[language].faq.length, 4, language);
    assert.equal(BMI_COPY[language].metaTitle, language === 'en' ? BMI_EN.metaTitle : language === 'es' ? BMI_ES.metaTitle : BMI_VI.metaTitle);
  }

  const categoryRows = thBmiCategoryRows();
  assert.equal(categoryRows.length, 6);
  assert.equal(whoCategory(18.4), 'underweight');
  assert.equal(whoCategory(18.5), 'normal');
  assert.equal(whoCategory(24.9), 'normal');
  assert.equal(whoCategory(25), 'overweight');
  assert.equal(whoCategory(29.9), 'overweight');
  assert.equal(whoCategory(30), 'obese1');
  assert.equal(whoCategory(34.9), 'obese1');
  assert.equal(whoCategory(35), 'obese2');
  assert.equal(whoCategory(39.9), 'obese2');
  assert.equal(whoCategory(40), 'obese3');
  assert.deepEqual(
    categoryRows.map((row) => row.category),
    ['underweight', 'normal', 'overweight', 'obese1', 'obese2', 'obese3'],
  );
  assert.deepEqual(
    categoryRows.map((row) => row.label),
    [
      BMI_TH.categories.underweight,
      BMI_TH.categories.normal,
      BMI_TH.categories.overweight,
      BMI_TH.categories.obese1,
      BMI_TH.categories.obese2,
      BMI_TH.categories.obese3,
    ],
  );
  assert.equal(categoryRows[0]?.bmiRange.includes('18.50'), true);
  assert.equal(categoryRows[1]?.bmiRange.includes('18.50'), true);
  assert.equal(categoryRows[1]?.bmiRange.includes('24.99'), true);
  assert.equal(categoryRows[2]?.bmiRange.includes('25.00'), true);
  assert.equal(categoryRows[5]?.bmiRange.includes('40.00'), true);

  const asianRows = thBmiAsianPointRows();
  assert.deepEqual(
    asianRows.map((row) => row.point),
    [...ASIAN_ACTION_POINTS],
  );
  assert.equal(asianActionPoint(23), 23);
  assert.equal(asianActionPoint(27.5), 27.5);
  assert.equal(asianActionPoint(32.5), 32.5);
  assert.equal(asianActionPoint(37.5), 37.5);

  const heightRows = thBmiHeightRows();
  assert.deepEqual(
    heightRows.map((row) => row.heightCm),
    [...TH_BMI_HEIGHTS_CM],
  );
  for (const row of heightRows) {
    const result = calculateBmi({ age: 30, heightCm: row.heightCm, weightKg: 65 });
    assert.ok(result, `${row.heightCm} cm`);
    assert.equal(row.healthyLowKg, result.healthyLowKg);
    assert.equal(row.healthyHighKg, result.healthyHighKg);
  }

  const categoriesLead = thaiWordCount(TH_BMI_GUIDE.categoriesIntro);
  const heightLead = thaiWordCount(TH_BMI_GUIDE.heightIntro);
  assert.ok(categoriesLead >= 40 && categoriesLead <= 65, `categories intro is ${categoriesLead} words`);
  assert.ok(heightLead >= 40 && heightLead <= 65, `height intro is ${heightLead} words`);

  const tree = ThBmiGuide();
  const headings = findAll(tree, 'h2');
  assert.equal(headings.length, 2);
  assert.equal(headings[0]?.props.id, 'bmi-categories');
  assert.equal(headings[1]?.props.id, 'healthy-weight-by-height');
  assert.equal(textContent(headings[0]!), TH_BMI_GUIDE.categoriesTitle);
  assert.equal(textContent(headings[1]!), TH_BMI_GUIDE.heightTitle);

  const tables = findAll(tree, 'table');
  assert.equal(tables.length, 3);
  const whoRows = tableRows(tables[0]!);
  assert.equal(whoRows.length, 6);
  for (const [index, expected] of categoryRows.entries()) {
    assert.deepEqual(rowCells(whoRows[index]!), [expected.label, expected.bmiRange]);
  }
  const pointRows = tableRows(tables[1]!);
  assert.equal(pointRows.length, 4);
  for (const [index, expected] of asianRows.entries()) {
    assert.equal(rowCells(pointRows[index]!)[0], expected.label);
  }
  const weightRows = tableRows(tables[2]!);
  assert.equal(weightRows.length, 8);
  for (const [index, expected] of heightRows.entries()) {
    const cells = rowCells(weightRows[index]!);
    assert.equal(cells[0], `${expected.heightCm} cm`);
    assert.equal(cells[1], `${expected.healthyLowKg.toFixed(1)}–${expected.healthyHighKg.toFixed(1)} kg`);
  }

  const thaiPage = renderToStaticMarkup(createElement(BmiCalculatorPage, { language: 'th' }));
  assert.equal(thaiPage.includes(`<h1`), true);
  assert.equal(thaiPage.includes(LOCKED_TH_H1), true);
  assert.equal(thaiPage.includes('id="bmi-categories"'), true);
  assert.equal(thaiPage.includes('id="healthy-weight-by-height"'), true);
  assert.equal(thaiPage.includes('คำนวณค่า BMI อย่างไร?'), true);
  assert.doesNotMatch(thaiPage, BANNED);
  assert.equal(htmlHasQuizHost(thaiPage), false);

  for (const language of ['vi', 'en', 'es'] as const) {
    const html = renderToStaticMarkup(createElement(BmiCalculatorPage, { language }));
    assert.equal(html.includes('id="bmi-categories"'), false, language);
    assert.equal(html.includes('id="healthy-weight-by-height"'), false, language);
    assert.equal(html.includes(BMI_COPY[language].h1), true, language);
  }
});
