import { BmrCalculator } from '@/components/tools/BmrCalculator';
import { CalculatorPageShell } from '@/components/tools/CalculatorPageShell';
import { BMR_COPY, bmrSources } from '@/lib/bmr-content';
import type { HomeLanguage } from '@/lib/intl-languages';

/** The BMR calculator page in one language. */
export function BmrCalculatorPage({ language }: { language: HomeLanguage }) {
  return (
    <CalculatorPageShell tool="bmr" language={language} copy={BMR_COPY[language]} sources={bmrSources()}>
      <BmrCalculator language={language} />
    </CalculatorPageShell>
  );
}
