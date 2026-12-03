import type { CompareContent } from '../../types';
import { MYFITNESSPAL_DE } from './de';
import { MYFITNESSPAL_EN } from './en';
import { MYFITNESSPAL_ES } from './es';
import { MYFITNESSPAL_FACTS } from './facts';
import { MYFITNESSPAL_FR } from './fr';
import { MYFITNESSPAL_JA } from './ja';
import { MYFITNESSPAL_VI } from './vi';
import { MYFITNESSPAL_ZH } from './zh';

export const MYFITNESSPAL_CONTENT: CompareContent = {
  facts: MYFITNESSPAL_FACTS,
  copy: {
    vi: MYFITNESSPAL_VI,
    en: MYFITNESSPAL_EN,
    es: MYFITNESSPAL_ES,
    fr: MYFITNESSPAL_FR,
    de: MYFITNESSPAL_DE,
    ja: MYFITNESSPAL_JA,
    zh: MYFITNESSPAL_ZH,
  },
};
