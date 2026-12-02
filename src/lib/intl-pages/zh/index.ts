import type { IntlPagesContent } from '../types';
import { cancellation } from './cancellation';
import { complaints } from './complaints';
import { deleteAccount } from './delete-account';
import { faq } from './faq';
import { payment } from './payment';
import { pricing } from './pricing';
import { privacy } from './privacy';
import { terms } from './terms';
import { ui } from './ui';
import { usage } from './usage';

export const pages: IntlPagesContent = {
  legal: { privacy, terms, usage, pricing, payment, cancellation, complaints },
  deleteAccount,
  faq,
  ui,
};
