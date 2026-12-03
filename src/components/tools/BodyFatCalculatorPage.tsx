import { BodyFatCalculator } from '@/components/tools/BodyFatCalculator';
import { CalculatorPageShell } from '@/components/tools/CalculatorPageShell';
import { BODY_FAT_COPY, bodyFatSources } from '@/lib/body-fat-content';
import type { HomeLanguage } from '@/lib/intl-languages';

/** The body fat calculator page in one language. */
export function BodyFatCalculatorPage({ language }: { language: HomeLanguage }) {
  return (
    <CalculatorPageShell tool="body-fat" language={language} copy={BODY_FAT_COPY[language]} sources={bodyFatSources()}>
      <BodyFatCalculator language={language} />
    </CalculatorPageShell>
  );
}
