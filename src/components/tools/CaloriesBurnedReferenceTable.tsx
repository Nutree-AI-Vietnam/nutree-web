import { ACTIVITIES, calculateCaloriesBurned, type ActivityId } from '@/lib/calories-burned';
import { CALORIES_BURNED_COPY } from '@/lib/calories-burned-content';
import { numberLocale } from '@/lib/intl-languages';

const tableWrapClass = 'mt-4 min-w-0 max-w-full overflow-x-auto rounded-2xl border border-primary-forest/10 bg-white';

/** Body weights shown as 30-minute columns, matching the labels in the spec. */
export const CALORIES_BURNED_REFERENCE_WEIGHTS = [
  { kg: 55, lb: 121 },
  { kg: 70, lb: 154 },
  { kg: 85, lb: 187 },
  { kg: 100, lb: 220 },
] as const;

const REFERENCE_MINUTES = 30;
const EXAMPLE_WEIGHT_KG = 70;

const COPY = {
  en: {
    headingId: 'calories-burned-30-min-table',
    heading: 'Calories burned in 30 minutes by activity and weight',
    caption: 'Calories burned in 30 minutes by activity and body weight',
    activity: 'Activity',
    met: 'MET',
    source:
      'MET values: 2024 Adult Compendium of Physical Activities (Herrmann et al., 2024).',
  },
  es: {
    headingId: 'tabla-calorias-quemadas-30-min',
    heading: 'Calorías quemadas en 30 minutos por actividad y peso',
    caption: 'Calorías quemadas en 30 minutos por actividad y peso corporal',
    activity: 'Actividad',
    met: 'MET',
    source:
      'Valores MET: 2024 Adult Compendium of Physical Activities (Herrmann et al., 2024).',
  },
} as const;

export type CaloriesBurnedReferenceLanguage = keyof typeof COPY;

function sessionKcal(activity: ActivityId, weightKg: number): number {
  const result = calculateCaloriesBurned({ weightKg, activity, minutes: REFERENCE_MINUTES });
  if (!result) throw new Error(`calories burned reference out of range: ${activity} ${weightKg} kg`);
  return result.session;
}

function opener(language: CaloriesBurnedReferenceLanguage, figures: { brisk: number; running: number; yoga: number }): string {
  if (language === 'en') {
    return `Calories use the 2024 Adult Compendium MET formula: kcal = MET × weight in kg × hours. At 70 kg for 30 minutes, brisk walking is ${figures.brisk} kcal, moderate running is ${figures.running} kcal and Hatha yoga is ${figures.yoga} kcal. Figures are gross energy spent, including resting calories.`;
  }
  return `Las calorías usan la fórmula MET del 2024 Adult Compendium: kcal = MET × peso en kg × horas. Con 70 kg durante 30 minutos, caminar a paso rápido son ${figures.brisk} kcal, correr a ritmo moderado ${figures.running} kcal y el yoga hatha ${figures.yoga} kcal. Las cifras son gasto bruto, incluidas las calorías de reposo.`;
}

/** Answer-first 30-minute table for the English and Spanish calories-burned calculators. */
export function CaloriesBurnedReferenceTable({ language }: { language: CaloriesBurnedReferenceLanguage }) {
  const copy = COPY[language];
  const activities = CALORIES_BURNED_COPY[language].activities;
  const metFormat = new Intl.NumberFormat(numberLocale(language), {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });
  const kcalFormat = new Intl.NumberFormat(numberLocale(language));
  const figures = {
    brisk: sessionKcal('walking-brisk', EXAMPLE_WEIGHT_KG),
    running: sessionKcal('running-moderate', EXAMPLE_WEIGHT_KG),
    yoga: sessionKcal('yoga', EXAMPLE_WEIGHT_KG),
  };

  return (
    <section className="mt-10 max-w-5xl">
      <h2 id={copy.headingId} className="scroll-mt-6 font-display text-2xl font-bold text-foreground">
        {copy.heading}
      </h2>
      <p className="mt-4 text-base leading-relaxed text-muted">{opener(language, figures)}</p>
      <div className={tableWrapClass}>
        <table className="w-full min-w-[44rem] border-collapse text-left text-sm">
          <caption className="sr-only">{copy.caption}</caption>
          <thead className="bg-primary-forest/[0.04]">
            <tr>
              <th scope="col" className="min-w-[12rem] px-4 py-3 font-semibold text-foreground">
                {copy.activity}
              </th>
              <th scope="col" className="whitespace-nowrap px-4 py-3 font-semibold text-foreground">
                {copy.met}
              </th>
              {CALORIES_BURNED_REFERENCE_WEIGHTS.map((weight) => (
                <th key={weight.kg} scope="col" className="whitespace-nowrap px-4 py-3 font-semibold text-foreground">
                  {weight.kg} kg ({weight.lb} lb)
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ACTIVITIES.map((activity) => (
              <tr key={activity.id} className="border-t border-primary-forest/10">
                <th scope="row" className="min-w-[12rem] px-4 py-3 text-left font-semibold text-foreground">
                  {activities[activity.id]}
                </th>
                <td className="whitespace-nowrap px-4 py-3 tabular-nums text-muted">{metFormat.format(activity.met)}</td>
                {CALORIES_BURNED_REFERENCE_WEIGHTS.map((weight) => (
                  <td key={weight.kg} className="whitespace-nowrap px-4 py-3 tabular-nums text-muted">
                    {kcalFormat.format(sessionKcal(activity.id, weight.kg))}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-muted">{copy.source}</p>
    </section>
  );
}
