import { HEART_RATE_ZONES_DE } from './calculators/heart-rate-zones/de';
import { HEART_RATE_ZONES_EN } from './calculators/heart-rate-zones/en';
import { HEART_RATE_ZONES_ES } from './calculators/heart-rate-zones/es';
import { HEART_RATE_ZONES_FR } from './calculators/heart-rate-zones/fr';
import { HEART_RATE_ZONES_JA } from './calculators/heart-rate-zones/ja';
import type { HeartRateZonesCopy } from './calculators/heart-rate-zones/types';
import { HEART_RATE_ZONES_VI } from './calculators/heart-rate-zones/vi';
import { HEART_RATE_ZONES_ZH } from './calculators/heart-rate-zones/zh';
import type { CalculatorContent, CalculatorSource } from './calculators/types';
import { calculatorAlternates, CALCULATOR_PATHS } from './calculator-tools';
import type { HomeLanguage } from './intl-languages';
import { HEART_RATE_ZONES_ZH_TW } from './calculators/heart-rate-zones/zh-tw';
import { HEART_RATE_ZONES_KO } from './calculators/heart-rate-zones/ko';
import { HEART_RATE_ZONES_TH } from './calculators/heart-rate-zones/th';
import { HEART_RATE_ZONES_ID } from './calculators/heart-rate-zones/id';
import { HEART_RATE_ZONES_MS } from './calculators/heart-rate-zones/ms';
import { HEART_RATE_ZONES_RU } from './calculators/heart-rate-zones/ru';
import { HEART_RATE_ZONES_KM } from './calculators/heart-rate-zones/km';
import { HEART_RATE_ZONES_MY } from './calculators/heart-rate-zones/my';
import { HEART_RATE_ZONES_AR } from './calculators/heart-rate-zones/ar';

export const HEART_RATE_ZONES_PATH: Record<HomeLanguage, string> = CALCULATOR_PATHS['heart-rate-zones'];

/** hreflang → path, for metadata and the sitemap. x-default is English, as on the other tools. */
export const HEART_RATE_ZONES_LANGUAGE_ALTERNATES: Record<string, string> = calculatorAlternates('heart-rate-zones');

export const HEART_RATE_ZONES_COPY: Record<HomeLanguage, HeartRateZonesCopy> = {
  vi: HEART_RATE_ZONES_VI,
  en: HEART_RATE_ZONES_EN,
  es: HEART_RATE_ZONES_ES,
  fr: HEART_RATE_ZONES_FR,
  de: HEART_RATE_ZONES_DE,
  ja: HEART_RATE_ZONES_JA,
  zh: HEART_RATE_ZONES_ZH,
  'zh-tw': HEART_RATE_ZONES_ZH_TW,
  ko: HEART_RATE_ZONES_KO,
  th: HEART_RATE_ZONES_TH,
  id: HEART_RATE_ZONES_ID,
  ms: HEART_RATE_ZONES_MS,
  ru: HEART_RATE_ZONES_RU,
  km: HEART_RATE_ZONES_KM,
  my: HEART_RATE_ZONES_MY,
  ar: HEART_RATE_ZONES_AR,
};

/**
 * Each source was opened on 2026-12-03 and checked against the claim it backs:
 * - American Heart Association, "Target Heart Rates Chart" (reviewed 2024-08-12): maximum heart rate
 *   is about 220 minus age; moderate about 50–70% of maximum, vigorous about 70–85%; the age table
 *   (age 30: 95–162 bpm, maximum 190); some drugs and medications may lower maximum heart rate and
 *   target zone; with a heart condition or medication, ask a health care professional.
 * - Tanaka, Monahan & Seals (2001), PMID 11153730 (abstract read through Europe PMC; PubMed itself
 *   needs cookies): 351 studies, 492 groups, 18,712 subjects; 208 − 0.7 × age; 514 healthy subjects;
 *   220 − age underestimates HRmax in older adults.
 * - Rugbumrung et al. (2025), Int J Exerc Sci 18(8):695–711 (PMC12408077): THR = [(MHR − RHR) ×
 *   %Intensity] + RHR; ACSM moderate "40% to 59% of the heart rate reserve"; 220 − age "may be off
 *   by 7–20 bpm".
 * - American Heart Association, "All About Heart Rate" (reviewed 2024-05-13): "Beta blockers, calcium
 *   channel blockers and several other medications can slow your heart rate."
 * - CDC, "Measuring physical activity intensity": moderate = a level of effort of 5 or 6 on a 0 to 10
 *   scale; "can talk, but not sing".
 */
const HEART_RATE_ZONES_SOURCES: CalculatorSource[] = [
  {
    label: 'American Heart Association (reviewed 2024). Target heart rates chart.',
    href: 'https://www.heart.org/en/healthy-living/exercise-and-physical-activity/fitness-basics/target-heart-rates',
  },
  {
    label: 'Tanaka H, Monahan KD, Seals DR (2001). Age-predicted maximal heart rate revisited. Journal of the American College of Cardiology, 37(1):153–156.',
    href: 'https://pubmed.ncbi.nlm.nih.gov/11153730/',
  },
  {
    label:
      'Rugbumrung M et al. (2025). Effects of aerobic exercise on physical fitness in obesity using Fox vs. Tanaka’s maximum heart rate and percentage vs. Karvonen methods. International Journal of Exercise Science, 18(8):695–711.',
    href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12408077/',
  },
  {
    label: 'American Heart Association (reviewed 2024). All about heart rate (pulse).',
    href: 'https://www.heart.org/en/health-topics/high-blood-pressure/the-facts-about-high-blood-pressure/all-about-heart-rate-pulse',
  },
  {
    label: 'Centers for Disease Control and Prevention. Measuring physical activity intensity.',
    href: 'https://www.cdc.gov/physical-activity-basics/measuring/index.html',
  },
];

export function heartRateZonesSources(): CalculatorSource[] {
  return HEART_RATE_ZONES_SOURCES;
}

export const HEART_RATE_ZONES_CONTENT: CalculatorContent = {
  copy: HEART_RATE_ZONES_COPY,
  sources: heartRateZonesSources,
};
