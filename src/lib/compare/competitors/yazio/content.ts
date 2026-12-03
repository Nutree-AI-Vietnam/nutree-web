import type { CompareContent } from '../../types';
import { YAZIO_DE } from './de';
import { YAZIO_EN } from './en';
import { YAZIO_ES } from './es';
import { YAZIO_FACTS } from './facts';
import { YAZIO_FR } from './fr';
import { YAZIO_JA } from './ja';
import { YAZIO_VI } from './vi';
import { YAZIO_ZH } from './zh';

export const YAZIO_CONTENT: CompareContent = {
  facts: YAZIO_FACTS,
  copy: {
    vi: YAZIO_VI,
    en: YAZIO_EN,
    es: YAZIO_ES,
    fr: YAZIO_FR,
    de: YAZIO_DE,
    ja: YAZIO_JA,
    zh: YAZIO_ZH,
  },
};
