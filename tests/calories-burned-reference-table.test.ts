import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement, isValidElement, type ReactElement, type ReactNode } from 'react';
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
    const tree = CaloriesBurnedReferenceTable({ language });
    const headingId = language === 'en' ? 'calories-burned-30-min-table' : 'tabla-calorias-quemadas-30-min';
    const heading =
      language === 'en'
        ? 'Calories burned in 30 minutes by activity and weight'
        : 'Calorías quemadas en 30 minutos por actividad y peso';

    const h2 = findFirst(tree, 'h2');
    assert.ok(h2, `${language} h2`);
    assert.equal(h2.props.id, headingId);
    assert.equal(textContent(h2), heading);

    const sectionChildren = childElements(tree);
    const openerNode = sectionChildren.find((child) => child.type === 'p');
    assert.ok(openerNode, `${language} opener`);
    const opener = textContent(openerNode);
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

    const source = sectionChildren.filter((child) => child.type === 'p').at(-1);
    assert.ok(source, `${language} source note`);
    assert.equal(textContent(source).includes('Herrmann et al., 2024'), true);

    const wrap = findFirst(tree, 'div');
    assert.ok(wrap, `${language} table wrap`);
    assert.equal(String(wrap.props.className).includes('overflow-x-auto'), true);

    const table = findFirst(tree, 'table');
    assert.ok(table, `${language} table`);
    const body = findFirst(table, 'tbody');
    assert.ok(body, `${language} tbody`);
    const rows = childElements(body).filter((child) => child.type === 'tr');
    assert.equal(rows.length, 16, `${language} activity rows`);

    const names = CALORIES_BURNED_COPY[language].activities;
    const metFormat = new Intl.NumberFormat(language === 'es' ? 'es' : 'en', {
      minimumFractionDigits: 1,
      maximumFractionDigits: 1,
    });
    const kcalFormat = new Intl.NumberFormat(language === 'es' ? 'es' : 'en');

    for (const [index, activity] of ACTIVITIES.entries()) {
      const cells = childElements(rows[index]).filter((child) => child.type === 'th' || child.type === 'td');
      assert.equal(textContent(cells[0]), names[activity.id], `${language} ${activity.id} name`);
      assert.equal(textContent(cells[1]), metFormat.format(activity.met), `${language} ${activity.id} MET`);
      for (const [weightIndex, weight] of CALORIES_BURNED_REFERENCE_WEIGHTS.entries()) {
        const result = calculateCaloriesBurned({
          weightKg: weight.kg,
          activity: activity.id,
          minutes: 30,
        });
        assert.ok(result, `${activity.id} ${weight.kg}`);
        assert.equal(
          textContent(cells[weightIndex + 2]),
          kcalFormat.format(result.session),
          `${language} ${activity.id} ${weight.kg} kg`,
        );
      }
    }

    const rendered = renderToStaticMarkup(tree);
    assert.doesNotMatch(rendered, BANNED);
    assert.equal(htmlHasQuizHost(rendered), false);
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
