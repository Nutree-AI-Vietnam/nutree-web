import type { CompareContent } from '../../types';
import { ASKEN_EN } from './en';
import { ASKEN_JA } from './ja';
import { ASKEN_FACTS } from './facts';

export const ASKEN_CONTENT: CompareContent = {
  facts: ASKEN_FACTS,
  copy: {
    en: ASKEN_EN,
    ja: ASKEN_JA,
  },
};
