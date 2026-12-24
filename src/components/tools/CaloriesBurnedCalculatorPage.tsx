import Link from 'next/link';
import { CalculatorPageShell } from '@/components/tools/CalculatorPageShell';
import { CaloriesBurnedCalculator } from '@/components/tools/CaloriesBurnedCalculator';
import { CaloriesBurnedReferenceTable } from '@/components/tools/CaloriesBurnedReferenceTable';
import { CALORIES_BURNED_COPY, caloriesBurnedSources } from '@/lib/calories-burned-content';
import type { HomeLanguage } from '@/lib/intl-languages';

const clusterLinkClass =
  'font-semibold text-primary-forest underline decoration-primary-teal/60 underline-offset-2';

/** Contextual links from a session burn to a daily calorie target, English and Spanish only. */
function CaloriesBurnedClusterLinks({ language }: { language: 'en' | 'es' }) {
  if (language === 'en') {
    return (
      <p className="mt-10 text-base leading-relaxed text-muted">
        To turn a session figure into a daily calorie target, start with the{' '}
        <Link href="/en/tdee-calculator" className={clusterLinkClass}>
          TDEE calculator
        </Link>{' '}
        for maintenance calories, then the{' '}
        <Link href="/en/calorie-deficit-calculator" className={clusterLinkClass}>
          calorie deficit calculator
        </Link>{' '}
        for a target at a chosen pace.
      </p>
    );
  }

  return (
    <p className="mt-10 text-base leading-relaxed text-muted">
      Para pasar las calorías de una sesión a un objetivo diario, usa la{' '}
      <Link href="/es/tdee-calculator" className={clusterLinkClass}>
        calculadora de TDEE
      </Link>{' '}
      para las calorías de mantenimiento y la{' '}
      <Link href="/es/calorie-deficit-calculator" className={clusterLinkClass}>
        calculadora de déficit calórico
      </Link>{' '}
      para un objetivo según el ritmo.
    </p>
  );
}

/** The calories burned calculator page in one language. */
export function CaloriesBurnedCalculatorPage({ language }: { language: HomeLanguage }) {
  return (
    <CalculatorPageShell
      tool="calories-burned"
      language={language}
      copy={CALORIES_BURNED_COPY[language]}
      sources={caloriesBurnedSources()}
      afterTool={
        language === 'en' || language === 'es' ? <CaloriesBurnedReferenceTable language={language} /> : null
      }
      extra={language === 'en' || language === 'es' ? <CaloriesBurnedClusterLinks language={language} /> : null}
    >
      <CaloriesBurnedCalculator language={language} />
    </CalculatorPageShell>
  );
}
