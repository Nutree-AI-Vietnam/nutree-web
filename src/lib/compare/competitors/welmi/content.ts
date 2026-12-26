import type { CompareContent } from '../../types';
import { WELMI_EN } from './en';
import { WELMI_ES } from './es';
import { WELMI_FACTS } from './facts';
import { WELMI_VI } from './vi';

export const WELMI_CONTENT: CompareContent = {
  facts: WELMI_FACTS,
  copy: {
    vi: WELMI_VI,
    en: WELMI_EN,
    es: WELMI_ES,
  },
};
