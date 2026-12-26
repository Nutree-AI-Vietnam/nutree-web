'use client';

import { useState } from 'react';
import type { FoodItem, FoodLocale } from '@/lib/food-db/types';
import { FOOD_LOCALE_COPY } from '@/lib/food-db/locale-copy';

interface FoodCalorieCardProps {
  locale: FoodLocale;
  item: FoodItem;
}

const MULTIPLIERS = [0.5, 1, 1.5, 2] as const;

function round1(val: number): string {
  const r = Math.round(val * 10) / 10;
  return Number.isInteger(r) ? String(r) : r.toFixed(1);
}

/** Standard Ainsworth MET burn time (minutes) for a 65 kg reference adult. */
function minutesToBurn(kcal: number, met: number): number {
  const kcalPerMin = (met * 3.5 * 65) / 200;
  return Math.max(1, Math.round(kcal / kcalPerMin));
}

export function FoodCalorieCard({ locale, item }: FoodCalorieCardProps) {
  const copy = FOOD_LOCALE_COPY[locale];
  const [grams, setGrams] = useState<number>(item.servingGrams);

  const ratio = grams / item.servingGrams;
  const kcal = Math.round(item.kcal * ratio);
  const protein = item.proteinG * ratio;
  const carbs = item.carbsG * ratio;
  const fat = item.fatG * ratio;
  const fiber = item.fiberG * ratio;

  const pKcal = protein * 4;
  const cKcal = carbs * 4;
  const fKcal = fat * 9;
  const macroTotal = pKcal + cKcal + fKcal || 1;
  const pPct = Math.round((pKcal / macroTotal) * 100);
  const cPct = Math.round((cKcal / macroTotal) * 100);
  const fPct = Math.max(0, 100 - pPct - cPct);

  const dailyPct = Math.round((kcal / 2000) * 100);
  const walkMins = minutesToBurn(kcal, 3.5);
  const runMins = minutesToBurn(kcal, 8.3);

  const per100Ratio = 100 / item.servingGrams;

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-primary-forest/10 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-primary-forest/10 pb-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-primary-emerald">
              {item.servingLabel}
            </p>
            <p className="mt-1 font-display text-5xl font-extrabold tabular-nums tracking-tight text-primary-forest">
              {kcal}{' '}
              <span className="text-xl font-bold text-muted">kcal</span>
            </p>
            <p className="mt-1.5 text-sm text-muted">{copy.dailyBudgetPct(dailyPct)}</p>
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="food-grams-input"
              className="text-xs font-semibold text-muted"
            >
              {copy.customGramsLabel}
            </label>
            <div className="flex items-center gap-2">
              <input
                id="food-grams-input"
                type="number"
                min={10}
                max={2000}
                step={10}
                value={grams}
                onChange={(e) => {
                  const next = Number(e.target.value);
                  if (Number.isFinite(next) && next >= 1 && next <= 5000) {
                    setGrams(next);
                  }
                }}
                className="w-28 rounded-xl border border-primary-forest/20 bg-[#FAFCFB] px-3 py-2 text-right font-display text-base font-bold tabular-nums text-foreground focus:border-primary-teal focus:outline-none"
              />
              <span className="text-sm font-semibold text-muted">g</span>
            </div>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2">
          <span className="mr-1 text-xs font-semibold text-muted">
            {copy.servingMultiplierLabel}:
          </span>
          {MULTIPLIERS.map((mult) => {
            const targetGrams = Math.round(item.servingGrams * mult);
            const active = grams === targetGrams;
            return (
              <button
                key={mult}
                type="button"
                onClick={() => setGrams(targetGrams)}
                className={
                  active
                    ? 'rounded-full bg-primary-forest px-3.5 py-1.5 text-xs font-bold text-white'
                    : 'rounded-full border border-primary-forest/15 bg-[#FAFCFB] px-3.5 py-1.5 text-xs font-semibold text-primary-forest hover:border-primary-teal'
                }
              >
                {mult}× ({targetGrams}g)
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => setGrams(100)}
            className={
              grams === 100
                ? 'rounded-full bg-primary-forest px-3.5 py-1.5 text-xs font-bold text-white'
                : 'rounded-full border border-primary-forest/15 bg-[#FAFCFB] px-3.5 py-1.5 text-xs font-semibold text-primary-forest hover:border-primary-teal'
            }
          >
            100g
          </button>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-2xl bg-[#EEF4F0] p-4">
            <p className="text-xs font-medium text-muted">{copy.proteinLabel}</p>
            <p className="mt-1 font-display text-2xl font-extrabold tabular-nums text-primary-forest">
              {round1(protein)} g
            </p>
            <p className="mt-0.5 text-xs text-primary-emerald">{pPct}%</p>
          </div>
          <div className="rounded-2xl bg-[#EEF4F0] p-4">
            <p className="text-xs font-medium text-muted">{copy.carbsLabel}</p>
            <p className="mt-1 font-display text-2xl font-extrabold tabular-nums text-primary-forest">
              {round1(carbs)} g
            </p>
            <p className="mt-0.5 text-xs text-primary-teal">{cPct}%</p>
          </div>
          <div className="rounded-2xl bg-[#EEF4F0] p-4">
            <p className="text-xs font-medium text-muted">{copy.fatLabel}</p>
            <p className="mt-1 font-display text-2xl font-extrabold tabular-nums text-primary-forest">
              {round1(fat)} g
            </p>
            <p className="mt-0.5 text-xs text-amber-700">{fPct}%</p>
          </div>
          <div className="rounded-2xl bg-[#EEF4F0] p-4">
            <p className="text-xs font-medium text-muted">{copy.fiberLabel}</p>
            <p className="mt-1 font-display text-2xl font-extrabold tabular-nums text-primary-forest">
              {round1(fiber)} g
            </p>
            <p className="mt-0.5 text-xs text-muted">&nbsp;</p>
          </div>
        </div>

        <div className="mt-4 flex h-3 w-full overflow-hidden rounded-full bg-[#EEF4F0]">
          <div style={{ width: `${pPct}%` }} className="bg-primary-forest" />
          <div style={{ width: `${cPct}%` }} className="bg-primary-teal" />
          <div style={{ width: `${fPct}%` }} className="bg-amber-500" />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-primary-forest/10 bg-white p-5 shadow-sm">
          <h2 className="font-display text-base font-bold text-foreground">
            {copy.activityHeading}
          </h2>
          <ul className="mt-3 space-y-1.5 text-sm font-medium text-primary-forest">
            <li>• {copy.walkingLabel(walkMins)}</li>
            <li>• {copy.runningLabel(runMins)}</li>
          </ul>
          <p className="mt-2.5 text-xs text-muted">{copy.activityFootnote}</p>
        </div>

        <div className="rounded-2xl border border-primary-forest/10 bg-white p-5 shadow-sm">
          <h2 className="font-display text-base font-bold text-foreground">
            {copy.tipHeading}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">{item.tip}</p>
          <p className="mt-2.5 text-xs text-muted">
            <strong className="text-foreground">{copy.sourceLabel}:</strong> {item.source}
          </p>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-primary-forest/10 bg-white shadow-sm">
        <div className="border-b border-primary-forest/10 px-5 py-4">
          <h2 className="font-display text-base font-bold text-foreground">
            {copy.nutritionTableHeading}
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#FAFCFB] text-xs font-semibold uppercase tracking-wide text-muted">
              <tr>
                <th className="px-5 py-3">{copy.nutrientCol}</th>
                <th className="px-5 py-3 text-right">
                  {copy.perServing} ({item.servingGrams}g)
                </th>
                <th className="px-5 py-3 text-right">{copy.per100g}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-primary-forest/10 tabular-nums">
              <tr>
                <td className="px-5 py-3 font-semibold text-foreground">{copy.caloriesLabel}</td>
                <td className="px-5 py-3 text-right font-bold text-primary-forest">{item.kcal} kcal</td>
                <td className="px-5 py-3 text-right text-muted">
                  {Math.round(item.kcal * per100Ratio)} kcal
                </td>
              </tr>
              <tr>
                <td className="px-5 py-3 text-foreground">{copy.proteinLabel}</td>
                <td className="px-5 py-3 text-right font-semibold">{round1(item.proteinG)} g</td>
                <td className="px-5 py-3 text-right text-muted">
                  {round1(item.proteinG * per100Ratio)} g
                </td>
              </tr>
              <tr>
                <td className="px-5 py-3 text-foreground">{copy.carbsLabel}</td>
                <td className="px-5 py-3 text-right font-semibold">{round1(item.carbsG)} g</td>
                <td className="px-5 py-3 text-right text-muted">
                  {round1(item.carbsG * per100Ratio)} g
                </td>
              </tr>
              <tr>
                <td className="px-5 py-3 text-foreground">{copy.fatLabel}</td>
                <td className="px-5 py-3 text-right font-semibold">{round1(item.fatG)} g</td>
                <td className="px-5 py-3 text-right text-muted">
                  {round1(item.fatG * per100Ratio)} g
                </td>
              </tr>
              <tr>
                <td className="px-5 py-3 text-foreground">{copy.fiberLabel}</td>
                <td className="px-5 py-3 text-right font-semibold">{round1(item.fiberG)} g</td>
                <td className="px-5 py-3 text-right text-muted">
                  {round1(item.fiberG * per100Ratio)} g
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
