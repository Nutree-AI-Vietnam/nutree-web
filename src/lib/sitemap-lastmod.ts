import { execFileSync } from 'node:child_process';
import { existsSync, statSync } from 'node:fs';
import path from 'node:path';
import { aboutFromPath } from './about-content';
import { CALORIE_SCANNER_PATH } from './calorie-scanner-content';
import { calculatorFromPath, toolsIndexFromPath, type CalculatorLanguage, type CalculatorTool } from './calculator-tools';
import { compareFromPath, compareIndexFromPath } from './compare/registry';
import { HOME_PATH } from './home-language';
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
  return [`src/lib/locales/${language}/home-metadata.ts`, 'src/lib/intl-languages.ts', 'src/lib/translations-intl.ts'];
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

/** Source files whose last commit (or, if uncommitted, mtime) dates this URL. */
export function sourceFilesForSitemapPath(pathname: string): string[] {
  const about = aboutFromPath(pathname);
  if (about) return existing(['src/lib/about-content.ts']);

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

  if (pathname === CALORIE_SCANNER_PATH.vi || pathname === CALORIE_SCANNER_PATH.en) {
    return existing(['src/lib/calorie-scanner-content.ts']);
  }

  if (pathname === '/mua-goi') return existing(['src/lib/pay-page-content.ts']);

  const page = pageFamilyFromPath(pathname);
  if (page) return existing(pageFamilyFiles(page.family, page.language));

  if (pathname === HOME_PATH.vi || pathname === HOME_PATH.en || intlLanguageFromPath(pathname)) {
    return existing(homeFiles(pathname));
  }

  return existing(['src/lib/constants.ts']);
}

function rememberGitHistory() {
  if (gitReady) return;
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
    // No git history in this environment. File mtimes are the fallback, not the build clock.
  }
}

function mtime(file: string): string | undefined {
  try {
    return statSync(path.join(ROOT, file)).mtime.toISOString();
  } catch {
    return undefined;
  }
}

/**
 * Newest real content date among the files. Git commit time when the file is tracked,
 * otherwise the file's own mtime. Never the time the sitemap happened to be built.
 */
export function contentLastModified(files: string[]): string | undefined {
  rememberGitHistory();
  let newest: string | undefined;
  for (const file of files) {
    const date = gitDates.get(file) ?? mtime(file);
    if (date && (!newest || date > newest)) newest = date;
  }
  return newest;
}
