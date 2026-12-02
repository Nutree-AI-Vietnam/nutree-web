/**
 * Registry of the free-standing calculators and their URL in each of the seven languages. The
 * language picker, the footer, the sitemap, the routing helpers and the page metadata all read
 * from here, so adding a tool is one entry in `SLUGS` plus its pages.
 *
 * Vietnamese keeps its own slug (`/tinh-bmi`); English is `/en/<slug>` and the other five are
 * `/<lang>/<slug>`, all with the same English slug.
 */
export const CALCULATOR_LANGUAGES = ['vi', 'en', 'es', 'fr', 'de', 'ja', 'zh'] as const;
export type CalculatorLanguage = (typeof CALCULATOR_LANGUAGES)[number];

export const CALCULATOR_TOOLS = ['tdee', 'bmi', 'protein'] as const;
export type CalculatorTool = (typeof CALCULATOR_TOOLS)[number];

const SLUGS: Record<CalculatorTool, { vi: string; other: string }> = {
  tdee: { vi: 'tinh-tdee', other: 'tdee-calculator' },
  bmi: { vi: 'tinh-bmi', other: 'bmi-calculator' },
  protein: { vi: 'tinh-protein', other: 'protein-calculator' },
};

/** Slug used under /en, /es, /fr, /de, /ja and /zh. */
export const INTL_CALCULATOR_SLUGS: string[] = CALCULATOR_TOOLS.map((tool) => SLUGS[tool].other);

export function calculatorPath(tool: CalculatorTool, language: CalculatorLanguage): string {
  return language === 'vi' ? `/${SLUGS[tool].vi}` : `/${language}/${SLUGS[tool].other}`;
}

function pathsFor(tool: CalculatorTool): Record<CalculatorLanguage, string> {
  return Object.fromEntries(CALCULATOR_LANGUAGES.map((language) => [language, calculatorPath(tool, language)])) as Record<
    CalculatorLanguage,
    string
  >;
}

export const CALCULATOR_PATHS: Record<CalculatorTool, Record<CalculatorLanguage, string>> = {
  tdee: pathsFor('tdee'),
  bmi: pathsFor('bmi'),
  protein: pathsFor('protein'),
};

/** hreflang → path for one tool: the seven languages, and x-default on English (as the home page does). */
export function calculatorAlternates(tool: CalculatorTool): Record<string, string> {
  return { ...CALCULATOR_PATHS[tool], 'x-default': CALCULATOR_PATHS[tool].en };
}

/** Which tool and language a path belongs to, ignoring a trailing slash, a query and a hash. */
export function calculatorFromPath(
  pathname: string | null | undefined,
): { tool: CalculatorTool; language: CalculatorLanguage } | undefined {
  if (!pathname) return undefined;
  const clean = pathname.split('?')[0].split('#')[0];
  const path = clean.length > 1 ? clean.replace(/\/$/, '') : clean;
  for (const tool of CALCULATOR_TOOLS) {
    const language = CALCULATOR_LANGUAGES.find((item) => CALCULATOR_PATHS[tool][item] === path);
    if (language) return { tool, language };
  }
  return undefined;
}
