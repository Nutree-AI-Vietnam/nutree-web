import type { WaterGroup, WaterReference } from '../../water-intake';
import type { PageCopy } from '../types';

export interface WaterIntakeCopy extends PageCopy {
  form: {
    legend: string;
    group: string;
    groups: Record<WaterGroup, string>;
    reference: string;
    references: Record<WaterReference, string>;
    adultsOnly: string;
  };
  result: {
    title: string;
    efsaTitle: string;
    efsaNote: string;
    namTitle: string;
    namNote: string;
    total: string;
    litres: (litres: string) => string;
    /** "About 80% of total water comes from drinks." */
    drinksShare: (percent: string) => string;
    drinks: string;
    /** "About 9 glasses of 250 ml". */
    glasses: (glasses: string, ml: string) => string;
    /** EFSA does not split its value in the sources opened for this page. */
    efsaNoSplit: string;
    /** The National Academies value for pregnancy and breastfeeding is not shown. */
    namNotShown: string;
    /** Needs rise with heat and exercise: no number. */
    heatNote: string;
  };
}
