import { CalculatorPageShell } from '@/components/tools/CalculatorPageShell';
import { WaterIntakeCalculator } from '@/components/tools/WaterIntakeCalculator';
import type { HomeLanguage } from '@/lib/intl-languages';
import { WATER_INTAKE_COPY, waterIntakeSources } from '@/lib/water-intake-content';

/** The water intake page in one language. */
export function WaterIntakeCalculatorPage({ language }: { language: HomeLanguage }) {
  return (
    <CalculatorPageShell
      tool="water-intake"
      language={language}
      copy={WATER_INTAKE_COPY[language]}
      sources={waterIntakeSources()}
    >
      <WaterIntakeCalculator language={language} />
    </CalculatorPageShell>
  );
}
