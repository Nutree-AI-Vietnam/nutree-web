import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement, isValidElement, type ReactElement, type ReactNode } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { EnSleepQuickTables } from '../src/components/tools/EnSleepQuickTables';
import { IdSleepQuickTables } from '../src/components/tools/IdSleepQuickTables';
import { MsSleepQuickTables } from '../src/components/tools/MsSleepQuickTables';
import { SleepCalculatorPage } from '../src/components/tools/SleepCalculatorPage';
import { ThSleepQuickTables } from '../src/components/tools/ThSleepQuickTables';
import { ViSleepQuickTables } from '../src/components/tools/ViSleepQuickTables';
import { SLEEP_EN } from '../src/lib/calculators/sleep/en';
import { SLEEP_ES } from '../src/lib/calculators/sleep/es';
import { SLEEP_ID } from '../src/lib/calculators/sleep/id';
import { SLEEP_MS } from '../src/lib/calculators/sleep/ms';
import { SLEEP_TH } from '../src/lib/calculators/sleep/th';
import { SLEEP_VI } from '../src/lib/calculators/sleep/vi';
import { calculatorStructuredData } from '../src/lib/calculator-structured-data';
import { CALCULATOR_LANGUAGES } from '../src/lib/calculator-tools';
import { SLEEP_COPY } from '../src/lib/sleep-content';
import {
  AGE_GROUPS,
  calculateSleepTimes,
  CYCLE_MINUTES,
  formatClock,
  parseClock,
  RECOMMENDATIONS,
  type SleepInput,
} from '../src/lib/sleep';
import { hrefsFromHtml } from './quiz-link';

const adultWake: SleepInput = { ageGroup: 'adult', mode: 'wake', clock: '07:00', latencyMinutes: 15 };
const times = (options: Array<{ time: number }> | undefined) => options?.map((option) => formatClock(option.time, false));

test('recommended durations follow the AASM statements', () => {
  assert.deepEqual(RECOMMENDATIONS.adult, { minHours: 7, maxHours: null, options: [7, 8, 9] });
  assert.deepEqual(RECOMMENDATIONS.teen, { minHours: 8, maxHours: 10, options: [8, 9, 10] });
  assert.deepEqual(RECOMMENDATIONS.child, { minHours: 9, maxHours: 12, options: [9, 10, 11, 12] });
  for (const group of AGE_GROUPS) {
    const { minHours, maxHours, options } = RECOMMENDATIONS[group];
    assert.equal(options[0], minHours);
    if (maxHours !== null) assert.equal(options[options.length - 1], maxHours);
  }
  assert.equal(CYCLE_MINUTES, 90);
});

test('known value: adult waking at 07:00, 15 minutes to fall asleep', () => {
  const result = calculateSleepTimes(adultWake);
  assert.ok(result);
  // 07:00 − 7 h − 15 min = 23:45; 8 h → 22:45; 9 h → 21:45.
  assert.deepEqual(times(result.durations), ['23:45', '22:45', '21:45']);
  assert.deepEqual(result.durations.map((d) => d.hours), [7, 8, 9]);
  // 5 cycles = 7 h 30 → 23:15; 6 cycles = 9 h → 21:45.
  assert.deepEqual(times(result.cycles), ['23:15', '21:45']);
  assert.deepEqual(result.cycles.map((c) => c.sleepMinutes), [450, 540]);
});

test('known value: adult going to bed at 23:00, 15 minutes to fall asleep, wraps past midnight', () => {
  const result = calculateSleepTimes({ ...adultWake, mode: 'bed', clock: '23:00' });
  assert.ok(result);
  // 23:00 + 15 min + 7 h = 06:15; 8 h → 07:15; 9 h → 08:15.
  assert.deepEqual(times(result.durations), ['06:15', '07:15', '08:15']);
  // 5 cycles: 23:00 + 0:15 + 7:30 = 06:45; 6 cycles: 08:15.
  assert.deepEqual(times(result.cycles), ['06:45', '08:15']);
});

test('midnight wrap, bedtime side: waking at 00:30 puts 8 hours of sleep at 16:15', () => {
  const result = calculateSleepTimes({ ...adultWake, clock: '00:30' });
  assert.ok(result);
  assert.equal(formatClock(result.durations[1].time, false), '16:15'); // 00:30 − 8:15 = −7:45 → 16:15
});

test('midnight wrap, wake side: 23:50 plus 30 minutes and 9 hours is 09:20', () => {
  const result = calculateSleepTimes({ ...adultWake, mode: 'bed', clock: '23:50', latencyMinutes: 30 });
  assert.ok(result);
  assert.equal(formatClock(result.durations[2].time, false), '09:20');
});

test('exactly midnight is 00:00 and 12:00 AM, never 24:00', () => {
  // 08:00 − 8 h = 00:00 exactly.
  const midnight = calculateSleepTimes({ ...adultWake, clock: '08:00', latencyMinutes: 0 });
  assert.ok(midnight);
  assert.equal(midnight.durations[1].time, 0);
  assert.equal(formatClock(0, false), '00:00');
  assert.equal(formatClock(0, true), '12:00 AM');
});

test('known value: child (6 to 12) waking at 06:45 with no time to fall asleep', () => {
  const result = calculateSleepTimes({ ageGroup: 'child', mode: 'wake', clock: '06:45', latencyMinutes: 0 });
  assert.ok(result);
  // 9 h → 21:45, 10 h → 20:45, 11 h → 19:45, 12 h → 18:45.
  assert.deepEqual(times(result.durations), ['21:45', '20:45', '19:45', '18:45']);
  assert.deepEqual(result.cycles, []);
});

test('known value: teenager going to bed at 22:00 with 20 minutes to fall asleep', () => {
  const result = calculateSleepTimes({ ageGroup: 'teen', mode: 'bed', clock: '22:00', latencyMinutes: 20 });
  assert.ok(result);
  // 22:00 + 20 min + 8 h = 06:20; 9 h → 07:20; 10 h → 08:20.
  assert.deepEqual(times(result.durations), ['06:20', '07:20', '08:20']);
  assert.deepEqual(result.cycles, []);
});

test('cycles are shown for adults only', () => {
  for (const ageGroup of ['child', 'teen'] as const) {
    assert.deepEqual(calculateSleepTimes({ ...adultWake, ageGroup })?.cycles, []);
  }
  assert.equal(calculateSleepTimes(adultWake)?.cycles.length, 2);
});

test('going to bed at the bedtime found for a wake time gives that wake time back', () => {
  for (const clock of ['00:00', '05:45', '07:00', '12:30', '23:59']) {
    for (const latencyMinutes of [0, 15, 45, 120]) {
      const bedtimes = calculateSleepTimes({ ...adultWake, clock, latencyMinutes });
      assert.ok(bedtimes);
      for (const option of bedtimes.durations) {
        const bed = formatClock(option.time, false);
        const wake = calculateSleepTimes({ ...adultWake, mode: 'bed', clock: bed, latencyMinutes });
        const match = wake?.durations.find((d) => d.hours === option.hours);
        assert.equal(match && formatClock(match.time, false), clock, `${clock} ${latencyMinutes} ${bed}`);
      }
    }
  }
});

test('12-hour and 24-hour formatting', () => {
  assert.equal(formatClock(7 * 60 + 5, false), '07:05');
  assert.equal(formatClock(23 * 60 + 45, false), '23:45');
  assert.equal(formatClock(7 * 60 + 5, true), '7:05 AM');
  assert.equal(formatClock(12 * 60, true), '12:00 PM');
  assert.equal(formatClock(12 * 60 + 30, true), '12:30 PM');
  assert.equal(formatClock(13 * 60, true), '1:00 PM');
  assert.equal(formatClock(23 * 60 + 45, true), '11:45 PM');
  assert.equal(formatClock(30, true), '12:30 AM');
});

test('parseClock accepts 24-hour HH:MM only', () => {
  assert.equal(parseClock('00:00'), 0);
  assert.equal(parseClock('07:30'), 450);
  assert.equal(parseClock('23:59'), 1439);
  for (const bad of ['', '7:30', '24:00', '12:60', '07:30:00', 'ab:cd', '07-30', ' 07:30']) {
    assert.equal(parseClock(bad), null, bad);
  }
});

test('invalid input gives no result', () => {
  assert.equal(calculateSleepTimes({ ...adultWake, clock: '' }), null);
  assert.equal(calculateSleepTimes({ ...adultWake, clock: '25:00' }), null);
  assert.equal(calculateSleepTimes({ ...adultWake, ageGroup: 'infant' as never }), null);
  assert.equal(calculateSleepTimes({ ...adultWake, latencyMinutes: -1 }), null);
  assert.equal(calculateSleepTimes({ ...adultWake, latencyMinutes: 121 }), null);
  assert.equal(calculateSleepTimes({ ...adultWake, latencyMinutes: 10.5 }), null);
  assert.equal(calculateSleepTimes({ ...adultWake, latencyMinutes: Number.NaN }), null);
  assert.ok(calculateSleepTimes({ ...adultWake, latencyMinutes: 0 }));
  assert.ok(calculateSleepTimes({ ...adultWake, latencyMinutes: 120 }));
});

test('the Spanish sleep meta description is a snippet and the title and H1 stay put', () => {
  const length = [...SLEEP_ES.metaDescription].length;
  assert.ok(length >= 150 && length <= 160, `description is ${length}`);
  assert.equal(SLEEP_ES.metaTitle, 'Calculadora de sueño: hora de dormir y despertar | Nutree');
  assert.equal(SLEEP_ES.h1, 'Calculadora de sueño');
  assert.equal(
    SLEEP_ES.metaDescription,
    'Calculadora de sueño: si te acuestas a las 10, 11 o ahora, calcula a qué hora despertar en ciclos de 90 min (7, 7,5, 8 o 9 h) o cuántas horas duermes por edad.',
  );
  assert.equal(
    SLEEP_ES.intro,
    'Elige un grupo de edad, introduce la hora a la que necesitas despertar o a la que piensas acostarte y añade los minutos que tardas en dormirte, para ver horas que encajan con la cantidad de sueño recomendada, con las fuentes y los límites.',
  );
  assert.doesNotMatch(SLEEP_ES.metaDescription, /\b(free|gratis|gratuito)\b/i);
});

function elapsedHours(start: string, end: string): number {
  const from = parseClock(start);
  const to = parseClock(end);
  assert.ok(from !== null && to !== null);
  return ((to - from + 24 * 60) % (24 * 60)) / 60;
}

test('Spanish sleep FAQ answers exact hours across midnight and keeps other languages', () => {
  assert.equal(elapsedHours('22:00', '05:00'), 7);
  assert.equal(elapsedHours('22:00', '06:00'), 8);
  assert.equal(elapsedHours('00:00', '08:00'), 8);
  assert.equal(elapsedHours('23:00', '07:00'), 8);

  const asleep = calculateSleepTimes({ ageGroup: 'adult', mode: 'bed', clock: '23:00', latencyMinutes: 0 });
  const inBed = calculateSleepTimes({ ageGroup: 'adult', mode: 'bed', clock: '23:00', latencyMinutes: 15 });
  const midnight = calculateSleepTimes({ ageGroup: 'adult', mode: 'bed', clock: '00:00', latencyMinutes: 0 });
  assert.ok(asleep && inBed && midnight);
  assert.equal(formatClock(midnight.durations.find((item) => item.hours === 8)?.time ?? -1, false), '08:00');

  const answerFor = (fragment: string) => {
    const item = SLEEP_ES.faq.find((entry) => entry.question.includes(fragment));
    assert.ok(item, fragment);
    return item.answer;
  };
  assert.match(answerFor('22:00 y me despierto a las 05:00'), /7 horas/);
  assert.match(answerFor('22:00 y me despierto a las 06:00'), /8 horas/);
  assert.match(answerFor('00:00 y me despierto a las 08:00'), /8 horas/);
  assert.match(answerFor('00:00 y me despierto a las 08:00'), /08:00/);
  assert.match(answerFor('23:00 y me despierto a las 07:00'), /8 horas/);

  const wake = answerFor('¿A qué hora debo despertar');
  for (const option of [...asleep.durations, ...asleep.cycles, ...inBed.durations, ...inBed.cycles]) {
    const clock = formatClock(option.time, false);
    assert.ok(wake.includes(clock), clock);
  }
  assert.match(wake, /hora de acostarte/);
  assert.match(wake, /hora de despertar/);
  assert.match(wake, /AASM/);
  assert.match(wake, /NHLBI/);
  assert.match(wake, /15 minutos/);

  const how = SLEEP_ES.how.paragraphs.join('\n');
  for (const href of [
    '/es/protein-calculator',
    '/es/tdee-calculator',
    '/es/macro-calculator',
    '/es/calories-burned-calculator',
    '/es/water-intake-calculator',
  ]) {
    assert.ok(how.includes(`](${href})`), href);
  }
  assert.match(how, /22:00/);
  assert.match(how, /7 horas/);
  assert.match(how, /hora de acostarte/);
  assert.match(how, /hora de despertar/);
  assert.equal(SLEEP_ES.faq.length, 15);
  assert.equal(new Set(SLEEP_ES.faq.map((item) => item.question)).size, SLEEP_ES.faq.length);
  assert.deepEqual(
    SLEEP_ES.faq.slice(0, 10).map((item) => item.question),
    [
      '¿Cuántas horas de sueño necesito?',
      'Si despierto a las 06:30, ¿a qué hora debo acostarme?',
      '¿Un ciclo de sueño dura de verdad 90 minutos?',
      '¿Por qué no hay horas para bebés y niños pequeños?',
      '¿Puede esta herramienta ayudar con el insomnio o el mal sueño?',
      'Si me duermo a las 22:00 y me despierto a las 05:00, ¿cuántas horas duermo?',
      'Si me duermo a las 22:00 y me despierto a las 06:00, ¿cuántas horas duermo?',
      'Si me dormí a las 00:00 y me despierto a las 08:00, ¿cuántas horas dormí?',
      'Si me duermo a las 23:00 y me despierto a las 07:00, ¿cuántas horas duermo?',
      '¿A qué hora debo despertar si me duermo a las 23:00?',
    ],
  );
  assert.doesNotMatch(JSON.stringify({ how: SLEEP_ES.how, faq: SLEEP_ES.faq }), /\b(free|gratis|gratuito)\b/i);

  for (const language of CALCULATOR_LANGUAGES) {
    if (language === 'es' || language === 'vi') continue;
    if (language === 'en') {
      assert.equal(SLEEP_COPY.en.faq.length, 6, 'en FAQ');
      continue;
    }
    if (language === 'id' || language === 'ms' || language === 'th') {
      assert.equal(SLEEP_COPY[language].faq.length, 9, `${language} FAQ`);
      continue;
    }
    assert.equal(SLEEP_COPY[language].faq.length, 5, `${language} FAQ`);
    assert.equal(SLEEP_COPY[language].metaTitle.includes('22:00'), false, language);
  }
  assert.equal(SLEEP_COPY.en.how.paragraphs.length, 5);
  assert.equal(SLEEP_COPY.es.how.paragraphs.length, SLEEP_COPY.en.how.paragraphs.length + 1);
  assert.equal(SLEEP_COPY.en.h1, 'Sleep calculator');
});

function scheduleRow(mode: 'bed' | 'wake', clock: string, latencyMinutes: number): string[] {
  const result = calculateSleepTimes({ ageGroup: 'adult', mode, clock, latencyMinutes });
  assert.ok(result, `${mode} ${clock} ${latencyMinutes}`);
  const hours = Object.fromEntries(result.durations.map((option) => [option.hours, formatClock(option.time, false)]));
  const cycles = Object.fromEntries(result.cycles.map((option) => [option.cycles, formatClock(option.time, false)]));
  return [hours[7], cycles[5], hours[8], cycles[6]];
}

test('Spanish colloquial sleep FAQs match calculateSleepTimes and the 15-minute tables', () => {
  assert.deepEqual(scheduleRow('bed', '22:00', 15), ['05:15', '05:45', '06:15', '07:15']);
  assert.deepEqual(scheduleRow('bed', '22:30', 15), ['05:45', '06:15', '06:45', '07:45']);
  assert.deepEqual(scheduleRow('bed', '23:00', 15), ['06:15', '06:45', '07:15', '08:15']);
  assert.deepEqual(scheduleRow('bed', '23:30', 15), ['06:45', '07:15', '07:45', '08:45']);
  assert.deepEqual(scheduleRow('bed', '00:00', 15), ['07:15', '07:45', '08:15', '09:15']);
  assert.deepEqual(scheduleRow('bed', '01:00', 15), ['08:15', '08:45', '09:15', '10:15']);
  assert.deepEqual(scheduleRow('wake', '05:00', 15), ['21:45', '21:15', '20:45', '19:45']);
  assert.deepEqual(scheduleRow('wake', '05:30', 15), ['22:15', '21:45', '21:15', '20:15']);
  assert.deepEqual(scheduleRow('wake', '06:00', 15), ['22:45', '22:15', '21:45', '20:45']);
  assert.deepEqual(scheduleRow('wake', '06:30', 15), ['23:15', '22:45', '22:15', '21:15']);
  assert.deepEqual(scheduleRow('wake', '07:00', 15), ['23:45', '23:15', '22:45', '21:45']);
  assert.deepEqual(scheduleRow('wake', '08:00', 15), ['00:45', '00:15', '23:45', '22:45']);
  assert.deepEqual(scheduleRow('bed', '22:00', 0), ['05:00', '05:30', '06:00', '07:00']);
  assert.equal(elapsedHours('23:00', '06:00'), 7);
  assert.equal(elapsedHours('00:00', '06:00'), 6);
  assert.equal(elapsedHours('00:00', '07:00'), 7);

  const answerFor = (question: string) => {
    const item = SLEEP_ES.faq.find((entry) => entry.question === question);
    assert.ok(item, question);
    return item.answer;
  };

  const now = answerFor('Si me acuesto ahora, ¿a qué hora debo despertarme?');
  for (const clock of scheduleRow('bed', '22:00', 15)) assert.ok(now.includes(clock), clock);
  assert.match(now, /15 minutos/);
  assert.match(now, /22:00/);

  const ten = answerFor('Si me duermo a las 10 de la noche (22:00), ¿a qué hora debo despertar?');
  for (const clock of [...scheduleRow('bed', '22:00', 0), ...scheduleRow('bed', '22:00', 15)]) {
    assert.ok(ten.includes(clock), clock);
  }

  const eleven = answerFor('Si me duermo a las 11 y me levanto a las 6, ¿cuántas horas duermo?');
  assert.match(eleven, /7 horas/);
  assert.match(eleven, /AASM/);

  const midnight = answerFor('Si me duermo a las 12 (00:00) y me levanto a las 6 o a las 7, ¿cuántas horas duermo?');
  assert.match(midnight, /6 horas/);
  assert.match(midnight, /7 horas/);
  assert.match(midnight, /AASM/);

  const wake = answerFor('¿A qué hora debo acostarme si me levanto a las 5, a las 6 o a las 7?');
  for (const clock of ['05:00', '06:00', '07:00'] as const) {
    for (const time of scheduleRow('wake', clock, 15)) assert.ok(wake.includes(time), `${clock} ${time}`);
  }
  assert.match(wake, /15 minutos/);
  assert.match(wake, /horarios rápidos/);

  const data = calculatorStructuredData({
    tool: 'sleep',
    language: 'es',
    name: SLEEP_ES.h1,
    description: SLEEP_ES.metaDescription,
    faq: SLEEP_ES.faq,
  });
  const faq = data['@graph'].find((node) => node['@type'] === 'FAQPage');
  assert.ok(faq && 'mainEntity' in faq && faq.mainEntity);
  assert.equal(faq.mainEntity.length, SLEEP_ES.faq.length);
  for (const [index, item] of SLEEP_ES.faq.entries()) {
    assert.equal(faq.mainEntity[index]?.name, item.question);
    assert.equal(faq.mainEntity[index]?.acceptedAnswer.text, item.answer);
  }
});

test('Vietnamese sleep FAQ answers the clock pairs with the calculator latency and cycles', () => {
  assert.equal(SLEEP_VI.metaTitle, 'Tính giờ ngủ: giờ đi ngủ, giờ thức dậy theo tuổi | Nutree');
  assert.equal(SLEEP_VI.h1, 'Tính giờ ngủ');
  assert.equal(SLEEP_VI.faq.length, 16);
  assert.doesNotMatch(JSON.stringify(SLEEP_VI.faq), /miễn phí|\b(free|gratis)\b/i);
  assert.doesNotMatch(SLEEP_VI.metaDescription, /miễn phí|\b(free|gratis)\b/i);
  assert.ok([...SLEEP_VI.metaDescription].length <= 160);
  assert.match(SLEEP_VI.metaDescription, /bảng tra nhanh 10h30, 11h, 11h30, 12h30/);
  assert.match(SLEEP_VI.metaDescription, /chu kỳ 90 phút/);
  assert.match(SLEEP_VI.metaDescription, /AASM/);

  const answerFor = (fragment: string) => {
    const item = SLEEP_VI.faq.find((entry) => entry.question.includes(fragment));
    assert.ok(item, fragment);
    return item.answer;
  };

  const cases: Array<{ fragment: string; mode: 'bed' | 'wake'; clock: string }> = [
    { fragment: '22h ngủ', mode: 'bed', clock: '22:00' },
    { fragment: '23h ngủ', mode: 'bed', clock: '23:00' },
    { fragment: '11h30 ngủ', mode: 'bed', clock: '23:30' },
    { fragment: '0h ngủ', mode: 'bed', clock: '00:00' },
    { fragment: '5h30 dậy', mode: 'wake', clock: '05:30' },
    { fragment: '5h45 dậy', mode: 'wake', clock: '05:45' },
    { fragment: '6h dậy', mode: 'wake', clock: '06:00' },
    { fragment: '7h dậy', mode: 'wake', clock: '07:00' },
    { fragment: '10h30 (22h30) ngủ', mode: 'bed', clock: '22:30' },
    { fragment: '12h30 (0h30) ngủ', mode: 'bed', clock: '00:30' },
    { fragment: '1h sáng ngủ', mode: 'bed', clock: '01:00' },
  ];

  for (const item of cases) {
    const answer = answerFor(item.fragment);
    for (const latencyMinutes of [0, 15]) {
      const result = calculateSleepTimes({
        ageGroup: 'adult',
        mode: item.mode,
        clock: item.clock,
        latencyMinutes,
      });
      assert.ok(result, `${item.clock} ${latencyMinutes}`);
      for (const option of [...result.durations, ...result.cycles]) {
        const clock = formatClock(option.time, false);
        assert.ok(answer.includes(clock), `${item.fragment} ${latencyMinutes} ${clock}`);
      }
    }
    assert.match(answer, /15 phút/);
    assert.match(answer, /chu kỳ/);
  }
  assert.match(answerFor('11h30 ngủ'), /23:30/);
  assert.match(answerFor('0h ngủ'), /00:00/);
  assert.match(answerFor('12h'), /00:00/);
  assert.match(answerFor('10h30 (22h30) ngủ'), /22:30/);
  assert.match(answerFor('12h30 (0h30) ngủ'), /00:30/);
  assert.match(answerFor('1h sáng ngủ'), /01:00/);
  for (const question of [
    '10h30 (22h30) ngủ thì mấy giờ dậy?',
    '12h30 (0h30) ngủ thì mấy giờ dậy?',
    '1h sáng ngủ thì mấy giờ dậy?',
  ]) {
    assert.ok(
      SLEEP_VI.faq.some((item) => item.question === question),
      question,
    );
  }
  assert.equal(new Set(SLEEP_VI.faq.map((item) => item.question)).size, SLEEP_VI.faq.length);

  const data = calculatorStructuredData({
    tool: 'sleep',
    language: 'vi',
    name: SLEEP_VI.h1,
    description: SLEEP_VI.metaDescription,
    faq: SLEEP_VI.faq,
  });
  const faq = data['@graph'].find((node) => node['@type'] === 'FAQPage');
  assert.ok(faq && 'mainEntity' in faq && faq.mainEntity);
  assert.equal(faq.mainEntity.length, SLEEP_VI.faq.length);
  for (const [index, item] of SLEEP_VI.faq.entries()) {
    assert.equal(faq.mainEntity[index]?.name, item.question);
    assert.equal(faq.mainEntity[index]?.acceptedAnswer.text, item.answer);
  }
});

const BED_LABELS = [
  '21:00 (9h tối)',
  '22:00 (10h tối)',
  '22:30 (10h30 tối)',
  '23:00 (11h tối)',
  '23:30 (11h30 tối)',
  '00:00 (12h đêm)',
  '00:30 (12h30 đêm)',
  '01:00 (1h sáng)',
] as const;

const WAKE_LABELS = [
  '05:00 (5h sáng)',
  '05:30 (5h30 sáng)',
  '06:00 (6h sáng)',
  '06:30 (6h30 sáng)',
  '07:00 (7h sáng)',
  '08:00 (8h sáng)',
] as const;

const AGE_ROWS = [
  ['Trẻ em (6–12 tuổi)', '9–12 giờ'],
  ['Thanh thiếu niên (13–17 tuổi)', '8–10 giờ'],
  ['Người trưởng thành (từ 18 tuổi)', 'từ 7 giờ trở lên'],
] as const;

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

function expand(node: ReactNode): ReactNode {
  if (!isValidElement(node)) return node;
  if (typeof node.type === 'function') {
    const rendered = (node.type as (props: unknown) => ReactNode)(node.props);
    return expand(rendered);
  }
  return node;
}

function childNodes(node: ReactNode): ReactNode[] {
  const resolved = expand(node);
  if (!isValidElement(resolved)) return flatten(resolved).map(expand);
  return flatten((resolved as ReactElement<{ children?: ReactNode }>).props.children).map(expand);
}

function childElements(node: ReactNode): ReactElement<{ children?: ReactNode; id?: string; className?: string }>[] {
  return childNodes(node).filter(isValidElement) as ReactElement<{
    children?: ReactNode;
    id?: string;
    className?: string;
  }>[];
}

function textContent(node: ReactNode): string {
  const resolved = expand(node);
  if (resolved == null || typeof resolved === 'boolean') return '';
  if (typeof resolved === 'string' || typeof resolved === 'number') return String(resolved);
  if (Array.isArray(resolved)) return resolved.map(textContent).join('');
  if (isValidElement(resolved)) return textContent((resolved as ReactElement<{ children?: ReactNode }>).props.children);
  return '';
}

function findAll(
  node: ReactNode,
  type: string,
): ReactElement<{ children?: ReactNode; id?: string; className?: string }>[] {
  const resolved = expand(node);
  const found: ReactElement<{ children?: ReactNode; id?: string; className?: string }>[] = [];
  if (isValidElement(resolved) && resolved.type === type) {
    found.push(resolved as ReactElement<{ children?: ReactNode; id?: string; className?: string }>);
  }
  for (const child of childElements(resolved)) found.push(...findAll(child, type));
  return found;
}

function tableRows(table: ReactElement<{ children?: ReactNode }>): ReactElement<{ children?: ReactNode }>[] {
  const body = findAll(table, 'tbody')[0];
  assert.ok(body, 'tbody');
  return childElements(body).filter((child) => child.type === 'tr');
}

function rowCells(row: ReactElement<{ children?: ReactNode }>): string[] {
  return childElements(row)
    .filter((child) => child.type === 'th' || child.type === 'td')
    .map((cell) => textContent(cell));
}

test('ViSleepQuickTables renders computed bedtime, wake, and AASM rows', () => {
  assert.equal(SLEEP_VI.metaTitle, 'Tính giờ ngủ: giờ đi ngủ, giờ thức dậy theo tuổi | Nutree');
  assert.equal(SLEEP_VI.h1, 'Tính giờ ngủ');

  const tree = ViSleepQuickTables();
  const headings = findAll(tree, 'h2');
  assert.equal(headings.length, 1);
  assert.equal(headings[0]?.props.id, 'bang-tra-nhanh-gio-ngu');
  assert.equal(textContent(headings[0]!), 'Bảng tra nhanh giờ đi ngủ và giờ thức dậy');

  const intro = childElements(tree).find((child) => child.type === 'p');
  assert.ok(intro, 'intro');
  const introText = textContent(intro);
  const words = introText.split(/\s+/).filter(Boolean).length;
  assert.ok(words >= 40 && words <= 65, `intro is ${words} words: ${introText}`);
  assert.match(introText, /15 phút/);
  assert.match(introText, /7 giờ/);
  assert.match(introText, /5 chu kỳ/);
  assert.match(introText, /8 giờ/);
  assert.match(introText, /6 chu kỳ/);

  const tables = findAll(tree, 'table');
  assert.equal(tables.length, 3);

  const bedRows = tableRows(tables[0]!);
  assert.equal(bedRows.length, 8);
  for (const [index, label] of BED_LABELS.entries()) {
    const cells = rowCells(bedRows[index]!);
    assert.equal(cells[0], label);
    const clock = label.slice(0, 5);
    assert.deepEqual(cells.slice(1), scheduleRow('bed', clock, 15), label);
  }

  const wakeRows = tableRows(tables[1]!);
  assert.equal(wakeRows.length, 6);
  for (const [index, label] of WAKE_LABELS.entries()) {
    const cells = rowCells(wakeRows[index]!);
    assert.equal(cells[0], label);
    const clock = label.slice(0, 5);
    assert.deepEqual(cells.slice(1), scheduleRow('wake', clock, 15), label);
  }

  const ageRows = tableRows(tables[2]!);
  assert.equal(ageRows.length, 3);
  for (const [index, expected] of AGE_ROWS.entries()) {
    assert.deepEqual(rowCells(ageRows[index]!), [...expected]);
  }

  const rendered = renderToStaticMarkup(tree);
  assert.equal(rendered.includes('id="bang-tra-nhanh-gio-ngu"'), true);
  assert.doesNotMatch(rendered, /miễn phí|\b(free|gratis)\b/i);
  assert.equal(htmlHasQuizHost(rendered), false);

  const vietnamese = renderToStaticMarkup(createElement(SleepCalculatorPage, { language: 'vi' }));
  const english = renderToStaticMarkup(createElement(SleepCalculatorPage, { language: 'en' }));
  const spanish = renderToStaticMarkup(createElement(SleepCalculatorPage, { language: 'es' }));
  assert.equal(vietnamese.includes('id="bang-tra-nhanh-gio-ngu"'), true);
  assert.match(vietnamese, /<h1[^>]*>Tính giờ ngủ<\/h1>/);
  assert.equal(english.includes('id="bang-tra-nhanh-gio-ngu"'), false);
  assert.equal(spanish.includes('id="bang-tra-nhanh-gio-ngu"'), false);
  assert.equal(spanish.includes('id="horarios-rapidos"'), true);
  assert.equal(english.includes('id="sleep-quick-reference"'), true);
  assert.equal(vietnamese.includes('id="sleep-quick-reference"'), false);
  assert.equal(spanish.includes('id="sleep-quick-reference"'), false);
  assert.equal(htmlHasQuizHost(vietnamese), false);
});

const EN_BED_CLOCKS = ['21:00', '22:00', '22:30', '23:00', '23:30', '00:00', '00:30', '01:00'] as const;
const EN_WAKE_CLOCKS = ['05:00', '05:30', '06:00', '06:30', '07:00', '08:00'] as const;

const LOCKED_SLEEP_TITLES = {
  vi: { metaTitle: 'Tính giờ ngủ: giờ đi ngủ, giờ thức dậy theo tuổi | Nutree', h1: 'Tính giờ ngủ' },
  en: { metaTitle: 'Sleep calculator: bedtime and wake time by age | Nutree', h1: 'Sleep calculator' },
  es: { metaTitle: 'Calculadora de sueño: hora de dormir y despertar | Nutree', h1: 'Calculadora de sueño' },
  fr: { metaTitle: 'Calculateur de sommeil : coucher et réveil par âge | Nutree', h1: 'Calculateur de sommeil' },
  de: { metaTitle: 'Schlafrechner: Zubettgehen und Aufstehen nach Alter | Nutree', h1: 'Schlafrechner' },
  ja: { metaTitle: '睡眠時間計算：年齢別の就寝時刻・起床時刻 | Nutree', h1: '睡眠時間計算' },
  zh: { metaTitle: '睡眠时间计算器：按年龄算入睡和起床时间 | Nutree', h1: '睡眠时间计算器' },
  'zh-tw': { metaTitle: '睡眠計算機：依年齡算就寢與起床時間 | Nutree', h1: '睡眠計算機' },
  ko: { metaTitle: '수면 계산기: 나이별 취침 시각과 기상 시각 | Nutree', h1: '수면 계산기' },
  th: { metaTitle: 'คำนวณเวลานอน: เวลาเข้านอนและตื่นตามอายุ | Nutree', h1: 'เครื่องคำนวณเวลานอน' },
  id: { metaTitle: 'Kalkulator tidur: jam tidur dan jam bangun per usia | Nutree', h1: 'Kalkulator tidur' },
  ms: { metaTitle: 'Kalkulator tidur: waktu tidur dan bangun ikut umur | Nutree', h1: 'Kalkulator tidur' },
  ru: { metaTitle: 'Калькулятор сна: время отхода ко сну и подъёма | Nutree', h1: 'Калькулятор сна' },
  km: { metaTitle: 'គណនាការគេង៖ ម៉ោងចូលគេង និងម៉ោងភ្ញាក់តាមអាយុ | Nutree', h1: 'ម៉ាស៊ីនគណនាការគេង' },
  my: { metaTitle: 'အိပ်ချိန် တွက်စက်: အသက်အလိုက် အိပ်ချိန်၊ နိုးချိန် | Nutree', h1: 'အိပ်ချိန် တွက်စက်' },
  ar: { metaTitle: 'حاسبة النوم: وقت النوم ووقت الاستيقاظ حسب العمر | Nutree', h1: 'حاسبة النوم' },
} as const;

function scheduleRow12(mode: 'bed' | 'wake', clock: string, latencyMinutes: number): string[] {
  const result = calculateSleepTimes({ ageGroup: 'adult', mode, clock, latencyMinutes });
  assert.ok(result, `${mode} ${clock} ${latencyMinutes}`);
  const hours = Object.fromEntries(result.durations.map((option) => [option.hours, formatClock(option.time, true)]));
  const cycles = Object.fromEntries(result.cycles.map((option) => [option.cycles, formatClock(option.time, true)]));
  return [hours[7], cycles[5], hours[8], cycles[6]];
}

function recommendedHours(group: (typeof AGE_GROUPS)[number]): string {
  const { minHours, maxHours } = RECOMMENDATIONS[group];
  return maxHours === null ? `${minHours} or more hours` : `${minHours} to ${maxHours} hours`;
}

test('sleep calculator metaTitle and h1 stay locked in every language', () => {
  for (const language of CALCULATOR_LANGUAGES) {
    assert.equal(SLEEP_COPY[language].metaTitle, LOCKED_SLEEP_TITLES[language].metaTitle, language);
    assert.equal(SLEEP_COPY[language].h1, LOCKED_SLEEP_TITLES[language].h1, language);
  }
  assert.equal(SLEEP_EN.metaTitle, LOCKED_SLEEP_TITLES.en.metaTitle);
  assert.equal(SLEEP_EN.h1, LOCKED_SLEEP_TITLES.en.h1);
  assert.equal(SLEEP_VI.metaTitle, LOCKED_SLEEP_TITLES.vi.metaTitle);
  assert.equal(SLEEP_VI.h1, LOCKED_SLEEP_TITLES.vi.h1);
  assert.equal(SLEEP_ES.metaTitle, LOCKED_SLEEP_TITLES.es.metaTitle);
  assert.equal(SLEEP_ES.h1, LOCKED_SLEEP_TITLES.es.h1);
});

test('EnSleepQuickTables renders computed bedtime, wake, and AASM rows', () => {
  const existingQuestions = [
    'How many hours of sleep do I need?',
    'What time should I go to bed if I wake up at 6:30 AM?',
    'Is a sleep cycle really 90 minutes?',
    'Why are there no times for babies and young children?',
    'Can this tool help with insomnia or poor sleep?',
  ];
  assert.deepEqual(
    SLEEP_EN.faq.slice(0, 5).map((item) => item.question),
    existingQuestions,
  );
  assert.equal(SLEEP_EN.faq.length, 6);
  assert.equal(SLEEP_EN.faq[5]?.question, 'How much sleep do I need by age?');
  assert.match(SLEEP_EN.faq[5]?.answer ?? '', /9 to 12 hours/);
  assert.match(SLEEP_EN.faq[5]?.answer ?? '', /8 to 10 hours/);
  assert.match(SLEEP_EN.faq[5]?.answer ?? '', /7 or more hours/);
  assert.match(SLEEP_EN.faq[5]?.answer ?? '', /AASM/);
  assert.match(SLEEP_EN.faq[5]?.answer ?? '', /13 to 17/);
  assert.equal((SLEEP_EN.faq[5]?.answer ?? '').includes('13 to 18'), false);
  assert.equal(new Set(SLEEP_EN.faq.map((item) => item.question)).size, SLEEP_EN.faq.length);

  const tree = EnSleepQuickTables();
  const headings = findAll(tree, 'h2');
  assert.equal(headings.length, 2);
  assert.equal(headings[0]?.props.id, 'sleep-quick-reference');
  assert.equal(textContent(headings[0]!), 'Sleep calculator quick-reference tables');
  assert.equal(headings[1]?.props.id, 'sleep-by-age');
  assert.equal(textContent(headings[1]!), 'Recommended sleep by age');

  const intro = childElements(tree).find((child) => child.type === 'p');
  assert.ok(intro, 'intro');
  const introText = textContent(intro);
  const words = introText.split(/\s+/).filter(Boolean).length;
  assert.ok(words >= 40 && words <= 65, `intro is ${words} words: ${introText}`);
  assert.match(introText, /15 minutes/);
  assert.match(introText, /90 minutes/);
  assert.match(introText, /5 cycles/);
  assert.match(introText, /6 cycles/);

  const tables = findAll(tree, 'table');
  assert.equal(tables.length, 3);

  const bedRows = tableRows(tables[0]!);
  assert.equal(bedRows.length, 8);
  for (const [index, clock] of EN_BED_CLOCKS.entries()) {
    const cells = rowCells(bedRows[index]!);
    const minutes = parseClock(clock);
    assert.ok(minutes !== null, clock);
    assert.equal(cells[0], formatClock(minutes, true));
    assert.deepEqual(cells.slice(1), scheduleRow12('bed', clock, 15), clock);
  }

  const wakeRows = tableRows(tables[1]!);
  assert.equal(wakeRows.length, 6);
  for (const [index, clock] of EN_WAKE_CLOCKS.entries()) {
    const cells = rowCells(wakeRows[index]!);
    const minutes = parseClock(clock);
    assert.ok(minutes !== null, clock);
    assert.equal(cells[0], formatClock(minutes, true));
    assert.deepEqual(cells.slice(1), scheduleRow12('wake', clock, 15), clock);
  }

  const ageRows = tableRows(tables[2]!);
  assert.equal(ageRows.length, AGE_GROUPS.length);
  for (const [index, group] of AGE_GROUPS.entries()) {
    assert.deepEqual(rowCells(ageRows[index]!), [SLEEP_EN.form.ageGroups[group].label, recommendedHours(group)]);
  }

  const rendered = renderToStaticMarkup(tree);
  assert.equal(rendered.includes('id="sleep-quick-reference"'), true);
  assert.equal(rendered.includes('id="sleep-by-age"'), true);
  assert.doesNotMatch(rendered, /\bfree\b/i);
  assert.equal(htmlHasQuizHost(rendered), false);
  assert.match(rendered, /9:00 PM/);
  assert.match(rendered, /12:00 AM/);
  assert.match(rendered, /1:00 AM/);
  assert.match(rendered, /5:00 AM/);
  assert.match(rendered, /8:00 AM/);

  const english = renderToStaticMarkup(createElement(SleepCalculatorPage, { language: 'en' }));
  const vietnamese = renderToStaticMarkup(createElement(SleepCalculatorPage, { language: 'vi' }));
  const spanish = renderToStaticMarkup(createElement(SleepCalculatorPage, { language: 'es' }));
  assert.equal(english.includes('id="sleep-quick-reference"'), true);
  assert.equal(english.includes('id="sleep-by-age"'), true);
  assert.match(english, /<h1[^>]*>Sleep calculator<\/h1>/);
  assert.equal(vietnamese.includes('id="sleep-quick-reference"'), false);
  assert.equal(spanish.includes('id="sleep-quick-reference"'), false);
  assert.equal(vietnamese.includes('id="bang-tra-nhanh-gio-ngu"'), true);
  assert.equal(spanish.includes('id="horarios-rapidos"'), true);
  assert.equal(htmlHasQuizHost(english), false);
});

const ID_BED_LABELS = [
  '21:00 (9 malam)',
  '22:00 (10 malam)',
  '22:30 (10.30 malam)',
  '23:00 (11 malam)',
  '23:30 (11.30 malam)',
  '00:00 (12 malam)',
  '00:30 (12.30 malam)',
  '01:00 (1 pagi)',
] as const;

const ID_WAKE_LABELS = [
  '05:00 (5 pagi)',
  '05:30 (5.30 pagi)',
  '06:00 (6 pagi)',
  '06:30 (6.30 pagi)',
  '07:00 (7 pagi)',
  '08:00 (8 pagi)',
] as const;

const MS_BED_LABELS = [
  '21:00 (9 malam)',
  '22:00 (10 malam)',
  '22:30 (10:30 malam)',
  '23:00 (11 malam)',
  '23:30 (11:30 malam)',
  '00:00 (12 malam)',
  '00:30 (12:30 malam)',
  '01:00 (1 pagi)',
] as const;

const MS_WAKE_LABELS = [
  '05:00 (5 pagi)',
  '05:30 (5:30 pagi)',
  '06:00 (6 pagi)',
  '06:30 (6:30 pagi)',
  '07:00 (7 pagi)',
  '08:00 (8 pagi)',
] as const;

const TH_BED_LABELS = [
  '21:00 (3 ทุ่ม)',
  '22:00 (4 ทุ่ม)',
  '22:30 (4 ทุ่มครึ่ง)',
  '23:00 (5 ทุ่ม)',
  '23:30 (5 ทุ่มครึ่ง)',
  '00:00 (เที่ยงคืน)',
  '00:30 (เที่ยงคืนครึ่ง)',
  '01:00 (ตี 1)',
] as const;

const TH_WAKE_LABELS = [
  '05:00 (ตี 5)',
  '05:30 (ตี 5 ครึ่ง)',
  '06:00 (6 โมงเช้า)',
  '06:30 (6 โมงครึ่ง)',
  '07:00 (7 โมงเช้า)',
  '08:00 (8 โมงเช้า)',
] as const;

const LOCKED_SLEEP_DESCRIPTIONS = {
  vi: 'Tính giờ ngủ: bảng tra nhanh 10h30, 11h, 11h30, 12h30 để xem mấy giờ dậy, hoặc nhập giờ dậy để chọn giờ đi ngủ theo chu kỳ 90 phút và khuyến nghị AASM.',
  en: 'Find bedtimes or wake-up times that fit the sleep duration the AASM recommends for your age group, with minutes to fall asleep and optional 90-minute cycles.',
  es: 'Calculadora de sueño: si te acuestas a las 10, 11 o ahora, calcula a qué hora despertar en ciclos de 90 min (7, 7,5, 8 o 9 h) o cuántas horas duermes por edad.',
  id: 'Temukan jam tidur atau jam bangun yang sesuai durasi tidur rekomendasi AASM untuk kelompok usia Anda, dengan waktu untuk tertidur dan pilihan siklus 90 menit.',
  ms: 'Cari waktu tidur atau bangun yang sesuai dengan tempoh tidur disyorkan AASM untuk kumpulan umur anda, dengan minit untuk terlelap dan kitaran 90 minit.',
  th: 'หาเวลาเข้านอนหรือเวลาตื่นที่สอดคล้องกับระยะเวลานอนที่ AASM แนะนำสำหรับช่วงอายุของคุณ พร้อมเวลาที่ใช้ในการหลับ และตัวเลือกรอบการนอน 90 นาที',
} as const;

function localeAgeHours(language: 'id' | 'ms' | 'th', group: (typeof AGE_GROUPS)[number]): string {
  const { minHours, maxHours } = RECOMMENDATIONS[group];
  if (language === 'th') {
    return maxHours === null ? `${minHours} ชั่วโมงขึ้นไป` : `${minHours} ถึง ${maxHours} ชั่วโมง`;
  }
  if (language === 'ms') {
    return maxHours === null ? `${minHours} jam atau lebih` : `${minHours} hingga ${maxHours} jam`;
  }
  return maxHours === null ? `${minHours} jam atau lebih` : `${minHours} sampai ${maxHours} jam`;
}

function introWordCount(text: string, language: 'id' | 'ms' | 'th'): number {
  if (language === 'th') {
    return [...new Intl.Segmenter('th', { granularity: 'word' }).segment(text)].filter((part) => part.isWordLike).length;
  }
  return text.split(/\s+/).filter(Boolean).length;
}

function assertQuickTables(options: {
  language: 'id' | 'ms' | 'th';
  tree: ReactNode;
  headingId: string;
  heading: string;
  bedLabels: readonly string[];
  wakeLabels: readonly string[];
  sleepCopy: typeof SLEEP_ID;
  banned: RegExp;
}) {
  const { language, tree, headingId, heading, bedLabels, wakeLabels, sleepCopy, banned } = options;
  const headings = findAll(tree, 'h2');
  assert.equal(headings.length, 1);
  assert.equal(headings[0]?.props.id, headingId);
  assert.equal(textContent(headings[0]!), heading);

  const intro = childElements(tree).find((child) => child.type === 'p');
  assert.ok(intro, 'intro');
  const introText = textContent(intro);
  const words = introWordCount(introText, language);
  assert.ok(words >= 40 && words <= 65, `${language} intro is ${words} words: ${introText}`);
  assert.match(introText, /15/);
  assert.match(introText, /AASM/);

  const tables = findAll(tree, 'table');
  assert.equal(tables.length, 3);

  const bedRows = tableRows(tables[0]!);
  assert.equal(bedRows.length, 8);
  for (const [index, label] of bedLabels.entries()) {
    const cells = rowCells(bedRows[index]!);
    assert.equal(cells[0], label);
    assert.deepEqual(cells.slice(1), scheduleRow('bed', label.slice(0, 5), 15), label);
  }

  const wakeRows = tableRows(tables[1]!);
  assert.equal(wakeRows.length, 6);
  for (const [index, label] of wakeLabels.entries()) {
    const cells = rowCells(wakeRows[index]!);
    assert.equal(cells[0], label);
    assert.deepEqual(cells.slice(1), scheduleRow('wake', label.slice(0, 5), 15), label);
  }

  const ageRows = tableRows(tables[2]!);
  assert.equal(ageRows.length, AGE_GROUPS.length);
  for (const [index, group] of AGE_GROUPS.entries()) {
    assert.deepEqual(rowCells(ageRows[index]!), [sleepCopy.form.ageGroups[group].label, localeAgeHours(language, group)]);
  }

  const rendered = renderToStaticMarkup(tree);
  assert.equal(rendered.includes(`id="${headingId}"`), true);
  assert.doesNotMatch(rendered, banned);
  assert.equal(htmlHasQuizHost(rendered), false);
  assert.match(rendered, /21:00/);
  assert.match(rendered, /23:00/);
  assert.match(rendered, /00:00/);
  assert.match(rendered, /05:00/);
  assert.match(rendered, /08:00/);
}

test('sleep calculator metaTitle, h1, and meta description stay locked in every language', () => {
  for (const language of CALCULATOR_LANGUAGES) {
    assert.equal(SLEEP_COPY[language].metaTitle, LOCKED_SLEEP_TITLES[language].metaTitle, language);
    assert.equal(SLEEP_COPY[language].h1, LOCKED_SLEEP_TITLES[language].h1, language);
  }
  assert.equal(SLEEP_COPY.vi.metaDescription, LOCKED_SLEEP_DESCRIPTIONS.vi);
  assert.equal(SLEEP_COPY.en.metaDescription, LOCKED_SLEEP_DESCRIPTIONS.en);
  assert.equal(SLEEP_COPY.es.metaDescription, LOCKED_SLEEP_DESCRIPTIONS.es);
  assert.equal(SLEEP_ID.metaDescription, LOCKED_SLEEP_DESCRIPTIONS.id);
  assert.equal(SLEEP_MS.metaDescription, LOCKED_SLEEP_DESCRIPTIONS.ms);
  assert.equal(SLEEP_TH.metaDescription, LOCKED_SLEEP_DESCRIPTIONS.th);
  assert.equal(SLEEP_ID.metaTitle, LOCKED_SLEEP_TITLES.id.metaTitle);
  assert.equal(SLEEP_ID.h1, LOCKED_SLEEP_TITLES.id.h1);
  assert.equal(SLEEP_MS.metaTitle, LOCKED_SLEEP_TITLES.ms.metaTitle);
  assert.equal(SLEEP_MS.h1, LOCKED_SLEEP_TITLES.ms.h1);
  assert.equal(SLEEP_TH.metaTitle, LOCKED_SLEEP_TITLES.th.metaTitle);
  assert.equal(SLEEP_TH.h1, LOCKED_SLEEP_TITLES.th.h1);
});

test('Indonesian, Malay, and Thai sleep FAQs keep existing questions and add colloquial ones', () => {
  const existing = {
    id: [
      'Berapa jam tidur yang saya butuhkan?',
      'Jam berapa saya harus tidur jika bangun pukul 06.30?',
      'Apakah satu siklus tidur benar-benar 90 menit?',
      'Mengapa tidak ada waktu untuk bayi dan anak kecil?',
      'Bisakah alat ini membantu mengatasi insomnia atau tidur yang buruk?',
    ],
    ms: [
      'Berapa jam tidur yang saya perlukan?',
      'Pukul berapa saya patut tidur jika saya bangun pada 06:30?',
      'Adakah kitaran tidur benar-benar 90 minit?',
      'Mengapa tiada waktu untuk bayi dan kanak-kanak kecil?',
      'Bolehkah alat ini membantu insomnia atau tidur yang kurang baik?',
    ],
    th: [
      'ฉันต้องนอนกี่ชั่วโมง?',
      'ถ้าตื่น 06:30 น. ควรเข้านอนกี่โมง?',
      'รอบการนอนคือ 90 นาทีจริงไหม?',
      'ทำไมไม่มีเวลาสำหรับทารกและเด็กเล็ก?',
      'เครื่องมือนี้ช่วยเรื่องนอนไม่หลับหรือการนอนที่ไม่ดีได้ไหม?',
    ],
  } as const;

  assert.deepEqual(
    SLEEP_ID.faq.slice(0, 5).map((item) => item.question),
    [...existing.id],
  );
  assert.deepEqual(
    SLEEP_MS.faq.slice(0, 5).map((item) => item.question),
    [...existing.ms],
  );
  assert.deepEqual(
    SLEEP_TH.faq.slice(0, 5).map((item) => item.question),
    [...existing.th],
  );
  assert.equal(SLEEP_ID.faq.length, 9);
  assert.equal(SLEEP_MS.faq.length, 9);
  assert.equal(SLEEP_TH.faq.length, 9);
  assert.equal(new Set(SLEEP_ID.faq.map((item) => item.question)).size, SLEEP_ID.faq.length);
  assert.equal(new Set(SLEEP_MS.faq.map((item) => item.question)).size, SLEEP_MS.faq.length);
  assert.equal(new Set(SLEEP_TH.faq.map((item) => item.question)).size, SLEEP_TH.faq.length);

  const idAnswer = (question: string) => {
    const item = SLEEP_ID.faq.find((entry) => entry.question === question);
    assert.ok(item, question);
    return item.answer;
  };
  const msAnswer = (question: string) => {
    const item = SLEEP_MS.faq.find((entry) => entry.question === question);
    assert.ok(item, question);
    return item.answer;
  };
  const thAnswer = (question: string) => {
    const item = SLEEP_TH.faq.find((entry) => entry.question === question);
    assert.ok(item, question);
    return item.answer;
  };

  for (const clock of [...scheduleRow('bed', '23:00', 0), ...scheduleRow('bed', '23:00', 15)]) {
    assert.ok(idAnswer('Tidur jam 23.00 bangun jam berapa?').includes(clock), clock);
    assert.ok(msAnswer('Tidur pukul 11 malam bangun pukul berapa?').includes(clock), clock);
  }
  for (const clock of [...scheduleRow('bed', '22:00', 0), ...scheduleRow('bed', '22:00', 15)]) {
    assert.ok(idAnswer('Tidur jam 22.00 bangun jam berapa?').includes(clock), clock);
    assert.ok(msAnswer('Tidur pukul 10 malam bangun pukul berapa?').includes(clock), clock);
  }
  assert.equal(elapsedHours('21:00', '05:00'), 8);
  assert.match(idAnswer('Tidur jam 9 bangun jam 5 berapa jam?'), /8 jam/);
  assert.match(idAnswer('Tidur jam 9 bangun jam 5 berapa jam?'), /AASM/);
  for (const clock of scheduleRow('bed', '22:00', 15)) {
    assert.ok(idAnswer('Kalau tidur sekarang bangun jam berapa?').includes(clock), clock);
    assert.ok(msAnswer('Kalau tidur sekarang bangun pukul berapa?').includes(clock), clock);
    assert.ok(thAnswer('นอนตอนนี้ตื่นกี่โมงดี?').includes(clock), clock);
  }
  assert.match(msAnswer('Berapa jam tidur yang cukup?'), /7 jam atau lebih/);
  assert.match(msAnswer('Berapa jam tidur yang cukup?'), /AASM/);
  assert.match(msAnswer('Berapa jam tidur yang cukup?'), /13 hingga 17/);
  assert.equal(msAnswer('Berapa jam tidur yang cukup?').includes('13 hingga 18'), false);
  assert.equal(elapsedHours('23:00', '06:00'), 7);
  assert.equal(elapsedHours('23:00', '07:00'), 8);
  assert.match(thAnswer('นอน 5 ทุ่ม ตื่น 6 โมง กี่ชั่วโมง?'), /7 ชั่วโมง/);
  assert.match(thAnswer('นอน 5 ทุ่ม ตื่น 6 โมง กี่ชั่วโมง?'), /AASM/);
  assert.match(thAnswer('นอน 5 ทุ่ม ตื่น 7 โมง กี่ชั่วโมง?'), /8 ชั่วโมง/);
  assert.match(thAnswer('คำนวณเวลานอนทำงานอย่างไร?'), /15 นาที/);
  assert.match(thAnswer('คำนวณเวลานอนทำงานอย่างไร?'), /AASM/);

  assert.doesNotMatch(JSON.stringify(SLEEP_ID.faq), /\b(free|gratis)\b/i);
  assert.doesNotMatch(JSON.stringify(SLEEP_MS.faq), /\b(free|gratis|percuma)\b/i);
  assert.doesNotMatch(JSON.stringify(SLEEP_TH.faq), /\bfree\b|ฟรี/i);

  for (const [language, copy] of [
    ['id', SLEEP_ID],
    ['ms', SLEEP_MS],
    ['th', SLEEP_TH],
  ] as const) {
    const data = calculatorStructuredData({
      tool: 'sleep',
      language,
      name: copy.h1,
      description: copy.metaDescription,
      faq: copy.faq,
    });
    const faq = data['@graph'].find((node) => node['@type'] === 'FAQPage');
    assert.ok(faq && 'mainEntity' in faq && faq.mainEntity);
    assert.equal(faq.mainEntity.length, copy.faq.length);
    for (const [index, item] of copy.faq.entries()) {
      assert.equal(faq.mainEntity[index]?.name, item.question);
      assert.equal(faq.mainEntity[index]?.acceptedAnswer.text, item.answer);
    }
  }
});

test('IdSleepQuickTables, MsSleepQuickTables, and ThSleepQuickTables render computed rows', () => {
  assertQuickTables({
    language: 'id',
    tree: IdSleepQuickTables(),
    headingId: 'tabel-cepat-jam-tidur',
    heading: 'Tabel cepat jam tidur dan jam bangun',
    bedLabels: ID_BED_LABELS,
    wakeLabels: ID_WAKE_LABELS,
    sleepCopy: SLEEP_ID,
    banned: /\b(free|gratis)\b/i,
  });
  assertQuickTables({
    language: 'ms',
    tree: MsSleepQuickTables(),
    headingId: 'jadual-pantas-waktu-tidur',
    heading: 'Jadual pantas waktu tidur dan waktu bangun',
    bedLabels: MS_BED_LABELS,
    wakeLabels: MS_WAKE_LABELS,
    sleepCopy: SLEEP_MS,
    banned: /\b(free|gratis|percuma)\b/i,
  });
  assertQuickTables({
    language: 'th',
    tree: ThSleepQuickTables(),
    headingId: 'sleep-quick-reference',
    heading: 'ตารางอ้างอิงด่วนเวลานอนและเวลาตื่น',
    bedLabels: TH_BED_LABELS,
    wakeLabels: TH_WAKE_LABELS,
    sleepCopy: SLEEP_TH,
    banned: /\bfree\b|ฟรี/i,
  });

  const indonesian = renderToStaticMarkup(createElement(SleepCalculatorPage, { language: 'id' }));
  const malay = renderToStaticMarkup(createElement(SleepCalculatorPage, { language: 'ms' }));
  const thai = renderToStaticMarkup(createElement(SleepCalculatorPage, { language: 'th' }));
  const vietnamese = renderToStaticMarkup(createElement(SleepCalculatorPage, { language: 'vi' }));
  const english = renderToStaticMarkup(createElement(SleepCalculatorPage, { language: 'en' }));
  const spanish = renderToStaticMarkup(createElement(SleepCalculatorPage, { language: 'es' }));

  assert.equal(indonesian.includes('id="tabel-cepat-jam-tidur"'), true);
  assert.equal(malay.includes('id="jadual-pantas-waktu-tidur"'), true);
  assert.equal(thai.includes('id="sleep-quick-reference"'), true);
  assert.match(indonesian, /<h1[^>]*>Kalkulator tidur<\/h1>/);
  assert.match(malay, /<h1[^>]*>Kalkulator tidur<\/h1>/);
  assert.match(thai, /<h1[^>]*>เครื่องคำนวณเวลานอน<\/h1>/);
  assert.equal(indonesian.includes('id="jadual-pantas-waktu-tidur"'), false);
  assert.equal(malay.includes('id="tabel-cepat-jam-tidur"'), false);
  assert.equal(vietnamese.includes('id="tabel-cepat-jam-tidur"'), false);
  assert.equal(english.includes('id="tabel-cepat-jam-tidur"'), false);
  assert.equal(spanish.includes('id="tabel-cepat-jam-tidur"'), false);
  assert.equal(vietnamese.includes('id="jadual-pantas-waktu-tidur"'), false);
  assert.equal(english.includes('id="jadual-pantas-waktu-tidur"'), false);
  assert.equal(spanish.includes('id="jadual-pantas-waktu-tidur"'), false);
  assert.equal(vietnamese.includes('id="bang-tra-nhanh-gio-ngu"'), true);
  assert.equal(english.includes('id="sleep-quick-reference"'), true);
  assert.equal(spanish.includes('id="horarios-rapidos"'), true);
  assert.equal(htmlHasQuizHost(indonesian), false);
  assert.equal(htmlHasQuizHost(malay), false);
  assert.equal(htmlHasQuizHost(thai), false);
});

const TEEN_RANGE_18 = [
  '13 to 18',
  '13-18',
  '13–18',
  '13—18',
  '13 hingga 18',
  '13 sampai 18',
  '13 ถึง 18',
  '13 a 18',
  '13 à 18',
  '13〜18',
  '13~18',
  '13 đến 18',
  '13 至 18',
  '13 bis 18',
  '13 إلى 18',
  '13 ដល់ 18',
  '13 မှ 18',
];

function sleepCopyText(value: unknown): string[] {
  if (typeof value === 'string') return [value];
  if (Array.isArray(value)) return value.flatMap(sleepCopyText);
  if (typeof value === 'function') {
    try {
      const out = (value as (...args: unknown[]) => unknown)('8', '0', '0');
      return typeof out === 'string' ? [out] : [];
    } catch {
      return [];
    }
  }
  if (value && typeof value === 'object') return Object.values(value).flatMap(sleepCopyText);
  return [];
}

test('no sleep locale copy still uses a 13-18 teen range', () => {
  for (const language of CALCULATOR_LANGUAGES) {
    const copy = SLEEP_COPY[language];
    assert.equal(copy.metaTitle, LOCKED_SLEEP_TITLES[language].metaTitle, language);
    assert.equal(copy.h1, LOCKED_SLEEP_TITLES[language].h1, language);
    const texts = sleepCopyText(copy);
    for (const text of texts) {
      for (const phrase of TEEN_RANGE_18) {
        assert.equal(text.includes(phrase), false, `${language}: ${phrase} in ${text}`);
      }
    }
    assert.equal(copy.form.ageGroups.teen.label.includes('17') || copy.form.ageGroups.teen.label.includes('１７'), true, language);
  }
  assert.equal(SLEEP_EN.result.recommended.teen.includes('13 to 17'), true);
  assert.equal(SLEEP_EN.faq[0]?.answer.includes('13 to 17'), true);
  assert.equal(SLEEP_MS.result.recommended.teen.includes('13 hingga 17'), true);
  assert.equal(SLEEP_MS.limits.text.includes('13 hingga 18'), false);
});
