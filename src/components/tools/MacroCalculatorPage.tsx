import { CalculatorPageShell } from '@/components/tools/CalculatorPageShell';
import { MacroCalculator } from '@/components/tools/MacroCalculator';
import type { HomeLanguage } from '@/lib/intl-languages';
import { MACRO_COPY, macroSources } from '@/lib/macro-content';

/** The macro calculator page in one language. */
export function MacroCalculatorPage({ language }: { language: HomeLanguage }) {
  return (
    <CalculatorPageShell tool="macro" language={language} copy={MACRO_COPY[language]} sources={macroSources()}>
      <MacroCalculator language={language} />
    </CalculatorPageShell>
  );
}
