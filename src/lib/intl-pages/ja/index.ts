import type { IntlPagesContent } from '../types';
import { cancellation } from './cancellation';
import { complaints } from './complaints';
import { contact } from './contact';
import { deleteAccount } from './delete-account';
import { faq } from './faq';
import { payment } from './payment';
import { pricing } from './pricing';
import { privacy } from './privacy';
import { research } from './research';
import { terms } from './terms';
import { ui } from './ui';
import { usage } from './usage';
import { why } from './why';

export const pages: IntlPagesContent = {
  legal: { privacy, terms, usage, pricing, payment, cancellation, complaints },
  deleteAccount,
  faq,
  why,
  research,
  contact,
  ui,
};
