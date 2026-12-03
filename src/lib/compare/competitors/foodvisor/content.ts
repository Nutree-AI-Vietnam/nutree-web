import type { CompareContent } from '../../types';
import { FOODVISOR_DE } from './de';
import { FOODVISOR_EN } from './en';
import { FOODVISOR_ES } from './es';
import { FOODVISOR_FR } from './fr';
import { FOODVISOR_JA } from './ja';
import { FOODVISOR_VI } from './vi';
import { FOODVISOR_ZH } from './zh';
import { FOODVISOR_FACTS } from './facts';

export const FOODVISOR_CONTENT: CompareContent = {
  facts: FOODVISOR_FACTS,
  copy: {
    vi: FOODVISOR_VI,
    en: FOODVISOR_EN,
    es: FOODVISOR_ES,
    fr: FOODVISOR_FR,
    de: FOODVISOR_DE,
    ja: FOODVISOR_JA,
    zh: FOODVISOR_ZH,
  },
};
