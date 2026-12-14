/**
 * Registry of the free-standing calculators and their URL in each of the seven languages. The
 * language picker, the footer, the sitemap, the tools index, the routing helpers and the page
 * metadata all read from here, so adding a tool is one line in `CALCULATOR_REGISTRY` (plus its
 * own files; see docs/adding-a-calculator.md).
 *
 * Vietnamese keeps its own slug (`/tinh-bmi`); English is `/en/<slug>` and the other five are
 * `/<lang>/<slug>`, all with the same English slug.
 */
import { indexedLanguageAlternates } from './noindex-locales';

export const CALCULATOR_LANGUAGES = ['vi', 'en', 'es', 'fr', 'de', 'ja', 'zh', 'zh-tw', 'ko', 'th', 'id', 'ms', 'ru', 'km', 'my', 'ar'] as const;
export type CalculatorLanguage = (typeof CALCULATOR_LANGUAGES)[number];

/** Headings on the tools index: energy and weight; body measurements; activity, sleep and hydration. */
export const CALCULATOR_GROUPS = ['energy', 'body', 'lifestyle'] as const;
export type CalculatorGroup = (typeof CALCULATOR_GROUPS)[number];

interface CalculatorEntry {
  /** Key used in the content registry (`calculator-content.ts`). */
  id: string;
  /** Vietnamese slug, served at `/<vi>`. */
  vi: string;
  /** Slug under /en, /es, /fr, /de, /ja and /zh. */
  other: string;
  group: CalculatorGroup;
}

/** One tool per line, in the order the index and the footer list them within a group. */
export const CALCULATOR_REGISTRY = [
  { id: 'tdee', vi: 'tinh-tdee', other: 'tdee-calculator', group: 'energy' },
  { id: 'bmi', vi: 'tinh-bmi', other: 'bmi-calculator', group: 'body' },
  { id: 'protein', vi: 'tinh-protein', other: 'protein-calculator', group: 'energy' },
  { id: 'calorie-deficit', vi: 'tinh-tham-hut-calo', other: 'calorie-deficit-calculator', group: 'energy' },
  { id: 'macro', vi: 'tinh-macro', other: 'macro-calculator', group: 'energy' },
  { id: 'bmr', vi: 'tinh-bmr', other: 'bmr-calculator', group: 'energy' },
  { id: 'water-intake', vi: 'tinh-luong-nuoc', other: 'water-intake-calculator', group: 'lifestyle' },
  { id: 'body-fat', vi: 'tinh-ty-le-mo', other: 'body-fat-calculator', group: 'body' },
  { id: 'ideal-weight', vi: 'tinh-can-nang-ly-tuong', other: 'ideal-weight-calculator', group: 'body' },
  { id: 'waist-to-height', vi: 'tinh-vong-eo-chieu-cao', other: 'waist-to-height-ratio-calculator', group: 'body' },
  { id: 'heart-rate-zones', vi: 'tinh-nhip-tim', other: 'heart-rate-zone-calculator', group: 'lifestyle' },
  { id: 'calories-burned', vi: 'tinh-calo-tieu-hao', other: 'calories-burned-calculator', group: 'lifestyle' },
  { id: 'sleep', vi: 'tinh-gio-ngu', other: 'sleep-calculator', group: 'lifestyle' },
  { id: 'micronutrients', vi: 'tinh-vi-chat', other: 'micronutrient-calculator', group: 'energy' },
  // --- add new tools above this line ---
] as const satisfies readonly CalculatorEntry[];

export type CalculatorTool = (typeof CALCULATOR_REGISTRY)[number]['id'];
export const CALCULATOR_TOOLS: readonly CalculatorTool[] = CALCULATOR_REGISTRY.map((entry) => entry.id);

const ENTRIES: Record<CalculatorTool, CalculatorEntry> = Object.fromEntries(
  CALCULATOR_REGISTRY.map((entry) => [entry.id, entry]),
) as Record<CalculatorTool, CalculatorEntry>;

export function calculatorGroup(tool: CalculatorTool): CalculatorGroup {
  return ENTRIES[tool].group;
}

/** Slug used under /en, /es, /fr, /de, /ja and /zh. */
export const INTL_CALCULATOR_SLUGS: string[] = CALCULATOR_TOOLS.map((tool) => ENTRIES[tool].other);

export function calculatorPath(tool: CalculatorTool, language: CalculatorLanguage): string {
  return language === 'vi' ? `/${ENTRIES[tool].vi}` : `/${language}/${ENTRIES[tool].other}`;
}

function pathsFor(tool: CalculatorTool): Record<CalculatorLanguage, string> {
  return Object.fromEntries(CALCULATOR_LANGUAGES.map((language) => [language, calculatorPath(tool, language)])) as Record<
    CalculatorLanguage,
    string
  >;
}

export const CALCULATOR_PATHS: Record<CalculatorTool, Record<CalculatorLanguage, string>> = Object.fromEntries(
  CALCULATOR_TOOLS.map((tool) => [tool, pathsFor(tool)]),
) as Record<CalculatorTool, Record<CalculatorLanguage, string>>;

/** hreflang → path for one tool. x-default is English. Noindexed locales are omitted. */
export function calculatorAlternates(tool: CalculatorTool): Record<string, string> {
  return indexedLanguageAlternates({ ...CALCULATOR_PATHS[tool], 'x-default': CALCULATOR_PATHS[tool].en });
}

function cleanPath(pathname: string | null | undefined): string | undefined {
  if (!pathname) return undefined;
  const clean = pathname.split('?')[0].split('#')[0];
  return clean.length > 1 ? clean.replace(/\/$/, '') : clean;
}

/** Which tool and language a path belongs to, ignoring a trailing slash, a query and a hash. */
export function calculatorFromPath(
  pathname: string | null | undefined,
): { tool: CalculatorTool; language: CalculatorLanguage } | undefined {
  const path = cleanPath(pathname);
  if (!path) return undefined;
  for (const tool of CALCULATOR_TOOLS) {
    const language = CALCULATOR_LANGUAGES.find((item) => CALCULATOR_PATHS[tool][item] === path);
    if (language) return { tool, language };
  }
  return undefined;
}

/** The tools index: `/cong-cu`, `/en/tools`, `/<lang>/tools`. */
const TOOLS_INDEX_SLUG = { vi: 'cong-cu', other: 'tools' } as const;
export const INTL_TOOLS_INDEX_SLUG: string = TOOLS_INDEX_SLUG.other;

export function toolsIndexPath(language: CalculatorLanguage): string {
  return language === 'vi' ? `/${TOOLS_INDEX_SLUG.vi}` : `/${language}/${TOOLS_INDEX_SLUG.other}`;
}

export const TOOLS_INDEX_PATHS: Record<CalculatorLanguage, string> = Object.fromEntries(
  CALCULATOR_LANGUAGES.map((language) => [language, toolsIndexPath(language)]),
) as Record<CalculatorLanguage, string>;

/** hreflang → path for the tools index. x-default is English. Noindexed locales are omitted. */
export function toolsIndexAlternates(): Record<string, string> {
  return indexedLanguageAlternates({ ...TOOLS_INDEX_PATHS, 'x-default': TOOLS_INDEX_PATHS.en });
}

/** Which language's tools index a path is, if it is one. */
export function toolsIndexFromPath(pathname: string | null | undefined): CalculatorLanguage | undefined {
  const path = cleanPath(pathname);
  return CALCULATOR_LANGUAGES.find((language) => TOOLS_INDEX_PATHS[language] === path);
}
