import { CalculatorPageShell } from '@/components/tools/CalculatorPageShell';
import { WaistToHeightCalculator } from '@/components/tools/WaistToHeightCalculator';
import type { HomeLanguage } from '@/lib/intl-languages';
import { WAIST_TO_HEIGHT_COPY, waistToHeightSources } from '@/lib/waist-to-height-content';

/** The waist-to-height ratio calculator page in one language. */
export function WaistToHeightCalculatorPage({ language }: { language: HomeLanguage }) {
  return (
    <CalculatorPageShell
      tool="waist-to-height"
      language={language}
      copy={WAIST_TO_HEIGHT_COPY[language]}
      sources={waistToHeightSources()}
    >
      <WaistToHeightCalculator language={language} />
    </CalculatorPageShell>
  );
}
