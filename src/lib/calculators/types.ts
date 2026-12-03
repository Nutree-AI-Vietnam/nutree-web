import type { ChinaCategory, BmiCategory, JapanCategory } from '../bmi';
import type { PaceKgPerWeek } from '../calorie-deficit';
import type { HomeLanguage } from '../intl-languages';
import type { ProteinProfile } from '../protein';

export interface FaqItem {
  question: string;
  answer: string;
}

export interface CalculatorSource {
  label: string;
  href: string;
  /** Language of the cited document, for the `lang` attribute; English when omitted. */
  lang?: string;
}

/** Copy shared by every calculator page, beyond the tool's own labels. */
export interface PageCopy {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  how: { title: string; paragraphs: string[] };
  limits: { title: string; text: string };
  faqTitle: string;
  faq: FaqItem[];
}

export interface BmiCopy extends PageCopy {
  form: {
    legend: string;
    asian: string;
    asianHint: string;
    outOfRange: string;
  };
  result: {
    title: string;
    bmi: string;
    category: string;
    healthy: string;
    healthyValue: (low: string, high: string, unit: string) => string;
    asianBelow: string;
    asianReached: (point: string) => string;
  };
  categories: Record<BmiCategory, string>;
  /** Only the Japanese and Chinese pages show their national classification next to WHO's. */
  national?: {
    label: string;
    japan?: Record<JapanCategory, string>;
    china?: Record<ChinaCategory, string>;
  };
}

export interface ProteinCopy extends PageCopy {
  form: {
    legend: string;
    profile: string;
    profiles: Record<ProteinProfile, { label: string; hint: string }>;
    outOfRange: string;
  };
  result: {
    title: string;
    perDay: string;
    grams: (low: string, high: string) => string;
    perKg: string;
    perKgValue: (low: string, high: string) => string;
    perMeal: string;
    perMealValue: (grams: string) => string;
    note: string;
  };
}

export interface CalorieDeficitCopy extends PageCopy {
  form: {
    legend: string;
    pace: string;
    /** One pace option, e.g. "0.5 kg a week"; `unit` is 'kg' or 'lb'. */
    paceOption: (amount: string, unit: 'kg' | 'lb') => string;
    outOfRange: string;
  };
  result: {
    title: string;
    maintenance: string;
    deficit: string;
    target: string;
    below: string;
    perDay: string;
    belowValue: (percent: string) => string;
    /** Shown instead of the target when it would be under the floor. */
    floorTitle: string;
    /** Says the target would be under the floor for this sex, that the floor is shown instead, and that the pace is too fast for this body size. */
    floorText: (floor: string, sex: 'female' | 'male') => string;
    /** Suggest a slower pace; `pace` is the fastest listed one that stays at or above the floor. */
    slowerPace: (pace: string) => string;
    noPaceFits: string;
    /** The chosen pace is faster than the 1–2 lb a week range CDC describes as gradual. */
    fastNote: string;
    adaptNote: string;
  };
}

export type { PaceKgPerWeek };

/**
 * Short name and one-sentence description of a tool, in each language. They are the anchor text of
 * every link to the tool (footer, related calculators) and its card on the tools index. They sit in
 * their own small file per tool (`calculators/<tool>/card.ts`) so the footer, which is in every
 * page's client bundle, does not pull in the tool's full copy.
 */
export type CalculatorCard = Record<HomeLanguage, { name: string; summary: string }>;

/** What the shared tests read from a tool's full copy. */
export interface CalculatorPageMeta {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  faq?: FaqItem[];
}

export interface CalculatorContent {
  /** The tool's own per-language page copy. */
  copy: Record<HomeLanguage, CalculatorPageMeta>;
  sources: (language: HomeLanguage) => CalculatorSource[];
}
