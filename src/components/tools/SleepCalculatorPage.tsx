import { CalculatorPageShell } from '@/components/tools/CalculatorPageShell';
import { EnSleepQuickTables } from '@/components/tools/EnSleepQuickTables';
import { EsSleepQuickTables } from '@/components/tools/EsSleepQuickTables';
import { IdSleepQuickTables } from '@/components/tools/IdSleepQuickTables';
import { MsSleepQuickTables } from '@/components/tools/MsSleepQuickTables';
import { SleepCalculator } from '@/components/tools/SleepCalculator';
import { ThSleepQuickTables } from '@/components/tools/ThSleepQuickTables';
import { ViSleepQuickTables } from '@/components/tools/ViSleepQuickTables';
import type { HomeLanguage } from '@/lib/intl-languages';
import { SLEEP_COPY, sleepSources } from '@/lib/sleep-content';

/** The sleep calculator page in one language. */
export function SleepCalculatorPage({ language }: { language: HomeLanguage }) {
  return (
    <CalculatorPageShell
      tool="sleep"
      language={language}
      copy={SLEEP_COPY[language]}
      sources={sleepSources()}
      extra={
        language === 'es' ? (
          <EsSleepQuickTables />
        ) : language === 'vi' ? (
          <ViSleepQuickTables />
        ) : language === 'en' ? (
          <EnSleepQuickTables />
        ) : language === 'id' ? (
          <IdSleepQuickTables />
        ) : language === 'ms' ? (
          <MsSleepQuickTables />
        ) : language === 'th' ? (
          <ThSleepQuickTables />
        ) : undefined
      }
    >
      <SleepCalculator language={language} />
    </CalculatorPageShell>
  );
}
