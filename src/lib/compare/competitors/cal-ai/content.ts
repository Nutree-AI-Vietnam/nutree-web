import type { CompareContent } from '../../types';
import { CAL_AI_FACTS } from './facts';
import { CAL_AI_DE } from './de';
import { CAL_AI_EN } from './en';
import { CAL_AI_ES } from './es';
import { CAL_AI_FR } from './fr';
import { CAL_AI_JA } from './ja';
import { CAL_AI_VI } from './vi';
import { CAL_AI_ZH } from './zh';

export const CAL_AI_CONTENT: CompareContent = {
  facts: CAL_AI_FACTS,
  copy: {
    vi: CAL_AI_VI,
    en: CAL_AI_EN,
    es: CAL_AI_ES,
    fr: CAL_AI_FR,
    de: CAL_AI_DE,
    ja: CAL_AI_JA,
    zh: CAL_AI_ZH,
  },
};
