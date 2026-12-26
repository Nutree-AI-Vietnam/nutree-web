import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { TdeeCalculatorPage } from '../src/components/tools/TdeeCalculatorPage';
import { getPostBySlug } from '../src/lib/blog';
import { TDEE_COPY, TDEE_ID_GUIDE, TDEE_JA_GUIDE, TDEE_MS_GUIDE, TDEE_TH_GUIDE, TDEE_VI_GUIDE } from '../src/lib/tdee-content';
import { tdeeNextHrefs } from '../src/lib/tdee-next';
import { PAL, calculateTdee, inchesToCm, mifflinStJeor, poundsToKg, type TdeeInput } from '../src/lib/tdee';
import { hrefsFromHtml } from './quiz-link';

const man: TdeeInput = { sex: 'male', age: 30, heightCm: 170, weightKg: 65, activity: 'light', goal: 'recomp' };
const woman: TdeeInput = { sex: 'female', age: 30, heightCm: 158, weightKg: 52, activity: 'light', goal: 'recomp' };

test('BMR follows Mifflin–St Jeor', () => {
  // 10 × 65 + 6.25 × 170 − 5 × 30 + 5
  assert.equal(mifflinStJeor('male', 65, 170, 30), 1567.5);
  // 10 × 52 + 6.25 × 158 − 5 × 30 − 161
  assert.equal(mifflinStJeor('female', 52, 158, 30), 1196.5);
});

test('TDEE is BMR times the middle of the activity band, with the band shown as a range', () => {
  const result = calculateTdee(man);
  assert.ok(result);
  assert.equal(result.bmr, 1570);
  assert.equal(result.tdee, 2430); // 1567.5 × 1.55
  assert.equal(result.tdeeLow, 2190); // × 1.40
  assert.equal(result.tdeeHigh, 2650); // × 1.69
  assert.equal(calculateTdee({ ...man, activity: 'moderate' })?.tdee, 2900); // × 1.85
  assert.equal(calculateTdee({ ...man, activity: 'vigorous' })?.tdee, 3450); // × 2.2
});

test('the goal moves the target by 300 kcal either way', () => {
  assert.equal(calculateTdee({ ...man, goal: 'cut' })?.target, 2130);
  assert.equal(calculateTdee({ ...man, goal: 'recomp' })?.target, 2430);
  assert.equal(calculateTdee({ ...man, goal: 'bulk' })?.target, 2730);
  assert.equal(calculateTdee({ ...man, goal: 'cut' })?.weeklyBudget, 2130 * 7);
});

test('a cut never goes under BMR or the minimum for the profile', () => {
  // TDEE ≈ 1,855; a 300 kcal cut would be 1,555, above both BMR (1,196.5) and 1,200.
  const usual = calculateTdee({ ...woman, goal: 'cut' });
  assert.equal(usual?.floorApplied, false);
  assert.equal(usual?.target, 1550);

  // BMR 911.5, TDEE ≈ 1,413; a cut would be 1,113, under the 1,200 kcal minimum.
  const small = calculateTdee({ sex: 'female', age: 70, heightCm: 140, weightKg: 40, activity: 'light', goal: 'cut' });
  assert.equal(small?.floorApplied, true);
  assert.equal(small?.target, 1200);

  // A man at the same size is held at 1,500 kcal.
  const smallMan = calculateTdee({ sex: 'male', age: 70, heightCm: 140, weightKg: 40, activity: 'light', goal: 'cut' });
  assert.equal(smallMan?.floorApplied, true);
  assert.equal(smallMan?.target, 1500);
});

test('protein is 1.4 to 2.0 g per kg of body weight', () => {
  const result = calculateTdee(man);
  assert.equal(result?.proteinLow, 91);
  assert.equal(result?.proteinHigh, 130);
});

test('inputs outside the adult ranges give no result', () => {
  assert.equal(calculateTdee({ ...man, age: 15 }), null);
  assert.equal(calculateTdee({ ...man, heightCm: 90 }), null);
  assert.equal(calculateTdee({ ...man, weightKg: Number.NaN }), null);
});

test('the page default matches a 30-year-old woman, 160 cm, 58 kg, light activity, fat loss', () => {
  assert.equal(mifflinStJeor('female', 58, 160, 30), 1269);
  const result = calculateTdee({
    sex: 'female',
    age: 30,
    heightCm: 160,
    weightKg: 58,
    activity: 'light',
    goal: 'cut',
  });
  assert.ok(result);
  assert.equal(result.bmr, 1270);
  assert.equal(result.tdee, 1970);
  assert.equal(result.tdeeLow, 1780);
  assert.equal(result.tdeeHigh, 2140);
  assert.equal(result.target, 1670);
  assert.equal(result.weeklyBudget, 11690);
  assert.equal(result.proteinLow, 81);
  assert.equal(result.proteinHigh, 116);

  const guide = TDEE_COPY.en.guide;
  assert.ok(guide);
  assert.equal(guide.faq.length, 4);
  const text = guide.example.join('\n');
  for (const figure of ['1,269', '1,270', '1,970', '1,780', '2,140', '1,670', '11,690', '81–116']) {
    assert.ok(text.includes(figure), figure);
  }
  assert.match(TDEE_COPY.en.metaDescription, /TDEE calculator/);
  assert.ok(TDEE_COPY.es.guide);
  assert.ok(TDEE_COPY.vi.guide);
});

/** Dot for thousands and comma for decimals, as in the Spanish prose (1.200, 6,25). */
function esProse(value: number, digits = 0): string {
  const [ints, frac = ''] = value.toFixed(digits).split('.');
  const grouped = ints.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return digits > 0 ? `${grouped},${frac}` : grouped;
}

test('the Spanish TDEE guide matches calculateTdee for the form defaults', () => {
  const input: TdeeInput = { sex: 'female', age: 30, heightCm: 160, weightKg: 58, activity: 'light', goal: 'cut' };
  const rawBmr = mifflinStJeor(input.sex, input.weightKg, input.heightCm, input.age);
  const result = calculateTdee(input);
  assert.ok(result);
  const guide = TDEE_COPY.es.guide;
  assert.ok(guide);
  assert.ok(guide.faq.length >= 5 && guide.faq.length <= 6);
  const questions = guide.faq.map((item) => item.question).join('\n');
  for (const fragment of [
    '¿Qué es el TDEE?',
    'metabolismo basal (BMR/TMB)',
    'gasto calórico diario',
    'factor de actividad',
    '¿Qué tan precisa es?',
  ]) {
    assert.ok(questions.includes(fragment), fragment);
  }

  const text = [
    ...guide.example,
    ...guide.faq.map((item) => item.answer),
    guide.activityNote,
    ...guide.activityRows.flatMap((row) => [row.band, row.midpoint]),
  ].join('\n');
  const figures = [
    esProse(rawBmr),
    esProse(result.bmr),
    esProse(rawBmr * PAL.light.mid, 2),
    esProse(result.tdee),
    `${esProse(result.tdeeLow)}–${esProse(result.tdeeHigh)}`,
    esProse(result.target),
    esProse(result.weeklyBudget),
    `${result.proteinLow}–${result.proteinHigh}`,
    `${esProse(PAL.light.low, 2)}–${esProse(PAL.light.high, 2)}`,
    esProse(PAL.light.mid, 2),
    `${esProse(PAL.moderate.low, 2)}–${esProse(PAL.moderate.high, 2)}`,
    esProse(PAL.moderate.mid, 2),
    `${esProse(PAL.vigorous.low, 2)}–${esProse(PAL.vigorous.high, 2)}`,
    esProse(PAL.vigorous.mid, 2),
  ];
  for (const figure of figures) assert.ok(text.includes(figure), figure);

  assert.equal(tdeeNextHrefs('es').macro, '/es/macro-calculator');
  assert.equal(tdeeNextHrefs('es').protein, '/es/protein-calculator');
  assert.equal(tdeeNextHrefs('es').third, '/es/calorie-deficit-calculator');
  assert.equal(tdeeNextHrefs('en').macro, '/en/macro-calculator');
  assert.equal(tdeeNextHrefs('en').protein, '/en/protein-calculator');
  assert.equal(tdeeNextHrefs('en').third, '/en/blog/calorie-banking');
  assert.doesNotMatch(JSON.stringify(guide), /\b(free|gratis|gratuito)\b/i);

  for (const [language, copy] of Object.entries(TDEE_COPY)) {
    if (
      language === 'en' ||
      language === 'es' ||
      language === 'vi' ||
      language === 'id' ||
      language === 'ms' ||
      language === 'th' ||
      language === 'ja'
    ) {
      continue;
    }
    assert.equal(copy.guide, undefined, language);
  }
  assert.equal(TDEE_COPY.en.guide?.faq.length, 4);
  assert.equal(TDEE_COPY.en.guide?.next.banking, 'calorie banking');
  assert.equal(TDEE_COPY.en.guide?.next.micronutrient, 'micronutrient calculator');
  assert.equal(
    TDEE_COPY.en.guide?.next.micronutrientBefore,
    ' For daily targets for iron, fiber, potassium and other vitamins and minerals, use the ',
  );
  assert.equal(TDEE_COPY.en.guide?.next.micronutrientAfter, '.');
  assert.equal(TDEE_COPY.en.guide?.next.caloriesBurned, 'calories burned calculator');
  assert.equal(
    TDEE_COPY.en.guide?.next.caloriesBurnedBefore,
    ' To estimate calories for one walk, run or other session, use the ',
  );
  assert.equal(TDEE_COPY.en.guide?.next.caloriesBurnedAfter, '.');
  assert.equal(TDEE_COPY.en.guide?.next.calorieDeficit, 'calorie deficit calculator');
  assert.equal(
    TDEE_COPY.en.guide?.next.calorieDeficitBefore,
    ' To turn a weekly pace into a daily calorie target, use the ',
  );
  assert.equal(TDEE_COPY.en.guide?.next.calorieDeficitAfter, '.');
  assert.equal(TDEE_COPY.en.guide?.next.compare, 'side-by-side calorie app comparison');
  assert.equal(TDEE_COPY.en.guide?.next.compareBefore, ' If you are choosing a logging app, see the ');
  assert.equal(TDEE_COPY.en.guide?.next.compareAfter, '.');
  assert.equal(TDEE_COPY.es.guide?.next.article, 'qué es el TDEE y cómo calcularlo');
  assert.equal(TDEE_COPY.es.guide?.next.articleBefore, ' La explicación paso a paso está en ');
  assert.equal(TDEE_COPY.es.guide?.next.articleAfter, '.');
  assert.equal(TDEE_COPY.es.guide?.next.micronutrient, undefined);
  assert.equal(TDEE_COPY.es.guide?.next.caloriesBurned, undefined);
  assert.equal(TDEE_COPY.es.guide?.next.calorieDeficit, undefined);
  assert.equal(TDEE_COPY.es.guide?.next.bodyFat, 'calculadora de grasa corporal');
  assert.equal(
    TDEE_COPY.es.guide?.next.bodyFatBefore,
    ' Si quieres una estimación del porcentaje de grasa a partir de las medidas, abre la ',
  );
  assert.equal(TDEE_COPY.es.guide?.next.bodyFatAfter, '.');
  assert.equal(TDEE_COPY.en.guide?.next.bodyFat, undefined);
  assert.equal(TDEE_COPY.es.metaTitle, 'Calculadora TDEE: calorías diarias y semanales | Nutree');
  assert.equal(TDEE_COPY.es.h1, 'Calculadora de TDEE');
  assert.equal(
    TDEE_COPY.es.metaDescription,
    'Gasto calórico diario total con la fórmula Mifflin-St Jeor: calorías de mantenimiento, déficit y volumen según tu edad, altura, peso y actividad física.',
  );
  assert.equal([...TDEE_COPY.es.metaDescription].length, 152);
  assert.doesNotMatch(TDEE_COPY.es.metaDescription, /\b(free|gratis|gratuito)\b/i);

  const page = readFileSync(new URL('../src/components/tools/TdeeCalculatorPage.tsx', import.meta.url), 'utf8');
  assert.match(page, /language === 'en' && next\.micronutrient/);
  assert.match(page, /href="\/en\/micronutrient-calculator"/);
  assert.equal((page.match(/\/en\/micronutrient-calculator/g) ?? []).length, 1);
  assert.match(page, /language === 'en' && next\.caloriesBurned/);
  assert.match(page, /href="\/en\/calories-burned-calculator"/);
  assert.equal((page.match(/\/en\/calories-burned-calculator/g) ?? []).length, 1);
  assert.match(page, /language === 'en' && next\.calorieDeficit/);
  assert.match(page, /href="\/en\/calorie-deficit-calculator"/);
  assert.equal((page.match(/\/en\/calorie-deficit-calculator/g) ?? []).length, 1);
  assert.match(page, /language === 'en' && next\.compare/);
  assert.match(page, /href="\/en\/compare\/myfitnesspal-alternative"/);
  assert.equal((page.match(/\/en\/compare\/myfitnesspal-alternative/g) ?? []).length, 1);
  assert.match(page, /language === 'es' && next\.bodyFat/);
  assert.match(page, /href="\/es\/body-fat-calculator"/);
  assert.equal((page.match(/\/es\/body-fat-calculator/g) ?? []).length, 1);
  assert.match(page, /language === 'es' && next\.article/);
  assert.match(page, /href="\/es\/blog\/que-es-el-tdee-y-como-calcularlo"/);
  assert.equal((page.match(/\/es\/blog\/que-es-el-tdee-y-como-calcularlo/g) ?? []).length, 1);
  assert.equal(page.includes('/en/protein-calculator'), false);
});

test('imperial inputs convert before the calculation', () => {
  assert.ok(Math.abs(poundsToKg(150) - 68.04) < 0.01);
  assert.ok(Math.abs(inchesToCm(70) - 177.8) < 0.001);
});

/** Dot for thousands and comma for decimals, as in the Vietnamese prose (1.270, 1,55). */
function viProse(value: number, digits = 0): string {
  const [ints, frac = ''] = value.toFixed(digits).split('.');
  const grouped = ints.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return digits > 0 ? `${grouped},${frac}` : grouped;
}

function wordCount(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function h2Ids(html: string): string[] {
  return [...html.matchAll(/<h2\b[^>]*\sid="([^"]+)"/g)].map((match) => match[1]);
}

function jsonLdFaqCount(html: string): number {
  const scripts = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  for (const match of scripts) {
    const data = JSON.parse(match[1].replace(/\\u003c/g, '<')) as {
      '@graph'?: Array<{ '@type'?: string; mainEntity?: unknown[] }>;
    };
    const faq = data['@graph']?.find((node) => node['@type'] === 'FAQPage');
    if (faq?.mainEntity) return faq.mainEntity.length;
  }
  return 0;
}

function isQuizHost(href: string): boolean {
  try {
    return new URL(href.replace(/&amp;/g, '&'), 'https://nutreeai.com').hostname === 'quiz.nutreeai.com';
  } catch {
    return false;
  }
}

test('the Vietnamese TDEE guide matches calculateTdee and fills the live SERP gaps', () => {
  const guide = TDEE_COPY.vi.guide;
  assert.ok(guide);
  assert.equal(guide, TDEE_VI_GUIDE);
  assert.equal(TDEE_COPY.vi.metaTitle, 'Tính TDEE: công cụ tính calo cần nạp mỗi ngày | Nutree');
  assert.equal(TDEE_COPY.vi.h1, 'Tính TDEE và lượng calo mỗi ngày');
  assert.equal(
    TDEE_COPY.vi.metaDescription,
    'Tính TDEE giảm cân cho nam và nữ theo công thức Mifflin-St Jeor: xem BMR, lượng calo mỗi ngày để giảm mỡ hoặc giữ cân, ngân sách tuần và mức đạm.',
  );
  assert.equal([...TDEE_COPY.vi.metaDescription].length, 145);
  assert.equal(guide.meaningTitle, 'TDEE là gì?');
  assert.equal(guide.activityTitle, 'Bảng hệ số vận động (PAL)');
  assert.equal(guide.exampleTitle, 'Ví dụ tính TDEE giảm cân cho nữ và nam');
  assert.equal(guide.useTitle, 'Cách dùng TDEE để giảm cân, giữ cân và tăng cơ');
  assert.equal(guide.faqTitle, 'Câu hỏi thường gặp về tính TDEE');
  assert.equal(guide.nextTitle, 'Bước tiếp theo');
  assert.equal(guide.referenceTables?.title, 'Bảng TDEE tham khảo');

  const leads = [
    guide.meaning,
    guide.activityIntro,
    guide.example[0],
    guide.referenceTables?.intro ?? '',
    guide.use[0],
    guide.faqIntro ?? '',
    [
      guide.next.before,
      guide.next.macro,
      guide.next.between,
      guide.next.protein,
      guide.next.after,
      guide.next.banking,
      guide.next.end,
      guide.next.mealPlanBefore,
      guide.next.mealPlan,
      guide.next.mealPlanAfter,
      guide.next.articleBefore,
      guide.next.article,
      guide.next.articleAfter,
    ].join(''),
  ];
  for (const lead of leads) {
    const count = wordCount(lead);
    assert.ok(count >= 40 && count <= 65, `${count}: ${lead}`);
  }

  assert.deepEqual(
    guide.activityRows.map((row) => [row.band, row.midpoint]),
    [
      ['1,40–1,69', '1,55'],
      ['1,70–1,99', '1,85'],
      ['2,00–2,40', '2,20'],
    ],
  );

  const woman: TdeeInput = { sex: 'female', age: 30, heightCm: 160, weightKg: 58, activity: 'light', goal: 'cut' };
  const man: TdeeInput = { sex: 'male', age: 30, heightCm: 170, weightKg: 70, activity: 'light', goal: 'cut' };
  const womanResult = calculateTdee(woman);
  const manResult = calculateTdee(man);
  assert.ok(womanResult && manResult);
  const exampleText = guide.example.join('\n');
  for (const figure of [
    viProse(mifflinStJeor(woman.sex, woman.weightKg, woman.heightCm, woman.age)),
    viProse(womanResult.bmr),
    viProse(womanResult.tdee),
    `${viProse(womanResult.tdeeLow)}–${viProse(womanResult.tdeeHigh)}`,
    viProse(womanResult.target),
    viProse(womanResult.weeklyBudget),
    `${womanResult.proteinLow}–${womanResult.proteinHigh}`,
    viProse(mifflinStJeor(man.sex, man.weightKg, man.heightCm, man.age), 1),
    viProse(manResult.bmr),
    viProse(manResult.tdee),
    `${viProse(manResult.tdeeLow)}–${viProse(manResult.tdeeHigh)}`,
    viProse(manResult.target),
    viProse(manResult.weeklyBudget),
    `${manResult.proteinLow}–${manResult.proteinHigh}`,
  ]) {
    assert.ok(exampleText.includes(figure), figure);
  }
  assert.equal(womanResult.bmr, 1270);
  assert.equal(womanResult.tdee, 1970);
  assert.equal(womanResult.target, 1670);
  assert.equal(womanResult.weeklyBudget, 11690);
  assert.equal(manResult.bmr, 1620);
  assert.equal(manResult.tdee, 2510);
  assert.equal(manResult.target, 2210);
  assert.equal(manResult.weeklyBudget, 15470);

  const tables = guide.referenceTables;
  assert.ok(tables);
  assert.equal(tables.tables.length, 2);
  assert.deepEqual(
    tables.tables[0]?.rows.map((row) => row.weightKg),
    [45, 50, 55, 60, 65],
  );
  assert.deepEqual(
    tables.tables[1]?.rows.map((row) => row.weightKg),
    [55, 60, 70, 80, 90],
  );
  for (const table of tables.tables) {
    for (const row of table.rows) {
      const light = calculateTdee({
        sex: table.sex,
        age: table.age,
        heightCm: table.heightCm,
        weightKg: row.weightKg,
        activity: 'light',
        goal: 'cut',
      });
      const moderate = calculateTdee({
        sex: table.sex,
        age: table.age,
        heightCm: table.heightCm,
        weightKg: row.weightKg,
        activity: 'moderate',
        goal: 'recomp',
      });
      assert.ok(light && moderate, `${table.caption} ${row.weightKg}`);
      assert.equal(row.bmr, light.bmr);
      assert.equal(row.tdeeLight, light.tdee);
      assert.equal(row.cut, light.target);
      assert.equal(row.tdeeModerate, moderate.tdee);
      assert.equal(row.proteinLow, light.proteinLow);
      assert.equal(row.proteinHigh, light.proteinHigh);
    }
  }

  assert.ok(guide.faq.length >= 7 && guide.faq.length <= 8);
  assert.deepEqual(
    guide.faq.map((item) => item.question),
    [
      'TDEE và BMR khác nhau thế nào?',
      'Muốn giảm cân nên ăn ít hơn TDEE bao nhiêu calo mỗi ngày?',
      'Có nên ăn dưới mức BMR để giảm cân nhanh hơn không?',
      'Vì sao Nutree dùng 3 nhóm PAL (1,55 / 1,85 / 2,20) thay vì 5 mức 1,2–1,9?',
      'Nam và nữ tính TDEE khác nhau ở điểm nào?',
      'Bao lâu nên tính lại TDEE một lần?',
      'Vì sao ăn đúng mức TDEE mà cân nặng vẫn dao động theo ngày?',
    ],
  );

  assert.equal(tdeeNextHrefs('vi').macro, '/tinh-macro');
  assert.equal(tdeeNextHrefs('vi').protein, '/tinh-protein');
  assert.equal(tdeeNextHrefs('vi').third, '/tinh-tham-hut-calo');

  const html = renderToStaticMarkup(createElement(TdeeCalculatorPage, { language: 'vi' }));
  const faqCount = jsonLdFaqCount(html);
  assert.ok(faqCount >= 7 && faqCount <= 8, `FAQPage items: ${faqCount}`);
  assert.equal(faqCount, guide.faq.length);
  const ids = h2Ids(html);
  assert.equal(new Set(ids).size, ids.length, ids.join(', '));
  for (const id of [
    'what-it-means',
    'activity-levels',
    'worked-example',
    'bang-tdee-tham-khao',
    'how-to-use',
    'faq',
    'next-steps',
  ]) {
    assert.ok(ids.includes(id), id);
  }
  assert.match(html, /id="bang-tdee-tham-khao"[^>]*scroll-mt-6|scroll-mt-6[^>]*id="bang-tdee-tham-khao"/);
  assert.match(html, /class="min-w-0 max-w-2xl"/);
  assert.match(html, /href="\/tinh-macro"/);
  assert.match(html, /href="\/tinh-protein"/);
  assert.match(html, /href="\/tinh-tham-hut-calo"/);
  assert.match(html, /href="\/thuc-don-giam-can"/);
  assert.match(html, /href="\/blog\/tdee-la-gi"/);
  for (const figure of ['1.140', '1.770', '1.470', '2.110', '63–90', '1.820', '2.820', '2.520', '3.360', '126–180']) {
    assert.ok(html.includes(figure), figure);
  }

  const banned = /miễn phí|\b(free|gratis)\b/i;
  assert.doesNotMatch(JSON.stringify(guide), banned);
  assert.doesNotMatch(TDEE_COPY.vi.metaDescription, banned);
  assert.doesNotMatch(html, banned);
  assert.equal(hrefsFromHtml(html).some(isQuizHost), false);

  const english = renderToStaticMarkup(createElement(TdeeCalculatorPage, { language: 'en' }));
  const spanish = renderToStaticMarkup(createElement(TdeeCalculatorPage, { language: 'es' }));
  assert.equal(english.includes('bang-tdee-tham-khao'), false);
  assert.equal(spanish.includes('bang-tdee-tham-khao'), false);
  assert.equal(english.includes('/thuc-don-giam-can'), false);
  assert.equal(spanish.includes('/thuc-don-giam-can'), false);
  assert.equal(english.includes('/blog/tdee-la-gi'), false);
  assert.equal(spanish.includes('/blog/tdee-la-gi'), false);
  assert.equal(TDEE_COPY.en.guide?.referenceTables, undefined);
  assert.equal(TDEE_COPY.es.guide?.referenceTables, undefined);
  assert.equal(TDEE_COPY.en.guide?.next.mealPlan, undefined);
  assert.equal(TDEE_COPY.es.guide?.next.article, 'qué es el TDEE y cómo calcularlo');
  assert.equal(spanish.includes('/es/blog/que-es-el-tdee-y-como-calcularlo'), true);
  assert.equal(english.includes('/en/compare/myfitnesspal-alternative'), true);
  assert.equal(spanish.includes('/en/compare/myfitnesspal-alternative'), false);
});

function localeProse(language: 'id' | 'ms' | 'th', value: number, digits = 0): string {
  return value.toLocaleString(language, {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

function thaiWordCount(text: string): number {
  const segmenter = new Intl.Segmenter('th', { granularity: 'word' });
  return [...segmenter.segment(text)].filter((part) => part.isWordLike).length;
}

test('Indonesian, Malay and Thai TDEE guides match calculateTdee and keep titles locked', () => {
  const locked = {
    id: {
      metaTitle: 'Kalkulator TDEE: kalori harian & anggaran mingguan | Nutree',
      h1: 'Kalkulator TDEE',
      guide: TDEE_ID_GUIDE,
      headingId: 'tabel-tdee-rujukan',
      queries: ['kalkulator tdee indonesia', 'cara menghitung tdee'],
      banned: /\b(free|gratis)\b/i,
      paths: {
        macro: '/id/macro-calculator',
        protein: '/id/protein-calculator',
        deficit: '/id/calorie-deficit-calculator',
        bmi: '/id/bmi-calculator',
      },
    },
    ms: {
      metaTitle: 'Kalkulator TDEE: kalori harian dan bajet mingguan | Nutree',
      h1: 'Kalkulator TDEE',
      guide: TDEE_MS_GUIDE,
      headingId: 'jadual-tdee-rujukan',
      queries: ['kalkulator tdee malaysia', 'cara kira tdee'],
      banned: /\b(free|gratis|percuma)\b/i,
      paths: {
        macro: '/ms/macro-calculator',
        protein: '/ms/protein-calculator',
        deficit: '/ms/calorie-deficit-calculator',
        bmi: '/ms/bmi-calculator',
      },
    },
    th: {
      metaTitle: 'เครื่องคำนวณ TDEE: แคลอรี่ต่อวันและงบรายสัปดาห์ | Nutree',
      h1: 'เครื่องคำนวณ TDEE',
      guide: TDEE_TH_GUIDE,
      headingId: 'tarang-tdee',
      queries: ['หาค่า tdee', 'คำนวณ tdee ลดน้ำหนัก'],
      banned: /\bfree\b|ฟรี/i,
      paths: {
        macro: '/th/macro-calculator',
        protein: '/th/protein-calculator',
        deficit: '/th/calorie-deficit-calculator',
        bmi: '/th/bmi-calculator',
      },
    },
  } as const;

  const woman: TdeeInput = { sex: 'female', age: 30, heightCm: 160, weightKg: 58, activity: 'light', goal: 'cut' };
  const man: TdeeInput = { sex: 'male', age: 30, heightCm: 170, weightKg: 70, activity: 'light', goal: 'cut' };
  const womanResult = calculateTdee(woman);
  const manResult = calculateTdee(man);
  assert.ok(womanResult && manResult);

  for (const language of ['id', 'ms', 'th'] as const) {
    const spec = locked[language];
    const copy = TDEE_COPY[language];
    const guide = copy.guide;
    assert.ok(guide);
    assert.equal(guide, spec.guide);
    assert.equal(copy.metaTitle, spec.metaTitle);
    assert.equal(copy.h1, spec.h1);
    assert.ok([...copy.metaDescription].length <= 160, `${language} description length`);
    assert.doesNotMatch(copy.metaDescription, spec.banned);

    const count = language === 'th' ? thaiWordCount : wordCount;
    const leads = [
      guide.meaning,
      guide.activityIntro,
      guide.example[0] ?? '',
      guide.referenceTables?.intro ?? '',
      guide.use[0] ?? '',
      guide.faqIntro ?? '',
      [
        guide.next.before,
        guide.next.macro,
        guide.next.between,
        guide.next.protein,
        guide.next.after,
        guide.next.banking,
        guide.next.end,
        guide.next.bmiBefore,
        guide.next.bmi,
        guide.next.bmiAfter,
      ].join(''),
    ];
    for (const lead of leads) {
      const n = count(lead);
      assert.ok(n >= 40 && n <= 65, `${language} ${n}: ${lead}`);
    }

    const pal =
      language === 'id'
        ? [
            ['1,40–1,69', '1,55'],
            ['1,70–1,99', '1,85'],
            ['2,00–2,40', '2,20'],
          ]
        : [
            ['1.40–1.69', '1.55'],
            ['1.70–1.99', '1.85'],
            ['2.00–2.40', '2.20'],
          ];
    assert.deepEqual(
      guide.activityRows.map((row) => [row.band, row.midpoint]),
      pal,
    );
    assert.equal(guide.activityRows[0]?.midpoint, localeProse(language, PAL.light.mid, 2));
    assert.equal(guide.activityRows[1]?.midpoint, localeProse(language, PAL.moderate.mid, 2));
    assert.equal(guide.activityRows[2]?.midpoint, localeProse(language, PAL.vigorous.mid, 2));

    const exampleText = guide.example.join('\n');
    for (const figure of [
      localeProse(language, mifflinStJeor(woman.sex, woman.weightKg, woman.heightCm, woman.age)),
      localeProse(language, womanResult.bmr),
      localeProse(language, womanResult.tdee),
      `${localeProse(language, womanResult.tdeeLow)}–${localeProse(language, womanResult.tdeeHigh)}`,
      localeProse(language, womanResult.target),
      localeProse(language, womanResult.weeklyBudget),
      `${womanResult.proteinLow}–${womanResult.proteinHigh}`,
      localeProse(language, mifflinStJeor(man.sex, man.weightKg, man.heightCm, man.age), 1),
      localeProse(language, manResult.bmr),
      localeProse(language, manResult.tdee),
      `${localeProse(language, manResult.tdeeLow)}–${localeProse(language, manResult.tdeeHigh)}`,
      localeProse(language, manResult.target),
      localeProse(language, manResult.weeklyBudget),
      `${manResult.proteinLow}–${manResult.proteinHigh}`,
    ]) {
      assert.ok(exampleText.includes(figure), `${language} ${figure}`);
    }

    const tables = guide.referenceTables;
    assert.ok(tables);
    assert.equal(tables.headingId, spec.headingId);
    assert.equal(tables.tables.length, 2);
    assert.deepEqual(
      tables.tables[0]?.rows.map((row) => row.weightKg),
      [45, 50, 55, 60, 65],
    );
    assert.deepEqual(
      tables.tables[1]?.rows.map((row) => row.weightKg),
      [55, 60, 70, 80, 90],
    );
    for (const table of tables.tables) {
      for (const row of table.rows) {
        const light = calculateTdee({
          sex: table.sex,
          age: table.age,
          heightCm: table.heightCm,
          weightKg: row.weightKg,
          activity: 'light',
          goal: 'cut',
        });
        const moderate = calculateTdee({
          sex: table.sex,
          age: table.age,
          heightCm: table.heightCm,
          weightKg: row.weightKg,
          activity: 'moderate',
          goal: 'recomp',
        });
        assert.ok(light && moderate, `${language} ${table.caption} ${row.weightKg}`);
        assert.equal(row.bmr, light.bmr);
        assert.equal(row.tdeeLight, light.tdee);
        assert.equal(row.cut, light.target);
        assert.equal(row.tdeeModerate, moderate.tdee);
        assert.equal(row.proteinLow, light.proteinLow);
        assert.equal(row.proteinHigh, light.proteinHigh);
      }
    }

    assert.ok(guide.faq.length >= 6 && guide.faq.length <= 7);
    const questions = guide.faq.map((item) => item.question.toLocaleLowerCase(language)).join('\n');
    for (const query of spec.queries) {
      assert.ok(questions.includes(query), `${language} ${query}`);
    }

    assert.equal(tdeeNextHrefs(language).macro, spec.paths.macro);
    assert.equal(tdeeNextHrefs(language).protein, spec.paths.protein);
    assert.equal(tdeeNextHrefs(language).third, spec.paths.deficit);
    assert.equal(tdeeNextHrefs(language).bmi, spec.paths.bmi);

    const html = renderToStaticMarkup(createElement(TdeeCalculatorPage, { language }));
    const faqCount = jsonLdFaqCount(html);
    assert.equal(faqCount, guide.faq.length);
    assert.ok(faqCount >= 6 && faqCount <= 7, `${language} FAQPage items: ${faqCount}`);
    const ids = h2Ids(html);
    assert.equal(new Set(ids).size, ids.length, ids.join(', '));
    for (const id of [
      'what-it-means',
      'activity-levels',
      'worked-example',
      spec.headingId,
      'how-to-use',
      'faq',
      'next-steps',
    ]) {
      assert.ok(ids.includes(id), `${language} ${id}`);
    }
    for (const id of ids) {
      assert.match(id, /^[a-z0-9-]+$/, `${language} h2 id ${id}`);
    }
    assert.match(html, new RegExp(`<h1[^>]*>${copy.h1}</h1>`));
    assert.ok(html.includes(`href="${spec.paths.macro}"`));
    assert.ok(html.includes(`href="${spec.paths.protein}"`));
    assert.ok(html.includes(`href="${spec.paths.deficit}"`));
    assert.ok(html.includes(`href="${spec.paths.bmi}"`));
    assert.equal(html.includes('/blog/'), false);
    assert.equal(html.includes('/thuc-don-giam-can'), false);
    const firstFemale = tables.tables[0]?.rows[0];
    const lastMale = tables.tables[1]?.rows[4];
    assert.ok(firstFemale && lastMale);
    for (const figure of [
      localeProse(language, firstFemale.bmr),
      localeProse(language, firstFemale.tdeeLight),
      localeProse(language, firstFemale.cut),
      localeProse(language, firstFemale.tdeeModerate),
      `${firstFemale.proteinLow}–${firstFemale.proteinHigh}`,
      localeProse(language, lastMale.bmr),
      localeProse(language, lastMale.tdeeLight),
      localeProse(language, lastMale.cut),
      localeProse(language, lastMale.tdeeModerate),
      `${lastMale.proteinLow}–${lastMale.proteinHigh}`,
    ]) {
      assert.ok(html.includes(figure), `${language} table ${figure}`);
    }
    assert.doesNotMatch(JSON.stringify(guide), spec.banned);
    assert.doesNotMatch(html, spec.banned);
    assert.equal(hrefsFromHtml(html).some(isQuizHost), false);
  }

  const french = renderToStaticMarkup(createElement(TdeeCalculatorPage, { language: 'fr' }));
  assert.equal(french.includes('tabel-tdee-rujukan'), false);
  assert.equal(french.includes('jadual-tdee-rujukan'), false);
  assert.equal(french.includes('tarang-tdee'), false);
  assert.equal(french.includes('tdee-sanko'), false);
});

function japaneseWordCount(text: string): number {
  const segmenter = new Intl.Segmenter('ja', { granularity: 'word' });
  return [...segmenter.segment(text)].filter((part) => part.isWordLike).length;
}

test('Japanese TDEE guide matches calculateTdee, keeps title and H1, and links in-locale pages', () => {
  const copy = TDEE_COPY.ja;
  const guide = copy.guide;
  assert.ok(guide);
  assert.equal(guide, TDEE_JA_GUIDE);
  assert.equal(copy.metaTitle, 'TDEE計算ツール：1日の消費カロリーと週間予算 | Nutree');
  assert.equal(copy.h1, 'TDEE計算ツール');
  assert.ok([...copy.metaDescription].length <= 160);
  assert.doesNotMatch(copy.metaDescription, /無料|\bfree\b/i);

  const leads = [
    guide.meaning,
    guide.activityIntro,
    guide.example[0] ?? '',
    guide.referenceTables?.intro ?? '',
    guide.use[0] ?? '',
    guide.faqIntro ?? '',
    [
      guide.next.before,
      guide.next.macro,
      guide.next.between,
      guide.next.protein,
      guide.next.after,
      guide.next.banking,
      guide.next.end,
      guide.next.bmiBefore,
      guide.next.bmi,
      guide.next.bmiAfter,
      guide.next.articleBefore,
      guide.next.article,
      guide.next.articleAfter,
    ].join(''),
  ];
  for (const lead of leads) {
    const n = japaneseWordCount(lead);
    assert.ok(n >= 40 && n <= 65, `ja ${n}: ${lead}`);
  }

  assert.deepEqual(
    guide.activityRows.map((row) => [row.band, row.midpoint]),
    [
      ['1.40〜1.69', '1.55'],
      ['1.70〜1.99', '1.85'],
      ['2.00〜2.40', '2.20'],
    ],
  );
  assert.equal(guide.activityRows[0]?.midpoint, PAL.light.mid.toFixed(2));
  assert.equal(guide.activityRows[1]?.midpoint, PAL.moderate.mid.toFixed(2));
  assert.equal(guide.activityRows[2]?.midpoint, PAL.vigorous.mid.toFixed(2));

  const woman: TdeeInput = { sex: 'female', age: 30, heightCm: 160, weightKg: 58, activity: 'light', goal: 'cut' };
  const man: TdeeInput = { sex: 'male', age: 30, heightCm: 170, weightKg: 70, activity: 'light', goal: 'cut' };
  const womanResult = calculateTdee(woman);
  const manResult = calculateTdee(man);
  assert.ok(womanResult && manResult);
  const exampleText = guide.example.join('\n');
  for (const figure of [
    mifflinStJeor(woman.sex, woman.weightKg, woman.heightCm, woman.age).toLocaleString('ja'),
    womanResult.bmr.toLocaleString('ja'),
    womanResult.tdee.toLocaleString('ja'),
    `${womanResult.tdeeLow.toLocaleString('ja')}〜${womanResult.tdeeHigh.toLocaleString('ja')}`,
    womanResult.target.toLocaleString('ja'),
    womanResult.weeklyBudget.toLocaleString('ja'),
    `${womanResult.proteinLow}〜${womanResult.proteinHigh}`,
    mifflinStJeor(man.sex, man.weightKg, man.heightCm, man.age).toLocaleString('ja', {
      minimumFractionDigits: 1,
      maximumFractionDigits: 1,
    }),
    manResult.bmr.toLocaleString('ja'),
    manResult.tdee.toLocaleString('ja'),
    `${manResult.tdeeLow.toLocaleString('ja')}〜${manResult.tdeeHigh.toLocaleString('ja')}`,
    manResult.target.toLocaleString('ja'),
    manResult.weeklyBudget.toLocaleString('ja'),
    `${manResult.proteinLow}〜${manResult.proteinHigh}`,
  ]) {
    assert.ok(exampleText.includes(figure), figure);
  }

  const tables = guide.referenceTables;
  assert.ok(tables);
  assert.equal(tables.headingId, 'tdee-sanko');
  assert.equal(tables.tables.length, 2);
  for (const table of tables.tables) {
    for (const row of table.rows) {
      const light = calculateTdee({
        sex: table.sex,
        age: table.age,
        heightCm: table.heightCm,
        weightKg: row.weightKg,
        activity: 'light',
        goal: 'cut',
      });
      const moderate = calculateTdee({
        sex: table.sex,
        age: table.age,
        heightCm: table.heightCm,
        weightKg: row.weightKg,
        activity: 'moderate',
        goal: 'recomp',
      });
      assert.ok(light && moderate, `${table.caption} ${row.weightKg}`);
      assert.equal(row.bmr, light.bmr);
      assert.equal(row.tdeeLight, light.tdee);
      assert.equal(row.cut, light.target);
      assert.equal(row.tdeeModerate, moderate.tdee);
      assert.equal(row.proteinLow, light.proteinLow);
      assert.equal(row.proteinHigh, light.proteinHigh);
    }
  }

  assert.ok(guide.faq.length >= 6 && guide.faq.length <= 7);
  const questions = guide.faq.map((item) => item.question).join('\n');
  assert.equal(questions.includes('TDEE計算'), true);

  assert.ok(getPostBySlug('ja', 'tdee-keisan-hoho'));
  assert.equal(tdeeNextHrefs('ja').macro, '/ja/macro-calculator');
  assert.equal(tdeeNextHrefs('ja').protein, '/ja/protein-calculator');
  assert.equal(tdeeNextHrefs('ja').third, '/ja/calorie-deficit-calculator');
  assert.equal(tdeeNextHrefs('ja').bmi, '/ja/bmi-calculator');

  const html = renderToStaticMarkup(createElement(TdeeCalculatorPage, { language: 'ja' }));
  assert.equal(html.includes(`>${copy.h1}</h1>`), true);
  const faqCount = jsonLdFaqCount(html);
  assert.equal(faqCount, guide.faq.length);
  const ids = h2Ids(html);
  assert.equal(new Set(ids).size, ids.length, ids.join(', '));
  for (const id of ['what-it-means', 'activity-levels', 'worked-example', 'tdee-sanko', 'how-to-use', 'faq', 'next-steps']) {
    assert.ok(ids.includes(id), id);
  }
  for (const id of ids) {
    assert.match(id, /^[a-z0-9-]+$/, id);
  }
  assert.equal(html.includes('href="/ja/macro-calculator"'), true);
  assert.equal(html.includes('href="/ja/protein-calculator"'), true);
  assert.equal(html.includes('href="/ja/calorie-deficit-calculator"'), true);
  assert.equal(html.includes('href="/ja/bmi-calculator"'), true);
  assert.equal(html.includes('href="/ja/blog/tdee-keisan-hoho"'), true);
  const firstFemale = tables.tables[0]?.rows[0];
  const lastMale = tables.tables[1]?.rows[4];
  assert.ok(firstFemale && lastMale);
  for (const figure of [
    firstFemale.bmr.toLocaleString('ja'),
    firstFemale.tdeeLight.toLocaleString('ja'),
    firstFemale.cut.toLocaleString('ja'),
    firstFemale.tdeeModerate.toLocaleString('ja'),
    `${firstFemale.proteinLow}–${firstFemale.proteinHigh}`,
    lastMale.bmr.toLocaleString('ja'),
    lastMale.tdeeLight.toLocaleString('ja'),
    lastMale.cut.toLocaleString('ja'),
    lastMale.tdeeModerate.toLocaleString('ja'),
    `${lastMale.proteinLow}–${lastMale.proteinHigh}`,
  ]) {
    assert.ok(html.includes(figure), figure);
  }
  assert.doesNotMatch(JSON.stringify(guide), /無料|\bfree\b/i);
  assert.doesNotMatch(html, /無料|\bfree\b/i);
  assert.equal(hrefsFromHtml(html).some(isQuizHost), false);

  const english = renderToStaticMarkup(createElement(TdeeCalculatorPage, { language: 'en' }));
  const korean = renderToStaticMarkup(createElement(TdeeCalculatorPage, { language: 'ko' }));
  assert.equal(english.includes('tdee-sanko'), false);
  assert.equal(korean.includes('tdee-sanko'), false);
  assert.equal(TDEE_COPY.en.metaTitle, 'TDEE calculator: daily calories and a weekly budget | Nutree');
  assert.equal(TDEE_COPY.en.h1, 'TDEE calculator');
  assert.equal(TDEE_COPY.ko.guide, undefined);
});
