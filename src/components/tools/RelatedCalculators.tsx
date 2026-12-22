import Link from 'next/link';
import { calculatorName } from '@/lib/calculator-content';
import { ALL_TOOLS_LABEL, RELATED_CALCULATORS_TITLE } from '@/lib/calculator-labels';
import { CALORIE_SCANNER_HUB, CALORIE_SCANNER_PATH, isScannerLocale } from '@/lib/calorie-scanner-content';
import { CALCULATOR_PATHS, CALCULATOR_TOOLS, toolsIndexPath, type CalculatorTool } from '@/lib/calculator-tools';
import type { HomeLanguage } from '@/lib/intl-languages';
import {
  VIETNAMESE_RELATED_TOOLS_HEADING,
  vietnameseRelatedToolLinks,
  type VietnameseToolLink,
} from '@/lib/vietnamese-tool-links';

/** Energy tools where a logged meal is the next step. Vietnamese adds the scanner in vietnamese-tool-links. */
const ENERGY_WITH_SCANNER = new Set<CalculatorTool>(['tdee', 'macro', 'protein', 'calorie-deficit']);

/** Scanner pill on English and Spanish energy tools. Vietnamese pages already link it. */
export function relatedEnergyScannerLink(
  current: CalculatorTool,
  language: HomeLanguage,
): { href: string; label: string } | undefined {
  if (language === 'vi' || !isScannerLocale(language) || !ENERGY_WITH_SCANNER.has(current)) return undefined;
  return { href: CALORIE_SCANNER_PATH[language], label: CALORIE_SCANNER_HUB[language].name };
}

const pillClass =
  'inline-flex min-h-11 items-center rounded-full border border-primary-forest/20 bg-white px-5 text-base font-semibold text-primary-forest transition-colors hover:border-primary-forest/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-teal focus-visible:ring-offset-2';

/** A short list of neighbouring tools. Vietnamese pages use two to four links; other languages list the rest. */
export function RelatedToolLinks({ label, links }: { label: string; links: VietnameseToolLink[] }) {
  return (
    <nav aria-label={label} className="mt-10">
      <h2 id="related-tools" className="scroll-mt-6 font-display text-2xl font-bold text-foreground">
        {label}
      </h2>
      <ul className="mt-4 flex flex-wrap gap-3">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className={pillClass}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** Links from one calculator to the others, each with its own anchor text (seo-process rule 4). */
export function RelatedCalculators({ current, language }: { current: CalculatorTool; language: HomeLanguage }) {
  if (language === 'vi') {
    return (
      <RelatedToolLinks label={VIETNAMESE_RELATED_TOOLS_HEADING} links={vietnameseRelatedToolLinks(current)} />
    );
  }

  const scanner = relatedEnergyScannerLink(current, language);

  return (
    <nav aria-label={RELATED_CALCULATORS_TITLE[language]} className="mt-10">
      <h2 id="related-tools" className="scroll-mt-6 font-display text-2xl font-bold text-foreground">
        {RELATED_CALCULATORS_TITLE[language]}
      </h2>
      <ul className="mt-4 flex flex-wrap gap-3">
        {CALCULATOR_TOOLS.filter((tool) => tool !== current).map((tool) => (
          <li key={tool}>
            <Link href={CALCULATOR_PATHS[tool][language]} className={pillClass}>
              {calculatorName(tool, language)}
            </Link>
          </li>
        ))}
        {scanner && (
          <li>
            <Link href={scanner.href} className={pillClass}>
              {scanner.label}
            </Link>
          </li>
        )}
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
