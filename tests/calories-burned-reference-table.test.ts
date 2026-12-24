import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { CaloriesBurnedCalculatorPage } from '../src/components/tools/CaloriesBurnedCalculatorPage';
import {
  CALORIES_BURNED_REFERENCE_WEIGHTS,
  CaloriesBurnedReferenceTable,
} from '../src/components/tools/CaloriesBurnedReferenceTable';
import { ACTIVITIES, calculateCaloriesBurned } from '../src/lib/calories-burned';
import { CALORIES_BURNED_COPY } from '../src/lib/calories-burned-content';
import { CALORIES_BURNED_EN } from '../src/lib/calculators/calories-burned/en';
import { CALORIES_BURNED_ES } from '../src/lib/calculators/calories-burned/es';
import { hrefsFromHtml } from './quiz-link';

const LANGUAGES = ['en', 'es'] as const;
const BANNED = /\b(free|gratis|miễn phí)\b/i;

function htmlHasQuizHost(html: string): boolean {
  return hrefsFromHtml(html).some(
    (href) => new URL(href.replace(/&amp;/g, '&'), 'https://nutreeai.com').hostname === 'quiz.nutreeai.com',
  );
}

function tableHtml(html: string): string {
  const match = html.match(/<table[\s\S]*?<\/table>/);
  assert.ok(match, 'reference table is missing');
  return match[0];
}

/** Drop React SSR comments without treating the fragment as HTML to sanitize. */
function withoutComments(fragment: string): string {
  let out = '';
  let cursor = 0;
  while (cursor < fragment.length) {
    const start = fragment.indexOf('<!--', cursor);
    if (start === -1) {
      out += fragment.slice(cursor);
      break;
    }
    out += fragment.slice(cursor, start);
    const end = fragment.indexOf('-->', start + 4);
    if (end === -1) break;
    cursor = end + 3;
  }
  return out;
}

function visibleText(fragment: string): string {
  const text = withoutComments(fragment).trim();
  assert.equal(text.includes('<'), false, `unexpected markup in text: ${text}`);
  return text;
}

function cellsIn(rowHtml: string): string[] {
  const cells: string[] = [];
  let cursor = 0;
  while (cursor < rowHtml.length) {
    const th = rowHtml.indexOf('<th', cursor);
    const td = rowHtml.indexOf('<td', cursor);
    const start = th === -1 ? td : td === -1 ? th : Math.min(th, td);
    if (start === -1) break;
    const tag = rowHtml.startsWith('<th', start) ? 'th' : 'td';
    const openEnd = rowHtml.indexOf('>', start);
    assert.ok(openEnd !== -1, 'unclosed table cell tag');
    const close = `</${tag}>`;
    const closeAt = rowHtml.indexOf(close, openEnd + 1);
    assert.ok(closeAt !== -1, `missing ${close}`);
    cells.push(visibleText(rowHtml.slice(openEnd + 1, closeAt)));
    cursor = closeAt + close.length;
  }
  return cells;
}

function bodyRows(table: string): string[][] {
  const bodyStart = table.indexOf('<tbody');
  const bodyEnd = table.indexOf('</tbody>');
  assert.ok(bodyStart !== -1 && bodyEnd !== -1, 'table body is missing');
  const body = table.slice(bodyStart, bodyEnd);
  const rows: string[][] = [];
  let cursor = 0;
  while (cursor < body.length) {
    const start = body.indexOf('<tr', cursor);
    if (start === -1) break;
    const end = body.indexOf('</tr>', start);
    assert.ok(end !== -1, 'unclosed table row');
    rows.push(cellsIn(body.slice(start, end)));
    cursor = end + 5;
  }
  return rows;
}

function openerAfterHeading(html: string, headingId: string): string {
  const headingAt = html.indexOf(`id="${headingId}"`);
  assert.ok(headingAt !== -1, `heading #${headingId} is missing`);
  const headingClose = html.indexOf('</h2>', headingAt);
  assert.ok(headingClose !== -1, `heading #${headingId} is unclosed`);
  const paragraphOpen = html.indexOf('<p', headingClose);
  assert.ok(paragraphOpen !== -1, `opener after #${headingId} is missing`);
  const paragraphInner = html.indexOf('>', paragraphOpen);
  const paragraphClose = html.indexOf('</p>', paragraphInner);
  assert.ok(paragraphInner !== -1 && paragraphClose !== -1, `opener after #${headingId} is unclosed`);
  return visibleText(html.slice(paragraphInner + 1, paragraphClose));
}

function wordCount(text: string): number {
  return text.split(/\s+/).filter(Boolean).length;
}

test('the English and Spanish calories-burned titles, descriptions and H1s stay unchanged', () => {
  assert.equal(CALORIES_BURNED_EN.metaTitle, 'Calories burned calculator: by activity and weight | Nutree');
  assert.equal(
    CALORIES_BURNED_EN.metaDescription,
    'Calories burned calculator: estimate calories for a walk, run, ride or other activity from your weight and minutes, with a session total and an hourly figure.',
  );
  assert.equal(CALORIES_BURNED_EN.h1, 'Calories burned calculator');
  assert.equal(CALORIES_BURNED_ES.metaTitle, 'Calculadora de calorías quemadas: por actividad | Nutree');
  assert.equal(
    CALORIES_BURNED_ES.metaDescription,
    'Estima las calorías quemadas al caminar, correr, pedalear o nadar según tu peso y los minutos, con valores MET del Compendium of Physical Activities.',
  );
  assert.equal(CALORIES_BURNED_ES.h1, 'Calculadora de calorías quemadas');
});

test('the 30-minute reference table lists all 16 activities and every cell matches the calculator', () => {
  assert.equal(ACTIVITIES.length, 16);
  assert.deepEqual(
    CALORIES_BURNED_REFERENCE_WEIGHTS.map((weight) => `${weight.kg} kg (${weight.lb} lb)`),
    ['55 kg (121 lb)', '70 kg (154 lb)', '85 kg (187 lb)', '100 kg (220 lb)'],
  );

  for (const language of LANGUAGES) {
    const html = renderToStaticMarkup(createElement(CaloriesBurnedReferenceTable, { language }));
    const headingId = language === 'en' ? 'calories-burned-30-min-table' : 'tabla-calorias-quemadas-30-min';
    const heading =
      language === 'en'
        ? 'Calories burned in 30 minutes by activity and weight'
        : 'Calorías quemadas en 30 minutos por actividad y peso';
    assert.match(html, new RegExp(`<h2[^>]*id="${headingId}"`));
    assert.equal(html.includes(heading), true, heading);

    const opener = openerAfterHeading(html, headingId);
    const words = wordCount(opener);
    assert.ok(words >= 45 && words <= 60, `${language} opener is ${words} words: ${opener}`);
    assert.match(opener, /kcal = MET × /);
    assert.match(opener, /2024 Adult Compendium/);
    const brisk = calculateCaloriesBurned({ weightKg: 70, activity: 'walking-brisk', minutes: 30 });
    const running = calculateCaloriesBurned({ weightKg: 70, activity: 'running-moderate', minutes: 30 });
    const yoga = calculateCaloriesBurned({ weightKg: 70, activity: 'yoga', minutes: 30 });
    assert.ok(brisk && running && yoga);
    assert.equal(opener.includes(String(brisk.session)), true, `${language} brisk ${brisk.session}`);
    assert.equal(opener.includes(String(running.session)), true, `${language} running ${running.session}`);
    assert.equal(opener.includes(String(yoga.session)), true, `${language} yoga ${yoga.session}`);
    assert.match(html, /Herrmann et al\., 2024/);
    assert.match(html, /overflow-x-auto/);

    const table = tableHtml(html);
    const rows = bodyRows(table);
    assert.equal(rows.length, 16, `${language} activity rows`);
    const names = CALORIES_BURNED_COPY[language].activities;
    const metFormat = new Intl.NumberFormat(language === 'es' ? 'es' : 'en', {
      minimumFractionDigits: 1,
      maximumFractionDigits: 1,
    });
    const kcalFormat = new Intl.NumberFormat(language === 'es' ? 'es' : 'en');

    for (const [index, activity] of ACTIVITIES.entries()) {
      const row = rows[index];
      assert.equal(row[0], names[activity.id], `${language} ${activity.id} name`);
      assert.equal(row[1], metFormat.format(activity.met), `${language} ${activity.id} MET`);
      for (const [weightIndex, weight] of CALORIES_BURNED_REFERENCE_WEIGHTS.entries()) {
        const result = calculateCaloriesBurned({
          weightKg: weight.kg,
          activity: activity.id,
          minutes: 30,
        });
        assert.ok(result, `${activity.id} ${weight.kg}`);
        assert.equal(
          row[weightIndex + 2],
          kcalFormat.format(result.session),
          `${language} ${activity.id} ${weight.kg} kg`,
        );
      }
    }

    assert.doesNotMatch(html, BANNED);
    assert.equal(htmlHasQuizHost(html), false);
  }
});

test('English and Spanish calories-burned pages show the table, cluster links, and keep H1', () => {
  const english = renderToStaticMarkup(createElement(CaloriesBurnedCalculatorPage, { language: 'en' }));
  const spanish = renderToStaticMarkup(createElement(CaloriesBurnedCalculatorPage, { language: 'es' }));
  const french = renderToStaticMarkup(createElement(CaloriesBurnedCalculatorPage, { language: 'fr' }));

  assert.match(english, /<h1[^>]*>Calories burned calculator<\/h1>/);
  assert.match(spanish, /<h1[^>]*>Calculadora de calorías quemadas<\/h1>/);
  assert.equal(english.includes('id="calories-burned-30-min-table"'), true);
  assert.equal(spanish.includes('id="tabla-calorias-quemadas-30-min"'), true);
  assert.equal(french.includes('calories-burned-30-min-table'), false);
  assert.equal(french.includes('tabla-calorias-quemadas-30-min'), false);

  assert.equal(english.includes('href="/en/tdee-calculator"'), true);
  assert.equal(english.includes('href="/en/calorie-deficit-calculator"'), true);
  assert.equal(spanish.includes('href="/es/tdee-calculator"'), true);
  assert.equal(spanish.includes('href="/es/calorie-deficit-calculator"'), true);

  for (const html of [english, spanish]) {
    assert.doesNotMatch(html, BANNED);
    assert.equal(htmlHasQuizHost(html), false);
  }
});
