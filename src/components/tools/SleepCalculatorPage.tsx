import { CalculatorPageShell } from '@/components/tools/CalculatorPageShell';
import { SleepCalculator } from '@/components/tools/SleepCalculator';
import type { HomeLanguage } from '@/lib/intl-languages';
import { SLEEP_COPY, sleepSources } from '@/lib/sleep-content';

/** The sleep calculator page in one language. */
export function SleepCalculatorPage({ language }: { language: HomeLanguage }) {
  return (
    <CalculatorPageShell tool="sleep" language={language} copy={SLEEP_COPY[language]} sources={sleepSources()}>
      <SleepCalculator language={language} />
    </CalculatorPageShell>
  );
}
