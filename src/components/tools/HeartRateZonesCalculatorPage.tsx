import { CalculatorPageShell } from '@/components/tools/CalculatorPageShell';
import { HeartRateZonesCalculator } from '@/components/tools/HeartRateZonesCalculator';
import { HEART_RATE_ZONES_COPY, heartRateZonesSources } from '@/lib/heart-rate-zones-content';
import type { HomeLanguage } from '@/lib/intl-languages';

/** The heart rate zone calculator page in one language. */
export function HeartRateZonesCalculatorPage({ language }: { language: HomeLanguage }) {
  return (
    <CalculatorPageShell
      tool="heart-rate-zones"
      language={language}
      copy={HEART_RATE_ZONES_COPY[language]}
      sources={heartRateZonesSources()}
    >
      <HeartRateZonesCalculator language={language} />
    </CalculatorPageShell>
  );
}
