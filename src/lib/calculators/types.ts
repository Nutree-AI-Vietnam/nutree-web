import type { ChinaCategory, BmiCategory, JapanCategory } from '../bmi';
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
interface PageCopy {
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
