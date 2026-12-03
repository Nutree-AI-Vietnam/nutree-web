import type { CompareContent } from '../../types';
import { LIFESUM_DE } from './de';
import { LIFESUM_EN } from './en';
import { LIFESUM_ES } from './es';
import { LIFESUM_FACTS } from './facts';
import { LIFESUM_FR } from './fr';
import { LIFESUM_JA } from './ja';
import { LIFESUM_VI } from './vi';
import { LIFESUM_ZH } from './zh';

export const LIFESUM_CONTENT: CompareContent = {
  facts: LIFESUM_FACTS,
  copy: {
    vi: LIFESUM_VI,
    en: LIFESUM_EN,
    es: LIFESUM_ES,
    fr: LIFESUM_FR,
    de: LIFESUM_DE,
    ja: LIFESUM_JA,
    zh: LIFESUM_ZH,
  },
};
