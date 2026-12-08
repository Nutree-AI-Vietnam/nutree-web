import { CalculatorPageShell } from '@/components/tools/CalculatorPageShell';
import { MicronutrientCalculator } from '@/components/tools/MicronutrientCalculator';
import type { HomeLanguage } from '@/lib/intl-languages';
import { MICRONUTRIENT_COPY, micronutrientSources } from '@/lib/micronutrient-content';

/** The micronutrient calculator page in one language. */
export function MicronutrientCalculatorPage({ language }: { language: HomeLanguage }) {
  return (
    <CalculatorPageShell
      tool="micronutrients"
      language={language}
      copy={MICRONUTRIENT_COPY[language]}
      sources={micronutrientSources()}
    >
      <MicronutrientCalculator language={language} />
    </CalculatorPageShell>
  );
}
