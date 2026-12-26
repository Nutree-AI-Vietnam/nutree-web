import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { SITEMAP_FILE_DATES } from './sitemap-lastmod-map';
import { aboutFromPath } from './about-content';
import { affiliateFromPath } from './affiliate-content';
import { embedLandingFromPath } from './embed-landing-content';
import { CALORIE_SCANNER_PATH } from './calorie-scanner-content';
import { editorialFromPath } from './editorial-paths';
import { calculatorFromPath, toolsIndexFromPath, type CalculatorLanguage, type CalculatorTool } from './calculator-tools';
import { compareFromPath, compareIndexFromPath } from './compare/registry';
import { HOME_PATH } from './home-language';
import { isFoodDbPath } from './food-db';
import { intlLanguageFromPath } from './intl-languages';
import { pageFamilyFromPath, type PageFamily } from './intl-page-paths';

const ROOT = process.cwd();

const CALCULATOR_BARREL: Record<CalculatorTool, string> = {
  tdee: 'src/lib/tdee-content.ts',
  bmi: 'src/lib/bmi-content.ts',
  protein: 'src/lib/protein-content.ts',
  'calorie-deficit': 'src/lib/calorie-deficit-content.ts',
  macro: 'src/lib/macro-content.ts',
  bmr: 'src/lib/bmr-content.ts',
  'water-intake': 'src/lib/water-intake-content.ts',
  'body-fat': 'src/lib/body-fat-content.ts',
  'ideal-weight': 'src/lib/ideal-weight-content.ts',
  'waist-to-height': 'src/lib/waist-to-height-content.ts',
  'heart-rate-zones': 'src/lib/heart-rate-zones-content.ts',
  'calories-burned': 'src/lib/calories-burned-content.ts',
  sleep: 'src/lib/sleep-content.ts',
  micronutrients: 'src/lib/micronutrient-content.ts',
};

const CALCULATOR_LOCALE_DIR: Record<CalculatorTool, string> = {
  tdee: 'src/lib/locales',
  bmi: 'src/lib/calculators/bmi',
  protein: 'src/lib/calculators/protein',
  'calorie-deficit': 'src/lib/calculators/calorie-deficit',
  macro: 'src/lib/calculators/macro',
  bmr: 'src/lib/calculators/bmr',
  'water-intake': 'src/lib/calculators/water-intake',
  'body-fat': 'src/lib/calculators/body-fat',
  'ideal-weight': 'src/lib/calculators/ideal-weight',
  'waist-to-height': 'src/lib/calculators/waist-to-height',
  'heart-rate-zones': 'src/lib/calculators/heart-rate-zones',
  'calories-burned': 'src/lib/calculators/calories-burned',
  sleep: 'src/lib/calculators/sleep',
  micronutrients: 'src/lib/calculators/micronutrients',
};

const POLICY_FAMILIES = new Set<PageFamily>([
  'privacy',
  'terms',
  'usage',
  'pricing',
  'payment',
  'cancellation',
  'complaints',
]);

const gitDates = new Map<string, string>();
let gitReady = false;
let historyComplete: boolean | undefined;

function existing(files: string[]): string[] {
  return files.filter((file) => existsSync(path.join(ROOT, file)));
}

function calculatorLocaleFile(tool: CalculatorTool, language: CalculatorLanguage): string {
  if (tool === 'tdee') return `src/lib/locales/${language}/tdee.ts`;
  return `${CALCULATOR_LOCALE_DIR[tool]}/${language}.ts`;
}

function homeFiles(pathname: string): string[] {
  if (pathname === HOME_PATH.vi || pathname === HOME_PATH.en) return ['src/lib/translations.ts', 'src/lib/seo.ts'];
  const language = intlLanguageFromPath(pathname);
  if (!language) return ['src/lib/intl-languages.ts'];
  return [
    `src/lib/locales/${language}/home.ts`,
    `src/lib/locales/${language}/home-metadata.ts`,
    'src/lib/intl-languages.ts',
    'src/lib/translations-intl.ts',
  ];
}

function pageFamilyFiles(family: PageFamily, language: string): string[] {
  const intl = language === 'vi' || language === 'en' ? [] : [`src/lib/intl-pages/${language}/${family}.ts`];
  if (POLICY_FAMILIES.has(family)) return [...intl, 'src/lib/legal-content.ts'];
  if (family === 'why') return [...intl, 'src/lib/why-content.ts'];
  if (family === 'research') return [...intl, 'src/app/(vi)/research/research-content.ts'];
  if (family === 'faq') return [...intl, 'src/lib/translations.ts'];
  if (family === 'contact') return [...intl, 'src/lib/translations.ts'];
  if (family === 'delete-account') return [...intl, 'src/lib/delete-account-content.ts'];
  return intl;
}

/** Source files whose last commit dates this URL. A shallow clone uses the checked-in map instead. */
export function sourceFilesForSitemapPath(pathname: string): string[] {
  const about = aboutFromPath(pathname);
  if (about) return existing(['src/lib/about-content.ts']);

  if (affiliateFromPath(pathname)) return existing(['src/lib/affiliate-content.ts']);

  if (embedLandingFromPath(pathname)) {
    return existing(['src/lib/embed-landing-content.ts', 'src/lib/embed-snippet.ts']);
  }

  if (editorialFromPath(pathname)) return existing(['src/lib/editorial-policy-content.ts']);

  const calculator = calculatorFromPath(pathname);
  if (calculator) {
    return existing([
      CALCULATOR_BARREL[calculator.tool],
      calculatorLocaleFile(calculator.tool, calculator.language),
    ]);
  }

  const toolsLanguage = toolsIndexFromPath(pathname);
  if (toolsLanguage) {
    return existing([
      'src/lib/tools-index-content.ts',
      `src/lib/locales/${toolsLanguage}/tools-index.ts`,
    ]);
  }

  const comparison = compareFromPath(pathname);
  if (comparison) {
    return existing([
      `src/lib/compare/competitors/${comparison.id}/${comparison.language}.ts`,
      `src/lib/compare/competitors/${comparison.id}/facts.ts`,
    ]);
  }

  if (compareIndexFromPath(pathname)) return existing(['src/lib/compare/labels.ts']);

  if (pathname === CALORIE_SCANNER_PATH.vi || pathname === CALORIE_SCANNER_PATH.en || pathname === CALORIE_SCANNER_PATH.es) {
    return existing(['src/lib/calorie-scanner-content.ts', 'src/lib/calorie-scanner-es.ts']);
  }

  if (pathname === '/mua-goi') return existing(['src/lib/pay-page-content.ts']);
  if (pathname === '/thuc-don-giam-can' || pathname.startsWith('/thuc-don-giam-can/')) {
    return existing(['src/lib/meal-plan.ts', 'src/lib/meal-plan-content.ts']);
  }
  if (pathname === '/bang-calo-mon-viet') {
    return existing(['src/lib/meal-plan.ts', 'src/lib/vn-calorie-table.ts']);
  }
  if (pathname === '/ngan-sach-calo-tuan') {
    return existing(['src/app/(vi-static)/ngan-sach-calo-tuan/page.tsx']);
  }
  if (pathname === '/bao-cao-an-uong-2026') {
    return existing(['src/app/(vi-static)/bao-cao-an-uong-2026/page.tsx']);
  }
  if (isFoodDbPath(pathname)) {
    if (pathname.startsWith('/en/')) return existing(['src/lib/food-db/data-en.ts']);
    if (pathname.startsWith('/ja/')) return existing(['src/lib/food-db/data-ja.ts']);
    if (pathname.startsWith('/ko/')) return existing(['src/lib/food-db/data-ko.ts']);
    if (pathname.startsWith('/es/')) return existing(['src/lib/food-db/data-es.ts']);
    return existing(['src/lib/food-db/data-vi.ts']);
  }

  const page = pageFamilyFromPath(pathname);
  if (page) return existing(pageFamilyFiles(page.family, page.language));

  if (pathname === HOME_PATH.vi || pathname === HOME_PATH.en || intlLanguageFromPath(pathname)) {
    return existing(homeFiles(pathname));
  }

  return existing(['src/lib/constants.ts']);
}

/**
 * A shallow clone only contains recent commits, so `git log` misses older files and a
 * checkout timestamp would stamp them with the deploy. That history is not used. The checked-in
 * map is the date of each file's last commit when this map was generated from a full clone.
 */
function gitHistoryIsComplete(): boolean {
  if (historyComplete !== undefined) return historyComplete;
  try {
    const shallow = execFileSync('git', ['rev-parse', '--is-shallow-repository'], {
      cwd: ROOT,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
    historyComplete = shallow === 'false';
  } catch {
    historyComplete = false;
  }
  return historyComplete;
}

function rememberGitHistory(): Map<string, string> {
  if (gitReady) return gitDates;
  gitReady = true;
  try {
    const output = execFileSync('git', ['log', '--pretty=format:%cI', '--name-only'], {
      cwd: ROOT,
      encoding: 'utf8',
      maxBuffer: 64 * 1024 * 1024,
      stdio: ['ignore', 'pipe', 'ignore'],
    });
    let current: string | undefined;
    for (const line of output.split('\n')) {
      if (!line) {
        current = undefined;
        continue;
      }
      if (line.startsWith('20') && line.includes('T')) {
        current = line.trim();
        continue;
      }
      if (current && !gitDates.has(line)) gitDates.set(line, current);
    }
  } catch {
    // No usable git history. The static map is the only date source.
  }
  return gitDates;
}

const DAY = /^\d{4}-\d{2}-\d{2}$/;

/** Newest YYYY-MM-DD among files that have one. A file with no date is skipped, never filled in. */
export function newestContentDate(files: string[], dateOf: (file: string) => string | undefined): string | undefined {
  let newest: string | undefined;
  for (const file of files) {
    const day = dateOf(file)?.slice(0, 10);
    if (!day || !DAY.test(day)) continue;
    if (!newest || day > newest) newest = day;
  }
  return newest;
}

/**
 * Newest real content date among the files.
 * Full git history: the last commit that touched the file, then the static map.
 * Shallow or missing git: the static map only. Never the build clock or a file's modification time.
 */
export function contentLastModified(files: string[]): string | undefined {
  if (!gitHistoryIsComplete()) {
    return newestContentDate(files, (file) => SITEMAP_FILE_DATES[file]);
  }
  const git = rememberGitHistory();
  return newestContentDate(files, (file) => git.get(file) ?? SITEMAP_FILE_DATES[file]);
}
