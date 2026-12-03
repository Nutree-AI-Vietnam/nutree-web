import { CalculatorPageShell } from '@/components/tools/CalculatorPageShell';
import { CalorieDeficitCalculator } from '@/components/tools/CalorieDeficitCalculator';
import { CALORIE_DEFICIT_COPY, calorieDeficitSources } from '@/lib/calorie-deficit-content';
import type { HomeLanguage } from '@/lib/intl-languages';

/** The calorie deficit calculator page in one language. */
export function CalorieDeficitCalculatorPage({ language }: { language: HomeLanguage }) {
  return (
    <CalculatorPageShell
      tool="calorie-deficit"
      language={language}
      copy={CALORIE_DEFICIT_COPY[language]}
      sources={calorieDeficitSources()}
    >
      <CalorieDeficitCalculator language={language} />
    </CalculatorPageShell>
  );
}
