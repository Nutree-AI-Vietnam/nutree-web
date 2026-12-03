import type { CompareContent } from '../../types';
import { CALOMEAL_EN } from './en';
import { CALOMEAL_JA } from './ja';
import { CALOMEAL_FACTS } from './facts';

export const CALOMEAL_CONTENT: CompareContent = {
  facts: CALOMEAL_FACTS,
  copy: {
    en: CALOMEAL_EN,
    ja: CALOMEAL_JA,
  },
};
