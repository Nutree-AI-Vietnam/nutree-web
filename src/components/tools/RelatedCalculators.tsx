import Link from 'next/link';
import { calculatorName } from '@/lib/calculator-content';
import { ALL_TOOLS_LABEL, RELATED_CALCULATORS_TITLE } from '@/lib/calculator-labels';
import { CALCULATOR_PATHS, CALCULATOR_TOOLS, toolsIndexPath, type CalculatorTool } from '@/lib/calculator-tools';
import type { HomeLanguage } from '@/lib/intl-languages';

/** Links from one calculator to the others, each with its own anchor text (seo-process rule 4). */
export function RelatedCalculators({ current, language }: { current: CalculatorTool; language: HomeLanguage }) {
  return (
    <nav aria-label={RELATED_CALCULATORS_TITLE[language]} className="mt-10">
      <h2 className="font-display text-2xl font-bold text-foreground">{RELATED_CALCULATORS_TITLE[language]}</h2>
      <ul className="mt-4 flex flex-wrap gap-3">
        {CALCULATOR_TOOLS.filter((tool) => tool !== current).map((tool) => (
          <li key={tool}>
            <Link
              href={CALCULATOR_PATHS[tool][language]}
              className="inline-flex min-h-11 items-center rounded-full border border-primary-forest/20 bg-white px-5 text-base font-semibold text-primary-forest transition-colors hover:border-primary-forest/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-teal focus-visible:ring-offset-2"
            >
              {calculatorName(tool, language)}
            </Link>
          </li>
        ))}
        <li>
          <Link
            href={toolsIndexPath(language)}
            className="inline-flex min-h-11 items-center rounded-full bg-primary-forest px-5 text-base font-semibold text-white transition-colors hover:bg-primary-emerald focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-teal focus-visible:ring-offset-2"
          >
            {ALL_TOOLS_LABEL[language]}
          </Link>
        </li>
      </ul>
    </nav>
  );
}
