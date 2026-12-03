import type { CompareContent } from '../../types';
import { CRONOMETER_FACTS } from './facts';
import { CRONOMETER_DE } from './de';
import { CRONOMETER_EN } from './en';
import { CRONOMETER_ES } from './es';
import { CRONOMETER_FR } from './fr';
import { CRONOMETER_JA } from './ja';
import { CRONOMETER_VI } from './vi';
import { CRONOMETER_ZH } from './zh';

export const CRONOMETER_CONTENT: CompareContent = {
  facts: CRONOMETER_FACTS,
  copy: {
    vi: CRONOMETER_VI,
    en: CRONOMETER_EN,
    es: CRONOMETER_ES,
    fr: CRONOMETER_FR,
    de: CRONOMETER_DE,
    ja: CRONOMETER_JA,
    zh: CRONOMETER_ZH,
  },
};
