import { CalculatorPageShell } from '@/components/tools/CalculatorPageShell';
import { IdealWeightCalculator } from '@/components/tools/IdealWeightCalculator';
import type { HomeLanguage } from '@/lib/intl-languages';
import { IDEAL_WEIGHT_COPY, idealWeightSources } from '@/lib/ideal-weight-content';

/** The healthy weight range calculator page in one language. */
export function IdealWeightCalculatorPage({ language }: { language: HomeLanguage }) {
  return (
    <CalculatorPageShell
      tool="ideal-weight"
      language={language}
      copy={IDEAL_WEIGHT_COPY[language]}
      sources={idealWeightSources()}
    >
      <IdealWeightCalculator language={language} />
    </CalculatorPageShell>
  );
}
