import { CalculatorPageShell } from '@/components/tools/CalculatorPageShell';
import { MacroCalculator } from '@/components/tools/MacroCalculator';
import { RuMacroGuide } from '@/components/tools/RuMacroGuide';
import type { HomeLanguage } from '@/lib/intl-languages';
import { MACRO_COPY, macroSources } from '@/lib/macro-content';

/** The macro calculator page in one language. */
export function MacroCalculatorPage({ language }: { language: HomeLanguage }) {
  return (
    <CalculatorPageShell
      tool="macro"
      language={language}
      copy={MACRO_COPY[language]}
      sources={macroSources()}
      afterTool={language === 'ru' ? <RuMacroGuide /> : null}
    >
      <MacroCalculator language={language} />
    </CalculatorPageShell>
  );
}
