import Link from 'next/link';
import { CalculatorPageShell } from '@/components/tools/CalculatorPageShell';
import { CalorieDeficitCalculator } from '@/components/tools/CalorieDeficitCalculator';
import { CALORIE_DEFICIT_COPY, calorieDeficitSources } from '@/lib/calorie-deficit-content';
import type { HomeLanguage } from '@/lib/intl-languages';

/** The calorie deficit calculator page in one language. */
export function CalorieDeficitCalculatorPage({ language }: { language: HomeLanguage }) {
  return (
    <CalculatorPageShell
      tool="calorie-deficit"
      language={language}
      copy={CALORIE_DEFICIT_COPY[language]}
      sources={calorieDeficitSources()}
      extra={
        language === 'en' ? (
          <p className="mt-10 text-base leading-relaxed text-muted">
            Once you have a daily target, logging is the next step. The{' '}
            <Link
              href="/en/compare/myfitnesspal-alternative"
              className="font-semibold text-primary-forest underline decoration-primary-teal/60 underline-offset-2"
            >
              side-by-side calorie app comparison
            </Link>{' '}
            sets photo logging, macros and a weekly budget next to another tracker, and says where that tracker is
            stronger.
          </p>
        ) : null
      }
    >
      <CalorieDeficitCalculator language={language} />
    </CalculatorPageShell>
  );
}
