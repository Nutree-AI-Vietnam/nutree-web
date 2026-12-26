import { BmiCalculator } from '@/components/tools/BmiCalculator';
import { CalculatorPageShell } from '@/components/tools/CalculatorPageShell';
import { KoBmiGuide } from '@/components/tools/KoBmiGuide';
import { ThBmiGuide } from '@/components/tools/ThBmiGuide';
import { BMI_COPY, bmiSources } from '@/lib/bmi-content';
import type { HomeLanguage } from '@/lib/intl-languages';

/** The BMI calculator page in one language. */
export function BmiCalculatorPage({ language }: { language: HomeLanguage }) {
  return (
    <CalculatorPageShell
      tool="bmi"
      language={language}
      copy={BMI_COPY[language]}
      sources={bmiSources(language)}
      afterTool={language === 'th' ? <ThBmiGuide /> : language === 'ko' ? <KoBmiGuide /> : null}
    >
      <BmiCalculator language={language} />
    </CalculatorPageShell>
  );
}
