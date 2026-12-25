import { getPostBySlug } from './blog';
import { isBlogLocale } from './blog-locales';
import { calculatorPath } from './calculator-tools';
import type { HomeLanguage } from './intl-languages';

/**
 * Links under the TDEE explainer. Macro and protein stay in the page's language.
 * The third link is the calorie-banking article when that language has one
 * (`/en/blog/calorie-banking` today). Otherwise it is the calorie-deficit calculator,
 * so Spanish does not point at a missing post.
 */
export function tdeeNextHrefs(language: HomeLanguage): {
  macro: string;
  protein: string;
  third: string;
  bmi: string;
} {
  const post = isBlogLocale(language) ? getPostBySlug(language, 'calorie-banking') : undefined;
  return {
    macro: calculatorPath('macro', language),
    protein: calculatorPath('protein', language),
    third: post?.url ?? calculatorPath('calorie-deficit', language),
    bmi: calculatorPath('bmi', language),
  };
}
