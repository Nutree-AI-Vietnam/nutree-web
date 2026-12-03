import type { CompareContent } from '../../types';
import { MACROFACTOR_DE } from './de';
import { MACROFACTOR_EN } from './en';
import { MACROFACTOR_ES } from './es';
import { MACROFACTOR_FACTS } from './facts';
import { MACROFACTOR_FR } from './fr';
import { MACROFACTOR_JA } from './ja';
import { MACROFACTOR_VI } from './vi';
import { MACROFACTOR_ZH } from './zh';

export const MACROFACTOR_CONTENT: CompareContent = {
  facts: MACROFACTOR_FACTS,
  copy: {
    vi: MACROFACTOR_VI,
    en: MACROFACTOR_EN,
    es: MACROFACTOR_ES,
    fr: MACROFACTOR_FR,
    de: MACROFACTOR_DE,
    ja: MACROFACTOR_JA,
    zh: MACROFACTOR_ZH,
  },
};
