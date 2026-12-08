'use client';

import Link from 'next/link';
import { useId, useMemo, useState } from 'react';
import { fieldClass, labelClass, Segmented } from '@/components/tools/fields';
import { useMeasurements } from '@/components/tools/use-measurements';
import { calculatorName } from '@/lib/calculator-content';
import { calculatorPath } from '@/lib/calculator-tools';
import { numberLocale, type HomeLanguage } from '@/lib/intl-languages';
import { AMDR, calculateMacros, FAT_SHARE, type MacroGoal, type MacroName, type MacroShare } from '@/lib/macro';
import { MACRO_COPY } from '@/lib/macro-content';
import { TDEE_COPY } from '@/lib/tdee-content';

const GOALS: MacroGoal[] = ['maintain', 'lose', 'build'];
const MACROS: MacroName[] = ['protein', 'carbs', 'fat'];

const linkClass = 'font-semibold underline decoration-primary-teal/60 underline-offset-2 hover:text-foreground';

/**
 * The macro calculator. It starts from an example so the page shows a worked result before any
 * input and recalculates as the visitor types. Nothing is sent anywhere: the arithmetic is in
 * `lib/macro.ts` (which reads its protein ranges from `lib/protein.ts`) and runs in the browser.
 * Labels shared with the TDEE calculator (units, weight) come from its copy.
 */
export function MacroCalculator({
  language,
  openLinksInNewTab = false,
}: {
  language: HomeLanguage;
  /** When true (embed widget), related-tool links open in a new tab. */
  openLinksInNewTab?: boolean;
}) {
  const copy = MACRO_COPY[language];
  const shared = TDEE_COPY[language].form;
  const number = useMemo(() => new Intl.NumberFormat(numberLocale(language), { maximumFractionDigits: 2 }), [language]);
  const ids = { calories: useId(), weight: useId() };
  const linkTarget = openLinksInNewTab ? '_blank' : undefined;
  const linkRel = openLinksInNewTab ? 'noopener noreferrer' : undefined;

  const measurements = useMeasurements({ heightCm: '170', weightKg: '70' });
  const { imperial } = measurements;
  const [calories, setCalories] = useState('2000');
  const [goal, setGoal] = useState<MacroGoal>('maintain');

  const result = calculateMacros({
    calories: calories.trim() === '' ? Number.NaN : Number(calories),
    weightKg: measurements.weightKg,
    goal,
  });

  const labels: Record<MacroName, string> = { protein: copy.result.protein, carbs: copy.result.carbs, fat: copy.result.fat };

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-start lg:gap-8">
      <form
        className="rounded-3xl bg-white p-5 ring-1 ring-primary-forest/10 sm:p-8"
        onSubmit={(event) => event.preventDefault()}
      >
        <h2 className="font-display text-xl font-bold text-foreground">{copy.form.legend}</h2>

        <div className="mt-6 grid gap-6">
          <div>
            <label htmlFor={ids.calories} className={labelClass}>
              {copy.form.calories} ({copy.form.caloriesUnit})
            </label>
            <input
              id={ids.calories}
              type="number"
              inputMode="numeric"
              value={calories}
              onChange={(event) => setCalories(event.target.value)}
              className={fieldClass}
            />
            <p className="mt-1.5 text-sm text-muted">
              {copy.form.calorieHelp.before}
              <Link
                href={calculatorPath('tdee', language)}
                className={linkClass}
                target={linkTarget}
                rel={linkRel}
              >
                {calculatorName('tdee', language)}
              </Link>
              {copy.form.calorieHelp.between}
              <Link
                href={calculatorPath('calorie-deficit', language)}
                className={linkClass}
                target={linkTarget}
                rel={linkRel}
              >
                {calculatorName('calorie-deficit', language)}
              </Link>
              {copy.form.calorieHelp.after}
            </p>
          </div>

          <Segmented
            legend={shared.units}
            value={imperial ? 'imperial' : 'metric'}
            options={[
              { value: 'metric', label: shared.metric },
              { value: 'imperial', label: shared.imperial },
            ]}
            onChange={(value) => measurements.switchUnits(value === 'imperial')}
          />

          <div>
            <label htmlFor={ids.weight} className={labelClass}>
              {shared.weight} ({imperial ? 'lb' : 'kg'})
            </label>
            <input
              id={ids.weight}
              type="number"
              inputMode="decimal"
              value={measurements.weight}
              onChange={(event) => measurements.setWeight(event.target.value)}
              className={fieldClass}
            />
          </div>

          <div>
            <Segmented
              legend={copy.form.goal}
              value={goal}
              options={GOALS.map((value) => ({ value, label: copy.form.goalOptions[value].label }))}
              onChange={setGoal}
            />
            <p className="mt-1.5 text-sm text-muted">{copy.form.goalOptions[goal].hint}</p>
          </div>
        </div>
      </form>

      <section
        aria-live="polite"
        aria-label={copy.result.title}
        className="rounded-3xl bg-primary-forest p-5 text-white sm:p-8 lg:sticky lg:top-28"
      >
        <h2 className="font-display text-xl font-bold">{copy.result.title}</h2>

        {result ? (
          <>
            <dl className="mt-6 divide-y divide-white/15 border-y border-white/15">
              {MACROS.map((name) => {
                const item: MacroShare = result[name];
                return (
                  <div key={name} className="py-3">
                    <div className="flex items-baseline justify-between gap-4">
                      <dt className="text-sm text-white/85">{labels[name]}</dt>
                      <dd className="text-right font-display text-2xl font-extrabold tracking-tight text-energy-lime">
                        {copy.result.gramsValue(number.format(item.grams))}
                      </dd>
                    </div>
                    <p className="mt-1 flex flex-wrap justify-between gap-x-4 text-sm text-white/85">
                      <span>{copy.result.percentValue(number.format(item.percent))}</span>
                      <span>
                        {copy.result.range(number.format(AMDR[name].low), number.format(AMDR[name].high))}:{' '}
                        <strong className={item.status === 'within' ? 'font-semibold' : 'font-bold text-energy-lime'}>
                          {copy.result.status[item.status]}
                        </strong>
                      </span>
                    </p>
                  </div>
                );
              })}
            </dl>
            <p className="mt-4 text-sm text-white/90">{copy.result.proteinBasis(number.format(result.perKg))}</p>
            <p className="mt-2 text-sm text-white/90">{copy.result.fatBasis(number.format(FAT_SHARE * 100))}</p>
            {result.proteinUsesAllCalories && <p className="mt-3 text-sm text-white/90">{copy.result.allCaloriesNote}</p>}
            {result.anyOutside && <p className="mt-3 text-sm text-white/90">{copy.result.outsideNote}</p>}
          </>
        ) : (
          <p className="mt-6 text-base text-white/90">{copy.form.outOfRange}</p>
        )}
      </section>
    </div>
  );
}
