import { CalculatorPageShell } from '@/components/tools/CalculatorPageShell';
import { CaloriesBurnedCalculator } from '@/components/tools/CaloriesBurnedCalculator';
import { CALORIES_BURNED_COPY, caloriesBurnedSources } from '@/lib/calories-burned-content';
import type { HomeLanguage } from '@/lib/intl-languages';

/** The calories burned calculator page in one language. */
export function CaloriesBurnedCalculatorPage({ language }: { language: HomeLanguage }) {
  return (
    <CalculatorPageShell
      tool="calories-burned"
      language={language}
      copy={CALORIES_BURNED_COPY[language]}
      sources={caloriesBurnedSources()}
    >
      <CaloriesBurnedCalculator language={language} />
    </CalculatorPageShell>
  );
}
