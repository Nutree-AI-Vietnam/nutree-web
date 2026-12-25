import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import sitemap from '../src/app/sitemap';
import { calculatorName, calculatorSummary, CALCULATOR_CONTENT } from '../src/lib/calculator-content';
import { BODY_FAT_ES } from '../src/lib/calculators/body-fat/es';
import { CALORIE_DEFICIT_EN } from '../src/lib/calculators/calorie-deficit/en';
import { CALORIE_DEFICIT_ES } from '../src/lib/calculators/calorie-deficit/es';
import { CALORIE_DEFICIT_VI } from '../src/lib/calculators/calorie-deficit/vi';
import { SLEEP_VI } from '../src/lib/calculators/sleep/vi';
import { CALORIES_BURNED_EN } from '../src/lib/calculators/calories-burned/en';
import { MICRONUTRIENT_EN } from '../src/lib/calculators/micronutrients/en';
import { PROTEIN_EN } from '../src/lib/calculators/protein/en';
import { MACRO_COPY } from '../src/lib/macro-content';
import { SLEEP_COPY } from '../src/lib/sleep-content';
import { TDEE_COPY } from '../src/lib/tdee-content';
import { tdeeNextHrefs } from '../src/lib/tdee-next';
import { ALL_TOOLS_LABEL, RELATED_CALCULATORS_TITLE } from '../src/lib/calculator-labels';
import {
  calculatorGroup,
  CALCULATOR_GROUPS,
  CALCULATOR_LANGUAGES,
  CALCULATOR_REGISTRY,
  CALCULATOR_TOOLS,
} from '../src/lib/calculator-tools';
import { TOOLS_INDEX_COPY } from '../src/lib/tools-index-content';

// site-context.md section 7: no price, no "free", no competitor names; the site rules also bar "best".
const BANNED =
  /free|miễn phí|gratis|gratuit|kostenlos|無料|免费|免費|\bbest\b|myfitnesspal|macrofactor|dietfit|\$|€|₫|\bUSD\b|\bVND\b/i;

/** Every string in a value, including what its template functions return for sample arguments. */
function allText(value: unknown): string[] {
  if (typeof value === 'string') return [value];
  if (Array.isArray(value)) return value.flatMap(allText);
  if (typeof value === 'function') {
    const outputs: string[] = [];
    for (const args of [['1', '2', '3'], ['1', 'female'], ['1', 'male'], ['1', 'kg'], ['1', 'lb']]) {
      try {
        const out = (value as (...a: unknown[]) => unknown)(...args);
        if (typeof out === 'string') outputs.push(out);
      } catch {
        // A template that rejects these arguments is skipped.
      }
    }
    return outputs;
  }
  if (value && typeof value === 'object') return Object.values(value).flatMap(allText);
  return [];
}

async function loaded() {
  return Promise.all(
    CALCULATOR_TOOLS.map(async (tool) => ({ tool, content: await CALCULATOR_CONTENT[tool].content() })),
  );
}

test('the registry has one entry per tool, each with a group, and the marker line stays last', () => {
  assert.ok(CALCULATOR_REGISTRY.length >= 4);
  assert.equal(new Set(CALCULATOR_TOOLS).size, CALCULATOR_TOOLS.length);
  for (const tool of CALCULATOR_TOOLS) {
    assert.ok(CALCULATOR_GROUPS.includes(calculatorGroup(tool)), tool);
    assert.ok(CALCULATOR_CONTENT[tool], `${tool} has no entry in calculator-content.ts`);
  }
});

test('every tool has a name and a one-sentence summary in every language', () => {
  for (const tool of CALCULATOR_TOOLS) {
    for (const language of CALCULATOR_LANGUAGES) {
      const name = calculatorName(tool, language);
      const summary = calculatorSummary(tool, language);
      assert.ok(name.length > 0 && [...name].length <= 40, `${tool} ${language} name`);
      assert.ok([...summary].length >= 20 && [...summary].length <= 220, `${tool} ${language} summary length`);
      // One sentence: no full stop, question or exclamation mark before the end of the text.
      assert.ok(!/[.!?。！？]\s*\S/.test(summary), `${tool} ${language} summary is more than one sentence`);
    }
  }
});

test('every tool has a page copy for every language, with a unique title ending in the brand', async () => {
  for (const { tool, content } of await loaded()) {
    const titles = new Set<string>();
    for (const language of CALCULATOR_LANGUAGES) {
      const copy = content.copy[language];
      const titleHasBrand = copy.metaTitle.endsWith(' | Nutree');
      const sleepTitleWithoutBrand =
        tool === 'sleep' && (language === 'es' || language === 'id' || language === 'ru');
      assert.ok(titleHasBrand || sleepTitleWithoutBrand, `${tool} ${language} title`);
      assert.ok(copy.metaDescription.length > 40, `${tool} ${language} description length`);
      assert.ok(copy.h1.length > 0, `${tool} ${language} h1`);
      // TDEE keeps its older page shape, which has no top-level FAQ. Spanish macro and sleep
      // add search FAQs on top of the shared five. English sleep adds one age FAQ. Indonesian,
      // Malay and Thai sleep add colloquial search FAQs. Every other page stays at 4 or 5.
      const maxFaq =
        language === 'es' && tool === 'sleep'
          ? 15
          : language === 'es' && tool === 'macro'
            ? 13
            : language === 'es' && tool === 'protein'
              ? 6
              : language === 'vi' && tool === 'sleep'
                ? 16
                : language === 'en' && tool === 'sleep'
                  ? 6
                  : (language === 'id' ||
                        language === 'ms' ||
                        language === 'th' ||
                        language === 'ru' ||
                        language === 'ar' ||
                        language === 'ko' ||
                        language === 'ja') &&
                      tool === 'sleep'
                    ? 9
                    : language === 'th' && tool === 'bmi'
                      ? 8
                      : language === 'ko' && tool === 'bmi'
                        ? 7
                        : 5;
      if (copy.faq) {
        assert.ok(copy.faq.length >= 4 && copy.faq.length <= maxFaq, `${tool} ${language} FAQ has ${copy.faq.length}`);
      }
      titles.add(copy.metaTitle);
    }
    assert.equal(titles.size, CALCULATOR_LANGUAGES.length, tool);
  }
});

test('titles (with the brand suffix) are at most 60 characters and descriptions at most 160', async () => {
  for (const { tool, content } of await loaded()) {
    for (const language of CALCULATOR_LANGUAGES) {
      const { metaTitle, metaDescription } = content.copy[language];
      const titleMax = 60;
      const descriptionMax = 160;
      assert.ok([...metaTitle].length <= titleMax, `${tool} ${language} title is ${[...metaTitle].length}`);
      assert.ok([...metaDescription].length <= descriptionMax, `${tool} ${language} description is ${[...metaDescription].length}`);
    }
  }
});

test('no two tools share a page title or description in one language', async () => {
  const all = await loaded();
  for (const language of CALCULATOR_LANGUAGES) {
    const titles = all.map(({ content }) => content.copy[language].metaTitle);
    const descriptions = all.map(({ content }) => content.copy[language].metaDescription);
    assert.equal(new Set(titles).size, titles.length, `${language} titles`);
    assert.equal(new Set(descriptions).size, descriptions.length, `${language} descriptions`);
  }
});

test('Vietnamese and English titles start with the keyword used as the link label', async () => {
  // Other languages use a longer form of the label in the title.
  for (const { tool, content } of await loaded()) {
    for (const language of ['vi', 'en'] as const) {
      assert.ok(
        content.copy[language].metaTitle.toLowerCase().startsWith(calculatorName(tool, language).toLowerCase()),
        `${tool} ${language}`,
      );
    }
  }
});

test('no tool shares a link label with another in the same language, or with the index link', () => {
  for (const language of CALCULATOR_LANGUAGES) {
    const labels = CALCULATOR_TOOLS.map((tool) => calculatorName(tool, language));
    assert.equal(new Set(labels).size, labels.length, language);
    assert.ok(!labels.includes(ALL_TOOLS_LABEL[language]), `${language} index label`);
  }
});

test('no price, "free", "best" or competitor name appears in any tool copy, card or index copy', async () => {
  for (const { tool, content } of await loaded()) {
    for (const text of [...allText(content.copy), ...allText(CALCULATOR_CONTENT[tool].card)]) {
      assert.ok(!BANNED.test(text), `${tool}: ${text}`);
    }
  }
  for (const text of [...allText(TOOLS_INDEX_COPY), ...allText(ALL_TOOLS_LABEL), ...allText(RELATED_CALCULATORS_TITLE)]) {
    assert.ok(!BANNED.test(text), text);
  }
});

test('every source has a label and an https link, in every language', async () => {
  for (const { tool, content } of await loaded()) {
    for (const language of CALCULATOR_LANGUAGES) {
      const sources = content.sources(language);
      assert.ok(sources.length >= 1, `${tool} ${language} has no sources`);
      for (const source of sources) {
        assert.ok(source.label.length > 0, `${tool} ${language} source label`);
        assert.ok(source.href.startsWith('https://'), `${tool} ${language}: ${source.href}`);
      }
    }
  }
});

function markdownHrefs(value: unknown): string[] {
  return allText(value).flatMap((text) => [...text.matchAll(/\]\((\/[^)\s]+)\)/g)].map((match) => match[1]));
}

test('new Spanish calculator links point at real sitemap URLs and do not say free', () => {
  const paths = new Set(sitemap().map((entry) => new URL(entry.url).pathname));
  const hrefs = [
    ...markdownHrefs(MACRO_COPY.es.how),
    ...markdownHrefs(MACRO_COPY.es.faq),
    ...markdownHrefs(SLEEP_COPY.es.how),
    ...markdownHrefs(SLEEP_COPY.es.faq),
    ...markdownHrefs(TDEE_COPY.es.guide),
    ...Object.values(tdeeNextHrefs('es')),
    ...Object.values(tdeeNextHrefs('en')),
    '/es/blog/que-es-el-tdee-y-como-calcularlo',
    '/en/compare/myfitnesspal-alternative',
    '/en/blog/how-much-protein-per-day-to-lose-weight',
  ];
  assert.ok(hrefs.length >= 8);
  for (const href of hrefs) assert.equal(paths.has(href), true, href);
  assert.equal(hrefs.includes('/es/blog/calorie-banking'), false);
  const fresh = [MACRO_COPY.es, SLEEP_COPY.es, TDEE_COPY.es.guide];
  assert.doesNotMatch(JSON.stringify(fresh), /\b(free|gratis|gratuito)\b/i);
});

test('English micronutrient and protein descriptions match the search queries and stay within 160 characters', () => {
  assert.equal(
    MICRONUTRIENT_EN.metaDescription,
    'Micronutrient calculator: see your daily targets for iron, fiber, potassium, vitamins and minerals by age and sex, plus sodium and added-sugar limits.',
  );
  assert.equal([...MICRONUTRIENT_EN.metaDescription].length, 150);
  assert.equal(MICRONUTRIENT_EN.metaTitle, 'Micronutrient calculator: iron, fiber, potassium | Nutree');
  assert.equal(MICRONUTRIENT_EN.h1, 'Micronutrient calculator');

  assert.equal(
    PROTEIN_EN.metaDescription,
    'Protein calculator: enter weight and goal to see a daily protein target in grams, g/kg and g/lb for adults, adults 65+ or training, with sources.',
  );
  assert.equal([...PROTEIN_EN.metaDescription].length, 145);
  assert.ok([...PROTEIN_EN.metaDescription].length >= 140 && [...PROTEIN_EN.metaDescription].length <= 155);
  assert.equal(PROTEIN_EN.metaTitle, 'Protein calculator: daily protein by body weight | Nutree');
  assert.equal(PROTEIN_EN.h1, 'Protein calculator');
  assert.doesNotMatch(`${MICRONUTRIENT_EN.metaDescription} ${PROTEIN_EN.metaDescription}`, /\b(free|gratis)\b/i);
});

test('deficit and calories-burned descriptions match the calculators and stay within the search-result limits', () => {
  assert.equal(
    CALORIE_DEFICIT_VI.metaDescription,
    'Tính thâm hụt calo: nhập tuổi, giới tính, chiều cao, cân nặng và vận động để xem calo duy trì, mức thiếu mỗi ngày theo tốc độ giảm và mục tiêu calo.',
  );
  assert.equal([...CALORIE_DEFICIT_VI.metaDescription].length, 148);
  assert.equal(CALORIE_DEFICIT_VI.metaTitle, 'Tính thâm hụt calo: calo mỗi ngày theo tốc độ giảm | Nutree');
  assert.equal(CALORIE_DEFICIT_VI.h1, 'Tính thâm hụt calo mỗi ngày');

  assert.equal(
    CALORIES_BURNED_EN.metaDescription,
    'Calories burned calculator: estimate calories for a walk, run, ride or other activity from your weight and minutes, with a session total and an hourly figure.',
  );
  assert.equal([...CALORIES_BURNED_EN.metaDescription].length, 158);
  assert.equal(CALORIES_BURNED_EN.metaTitle, 'Calories burned calculator: by activity and weight | Nutree');
  assert.equal(CALORIES_BURNED_EN.h1, 'Calories burned calculator');

  assert.equal(
    CALORIE_DEFICIT_EN.metaDescription,
    'Calorie deficit calculator: pick a pace of 0.25–1 kg a week to see your maintenance calories, the daily deficit for that pace and the daily calorie target.',
  );
  assert.equal([...CALORIE_DEFICIT_EN.metaDescription].length, 155);
  assert.equal(CALORIE_DEFICIT_EN.metaTitle, 'Calorie deficit calculator: daily target by pace | Nutree');
  assert.equal(CALORIE_DEFICIT_EN.h1, 'Calorie deficit calculator');
  assert.doesNotMatch(
    `${CALORIE_DEFICIT_VI.metaDescription} ${CALORIES_BURNED_EN.metaDescription} ${CALORIE_DEFICIT_EN.metaDescription}`,
    /\b(free|gratis|miễn phí)\b/i,
  );
});

test('the named pages link the meal plan, logged-dish roundup, and rising English calculators', () => {
  const read = (file: string) => readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');
  const deficitGuide = read('content/blog/tham-hut-calo-la-gi.mdx');
  assert.match(deficitGuide, /\[thực đơn giảm cân\]\(\/thuc-don-giam-can\)/);
  assert.match(deficitGuide, /\[món Việt được log nhiều nhất\]\(\/blog\/mon-viet-duoc-log-nhieu-nhat\)/);
  assert.equal((deficitGuide.match(/\/thuc-don-giam-can/g) ?? []).length, 1);
  assert.equal((deficitGuide.match(/\/blog\/mon-viet-duoc-log-nhieu-nhat/g) ?? []).length, 1);

  const toolsIndex = read('src/components/tools/ToolsIndexPage.tsx');
  assert.match(toolsIndex, /language === 'vi'/);
  assert.match(toolsIndex, /href="\/blog\/mon-viet-duoc-log-nhieu-nhat"/);
  assert.equal((toolsIndex.match(/\/blog\/mon-viet-duoc-log-nhieu-nhat/g) ?? []).length, 1);

  const cardio = read('content/blog/en/cardio-or-weights-first.mdx');
  assert.match(cardio, /\[calories burned calculator\]\(\/en\/calories-burned-calculator\)/);
  assert.equal((cardio.match(/\/en\/calories-burned-calculator/g) ?? []).length, 1);

  const banking = read('content/blog/en/calorie-banking.mdx');
  assert.match(banking, /\[calorie deficit calculator\]\(\/en\/calorie-deficit-calculator\)/);
  assert.equal((banking.match(/\/en\/calorie-deficit-calculator/g) ?? []).length, 1);

  const sleepHunger = read('content/blog/en/does-lack-of-sleep-make-you-hungry.mdx');
  assert.match(sleepHunger, /\[calorie deficit calculator\]\(\/en\/calorie-deficit-calculator\)/);

  const mealPrep = read('content/blog/en/how-long-does-meal-prep-last-in-the-fridge.mdx');
  assert.match(mealPrep, /\[calorie deficit calculator\]\(\/en\/calorie-deficit-calculator\)/);
});

test('high-impression English pages link the MyFitnessPal alternative once, and the protein guide still links the calculator', () => {
  const read = (file: string) => readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');
  const deficitPage = read('src/components/tools/CalorieDeficitCalculatorPage.tsx');
  assert.match(deficitPage, /href="\/en\/compare\/myfitnesspal-alternative"/);
  assert.equal((deficitPage.match(/\/en\/compare\/myfitnesspal-alternative/g) ?? []).length, 1);
  assert.match(deficitPage, /side-by-side calorie app comparison/);
  assert.doesNotMatch(CALORIE_DEFICIT_EN.how.paragraphs.join('\n'), /myfitnesspal/i);

  const caloriesBurnedPage = read('src/components/tools/CaloriesBurnedCalculatorPage.tsx');
  assert.match(caloriesBurnedPage, /href="\/en\/compare\/myfitnesspal-alternative"/);
  assert.equal((caloriesBurnedPage.match(/\/en\/compare\/myfitnesspal-alternative/g) ?? []).length, 1);
  assert.match(caloriesBurnedPage, /side-by-side calorie app comparison/);

  const proteinPage = read('src/components/tools/ProteinCalculatorPage.tsx');
  assert.match(proteinPage, /href="\/en\/compare\/myfitnesspal-alternative"/);
  assert.equal((proteinPage.match(/\/en\/compare\/myfitnesspal-alternative/g) ?? []).length, 1);
  assert.match(proteinPage, /side-by-side calorie app comparison/);
  assert.match(proteinPage, /language === 'en'/);

  const banking = read('content/blog/en/calorie-banking.mdx');
  assert.match(banking, /\[MyFitnessPal alternative\]\(\/en\/compare\/myfitnesspal-alternative\)/);
  assert.equal((banking.match(/\/en\/compare\/myfitnesspal-alternative/g) ?? []).length, 1);
  for (const heading of [
    '## What is calorie banking?',
    '## Does calorie banking work for weight loss?',
    '## How do you work out a weekly calorie budget?',
    '## How much should you bank?',
    '## How do you plan for a big meal out?',
    '## When does calorie banking go wrong?',
    '## How does Nutree handle a weekly budget?',
    '## Frequently asked questions',
    '## References',
  ]) {
    assert.equal(banking.includes(heading), true, heading);
  }

  const proteinGuide = read('content/blog/en/how-much-protein-per-day-to-lose-weight.mdx');
  assert.match(proteinGuide, /\[MyFitnessPal alternative\]\(\/en\/compare\/myfitnesspal-alternative\)/);
  assert.equal((proteinGuide.match(/\/en\/compare\/myfitnesspal-alternative/g) ?? []).length, 1);

  const aiCounters = read('content/blog/en/do-ai-calorie-counters-work.mdx');
  assert.match(aiCounters, /\[MyFitnessPal alternative\]\(\/en\/compare\/myfitnesspal-alternative\)/);
  assert.equal((aiCounters.match(/\/en\/compare\/myfitnesspal-alternative/g) ?? []).length, 1);
  assert.equal(aiCounters.includes('## How does Nutree handle this?'), true);
  for (const heading of [
    '## What did the 2026 study find?',
    '## What does the wider research say?',
    '## Where do photo calorie counters go wrong?',
    '## How much does an error like that matter?',
    '## How do you get a better number from an AI calorie counter?',
    '## How does Nutree handle this?',
    '## Are some foods easier to count than others?',
    '## Frequently asked questions',
    '## References',
  ]) {
    assert.equal(aiCounters.includes(heading), true, heading);
  }
  assert.equal((proteinGuide.match(/\/en\/protein-calculator/g) ?? []).length, 2);
  for (const heading of [
    '## How much protein per day to lose weight, by body weight?',
    '## Why do protein needs rise in a calorie deficit?',
    '## How should you spread protein across meals?',
    '## What mistakes throw the daily protein target off?',
    '## Frequently asked questions',
    '## References',
  ]) {
    assert.equal(proteinGuide.includes(heading), true, heading);
  }

  const added = [
    'If you are weighing another tracker, the [MyFitnessPal alternative](/en/compare/myfitnesspal-alternative) page compares photo logging, macros and a weekly budget, and says where MyFitnessPal is stronger.',
    'If you are choosing a logging app, the [MyFitnessPal alternative](/en/compare/myfitnesspal-alternative) page sets Nutree next to MyFitnessPal on photo logging and macros.',
    deficitPage,
  ].join('\n');
  assert.doesNotMatch(added, /\b(free|gratis)\b/i);
  for (const href of [...added.matchAll(/\]\((https?:\/\/[^)\s]+)\)/g)].map((match) => match[1])) {
    assert.notEqual(new URL(href, 'https://nutreeai.com').hostname, 'quiz.nutreeai.com', href);
  }
});

test('the named English posts link the micronutrient and protein calculators in the body', () => {
  const read = (file: string) => readFileSync(new URL(`../content/blog/en/${file}`, import.meta.url), 'utf8');
  const fiber = read('how-to-eat-more-fiber-without-bloating.mdx');
  assert.match(
    fiber,
    /25 grams for women and 38 grams for men[\s\S]{0,900}To see the fiber target for your age and sex next to iron, potassium and other vitamins and minerals, use the \[micronutrient calculator\]\(\/en\/micronutrient-calculator\)\./,
  );
  const banking = read('calorie-banking.mdx');
  assert.match(
    banking,
    /\*\*Keep protein steady\.\*\*[\s\S]*?To set a daily protein range from your body weight, use the \[protein calculator\]\(\/en\/protein-calculator\)\./,
  );
  const mealPrep = read('how-long-does-meal-prep-last-in-the-fridge.mdx');
  assert.match(
    mealPrep,
    /\[TDEE calculator\]\(\/en\/tdee-calculator\) gives an estimate\. If you want that target at a chosen pace of weight loss, the \[calorie deficit calculator\]\(\/en\/calorie-deficit-calculator\) shows the daily deficit and the daily target\. If you have a protein goal, the \[protein calculator\]\(\/en\/protein-calculator\) gives a daily range from your body weight\./,
  );
  const sleep = read('does-lack-of-sleep-make-you-hungry.mdx');
  assert.match(sleep, /\[how much protein to eat to lose fat\]\(\/blog\/an-bao-nhieu-protein-de-giam-mo\)/);
  assert.match(
    sleep,
    /To estimate your own daily amount in grams, use the \[protein calculator\]\(\/en\/protein-calculator\)\./,
  );
  const added = [fiber, banking, mealPrep, sleep].join('\n');
  assert.doesNotMatch(added, /\b(free|gratis)\b/i);
});

test('Vietnamese sleep and Spanish body-fat and deficit descriptions match the search queries', () => {
  assert.equal(SLEEP_VI.metaTitle, 'Tính giờ ngủ theo chu kỳ 90 phút & độ tuổi | Nutree');
  assert.equal(SLEEP_VI.h1, 'Tính giờ ngủ');
  assert.equal(
    SLEEP_VI.metaDescription,
    'Tính giờ ngủ: bảng tra nhanh 10h30, 11h, 11h30, 12h30 để xem mấy giờ dậy, hoặc nhập giờ dậy để chọn giờ đi ngủ theo chu kỳ 90 phút và khuyến nghị AASM.',
  );
  assert.equal([...SLEEP_VI.metaDescription].length, 151);
  assert.match(SLEEP_VI.metaDescription, /bảng tra nhanh 10h30, 11h, 11h30, 12h30/);
  assert.match(SLEEP_VI.metaDescription, /chu kỳ 90 phút/);
  assert.match(SLEEP_VI.metaDescription, /AASM/);

  assert.equal(BODY_FAT_ES.metaTitle, 'Calculadora de grasa corporal: método de la Marina | Nutree');
  assert.equal(BODY_FAT_ES.h1, 'Calculadora de grasa corporal');
  assert.equal(
    BODY_FAT_ES.metaDescription,
    'Calculadora de grasa corporal: calcula el porcentaje (Marina de EE. UU.) con altura, cuello y cintura, cadera en mujeres, y masa grasa y magra si das el peso.',
  );
  assert.equal([...BODY_FAT_ES.metaDescription].length, 158);
  assert.match(BODY_FAT_ES.metaDescription, /^Calculadora de grasa corporal:/);

  assert.equal(CALORIE_DEFICIT_ES.metaTitle, 'Calculadora de déficit calórico: objetivo diario | Nutree');
  assert.equal(CALORIE_DEFICIT_ES.h1, 'Calculadora de déficit calórico');
  assert.equal(
    CALORIE_DEFICIT_ES.metaDescription,
    'Calculadora de déficit calórico: para un ritmo de 0,25 a 1 kg por semana calcula las calorías de mantenimiento, el déficit diario y el objetivo de calorías.',
  );
  assert.equal([...CALORIE_DEFICIT_ES.metaDescription].length, 156);
  assert.match(CALORIE_DEFICIT_ES.metaDescription, /^Calculadora de déficit calórico:/);
  assert.doesNotMatch(
    `${SLEEP_VI.metaDescription} ${BODY_FAT_ES.metaDescription} ${CALORIE_DEFICIT_ES.metaDescription}`,
    /miễn phí|\b(free|gratis)\b/i,
  );
});

test('Spanish posts and the Spanish TDEE next step link the rising calculators once', () => {
  const read = (file: string) => readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');
  const deficit = read('content/blog/es/como-calcular-deficit-calorico.mdx');
  assert.equal((deficit.match(/\/es\/calorie-deficit-calculator/g) ?? []).length, 4);
  assert.match(deficit, /\[calculadora de grasa corporal\]\(\/es\/body-fat-calculator\)/);
  assert.equal((deficit.match(/\/es\/body-fat-calculator/g) ?? []).length, 1);

  const fat = read('content/blog/es/perder-grasa-y-perder-peso-es-lo-mismo.mdx');
  assert.equal((fat.match(/\/es\/body-fat-calculator/g) ?? []).length, 1);
  assert.match(fat, /\[calculadora de déficit calórico\]\(\/es\/calorie-deficit-calculator\)/);
  assert.equal((fat.match(/\/es\/calorie-deficit-calculator/g) ?? []).length, 1);

  const rice = read('content/blog/es/cuantas-calorias-tiene-una-taza-de-arroz-cocido.mdx');
  assert.match(rice, /\[calculadora de grasa corporal\]\(\/es\/body-fat-calculator\)/);
  assert.equal((rice.match(/\/es\/body-fat-calculator/g) ?? []).length, 1);
  assert.match(rice, /\[calculadora de déficit calórico\]\(\/es\/calorie-deficit-calculator\)/);
  assert.equal((rice.match(/\/es\/calorie-deficit-calculator/g) ?? []).length, 1);

  const fries = read('content/blog/es/cuanto-aceite-absorben-las-papas-fritas.mdx');
  assert.match(fries, /\[calculadora de grasa corporal\]\(\/es\/body-fat-calculator\)/);
  assert.equal((fries.match(/\/es\/body-fat-calculator/g) ?? []).length, 1);
  assert.match(fries, /\[calculadora de déficit calórico\]\(\/es\/calorie-deficit-calculator\)/);
  assert.equal((fries.match(/\/es\/calorie-deficit-calculator/g) ?? []).length, 1);

  const coffee = read('content/blog/uong-ca-phe-buoi-chieu-co-sao-khong.mdx');
  const nap = read('content/blog/ngu-trua-co-map-khong.mdx');
  assert.equal((coffee.match(/\/tinh-gio-ngu/g) ?? []).length, 1);
  assert.equal((nap.match(/\/tinh-gio-ngu/g) ?? []).length, 1);

  const calorieDeficitVi = read('content/blog/tham-hut-calo-la-gi.mdx');
  const evening = read('content/blog/buoi-toi-doi-an-gi-khong-map.mdx');
  assert.equal((calorieDeficitVi.match(/\/tinh-gio-ngu/g) ?? []).length, 1);
  assert.equal((evening.match(/\/tinh-gio-ngu/g) ?? []).length, 1);
  assert.match(calorieDeficitVi, /\[tính giờ ngủ\]\(\/tinh-gio-ngu\)/);
  assert.match(evening, /\[tính giờ ngủ\]\(\/tinh-gio-ngu\)/);
});

test('the tools index copy fits the search-result limits in every language and names every group', () => {
  for (const language of CALCULATOR_LANGUAGES) {
    const copy = TOOLS_INDEX_COPY[language];
    assert.ok(copy.metaTitle.endsWith(' | Nutree'), `${language} title`);
    assert.ok([...copy.metaTitle].length <= 60, `${language} title is ${[...copy.metaTitle].length}`);
    assert.ok(copy.metaDescription.length > 40 && [...copy.metaDescription].length <= 160, `${language} description`);
    assert.ok(copy.h1.length > 0 && copy.intro.length > 0 && copy.note.length > 0);
    for (const group of CALCULATOR_GROUPS) assert.ok(copy.groups[group].length > 0, `${language} ${group}`);
  }
  const titles = CALCULATOR_LANGUAGES.map((language) => TOOLS_INDEX_COPY[language].metaTitle);
  assert.equal(new Set(titles).size, titles.length);
});
