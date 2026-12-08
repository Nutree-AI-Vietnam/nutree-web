'use client';

import { useId, useMemo, useState } from 'react';
import { fieldClass, labelClass, Segmented } from '@/components/tools/fields';
import { numberLocale, type HomeLanguage } from '@/lib/intl-languages';
import {
  calculateMicronutrients,
  type IronDiet,
  type NutrientResult,
  type Sex,
} from '@/lib/micronutrients';
import { MICRONUTRIENT_COPY } from '@/lib/micronutrient-content';
import { TDEE_COPY } from '@/lib/tdee-content';

const DIETS: IronDiet[] = ['mixed', 'plant'];

/**
 * The micronutrient calculator. It starts from an adult example and recalculates as the visitor
 * edits. Nothing is sent anywhere: the lookup is in `lib/micronutrients.ts` and runs in the browser.
 * Sex and age labels are shared with the TDEE calculator.
 */
export function MicronutrientCalculator({ language }: { language: HomeLanguage }) {
  const copy = MICRONUTRIENT_COPY[language];
  const shared = TDEE_COPY[language].form;
  const numberFormat = useMemo(
    () => new Intl.NumberFormat(numberLocale(language), { maximumFractionDigits: 1 }),
    [language],
  );
  const ids = { age: useId(), diet: useId() };
  const [sex, setSex] = useState<Sex>('male');
  const [age, setAge] = useState('30');
  const [diet, setDiet] = useState<IronDiet>('mixed');

  const parsedAge = Number(age);
  const result =
    age.trim() === ''
      ? null
      : calculateMicronutrients({ sex, age: parsedAge, diet });
  const highlights = result?.filter((item) => item.group === 'highlight') ?? [];
  const vitamins = result?.filter((item) => item.group === 'vitamin') ?? [];
  const minerals = result?.filter((item) => item.group === 'mineral') ?? [];

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-start lg:gap-8">
      <form
        className="rounded-3xl bg-white p-5 ring-1 ring-primary-forest/10 sm:p-8"
        toolname="nutree_micronutrient_calculator"
        tooldescription="Look up daily iron, fiber, potassium, sodium and added-sugar targets, plus other vitamins and minerals, from Vietnam's 2016 recommended intakes by age, sex and diet."
        onSubmit={(event) => event.preventDefault()}
      >
        <h2 className="font-display text-xl font-bold text-foreground">{copy.form.legend}</h2>
        <div className="mt-6 grid gap-6">
          <Segmented
            legend={shared.sex}
            value={sex}
            options={[
              { value: 'female', label: shared.female },
              { value: 'male', label: shared.male },
            ]}
            onChange={setSex}
          />
          <div>
            <label htmlFor={ids.age} className={labelClass}>
              {shared.age} ({shared.years})
            </label>
            <input
              id={ids.age}
              name="age"
              type="number"
              inputMode="numeric"
              min={12}
              max={120}
              step={1}
              toolparamdescription="Age in whole years, from 12 to 120."
              value={age}
              onChange={(event) => setAge(event.target.value)}
              className={fieldClass}
            />
          </div>
          <div>
            <label htmlFor={ids.diet} className={labelClass}>
              {copy.form.diet}
            </label>
            <select
              id={ids.diet}
              name="diet"
              toolparamdescription="Mixed diet uses the 15% iron absorption column. Vegetarian or vegan uses the 10% column."
              value={diet}
              onChange={(event) => setDiet(event.target.value as IronDiet)}
              className={fieldClass}
            >
              {DIETS.map((item) => (
                <option key={item} value={item}>
                  {copy.form.diets[item].label}
                </option>
              ))}
            </select>
            <p className="mt-1.5 text-sm text-muted">{copy.form.diets[diet].hint}</p>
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
              {highlights.map((item) => (
                <NutrientRow key={item.id} item={item} copy={copy} format={numberFormat} prominent />
              ))}
            </dl>
            <p className="mt-4 text-sm text-white/85">{copy.result.note}</p>
          </>
        ) : (
          <p className="mt-6 text-base text-white/90">{copy.form.outOfRange}</p>
        )}
      </section>

      {result ? (
        <div className="grid gap-6 lg:col-span-2 lg:grid-cols-2">
          <NutrientGroup title={copy.result.vitamins} items={vitamins} copy={copy} format={numberFormat} />
          <NutrientGroup title={copy.result.minerals} items={minerals} copy={copy} format={numberFormat} />
        </div>
      ) : null}
    </div>
  );
}

function NutrientGroup({
  title,
  items,
  copy,
  format,
}: {
  title: string;
  items: NutrientResult[];
  copy: (typeof MICRONUTRIENT_COPY)[HomeLanguage];
  format: Intl.NumberFormat;
}) {
  return (
    <section className="rounded-3xl bg-white p-5 ring-1 ring-primary-forest/10 sm:p-8">
      <h2 className="font-display text-xl font-bold text-foreground">{title}</h2>
      <dl className="mt-4 divide-y divide-primary-forest/10">
        {items.map((item) => (
          <NutrientRow key={item.id} item={item} copy={copy} format={format} />
        ))}
      </dl>
    </section>
  );
}

function NutrientRow({
  item,
  copy,
  format,
  prominent = false,
}: {
  item: NutrientResult;
  copy: (typeof MICRONUTRIENT_COPY)[HomeLanguage];
  format: Intl.NumberFormat;
  prominent?: boolean;
}) {
  const amount = `${format.format(item.display)} ${item.unit}`;
  return (
    <div className="flex items-baseline justify-between gap-4 py-3">
      <dt className={prominent ? 'text-sm text-white/85' : 'text-sm text-muted'}>{copy.nutrients[item.id]}</dt>
      <dd className={prominent ? 'text-right font-display text-2xl font-extrabold text-energy-lime' : 'text-right font-semibold text-foreground'}>
        {item.role === 'limit' ? (
          <span>
            <span className={prominent ? 'mr-2 text-sm font-semibold text-white/80' : 'mr-2 text-sm font-semibold text-muted'}>
              {copy.result.max}
            </span>
            {amount}
          </span>
        ) : (
          amount
        )}
      </dd>
    </div>
  );
}
