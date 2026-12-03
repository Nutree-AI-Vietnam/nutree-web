import type { CompareContent } from '../../types';
import { LOSE_IT_FACTS } from './facts';
import { LOSE_IT_DE } from './de';
import { LOSE_IT_EN } from './en';
import { LOSE_IT_ES } from './es';
import { LOSE_IT_FR } from './fr';
import { LOSE_IT_JA } from './ja';
import { LOSE_IT_VI } from './vi';
import { LOSE_IT_ZH } from './zh';

export const LOSE_IT_CONTENT: CompareContent = {
  facts: LOSE_IT_FACTS,
  copy: {
    vi: LOSE_IT_VI,
    en: LOSE_IT_EN,
    es: LOSE_IT_ES,
    fr: LOSE_IT_FR,
    de: LOSE_IT_DE,
    ja: LOSE_IT_JA,
    zh: LOSE_IT_ZH,
  },
};
