import { BmiCalculator } from '@/components/tools/BmiCalculator';
import { MacroCalculator } from '@/components/tools/MacroCalculator';
import { TdeeCalculator } from '@/components/tools/TdeeCalculator';
import type { EmbedTool } from '@/lib/embed-snippet';
import type { HomeLanguage } from '@/lib/intl-languages';

/** Renders only the interactive calculator used inside `/embed/<tool>`. */
export function EmbedCalculator({ tool, language }: { tool: EmbedTool; language: HomeLanguage }) {
  switch (tool) {
    case 'tdee':
      return <TdeeCalculator language={language} />;
    case 'bmi':
      return <BmiCalculator language={language} />;
    case 'macro':
      return <MacroCalculator language={language} openLinksInNewTab />;
    default: {
      const _exhaustive: never = tool;
      return _exhaustive;
    }
  }
}
