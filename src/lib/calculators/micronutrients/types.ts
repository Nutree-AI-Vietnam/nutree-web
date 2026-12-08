import type { IronDiet, NutrientId } from '../../micronutrients';
import type { PageCopy } from '../types';

export interface MicronutrientCopy extends PageCopy {
  form: {
    legend: string;
    diet: string;
    diets: Record<IronDiet, { label: string; hint: string }>;
    outOfRange: string;
  };
  result: {
    title: string;
    max: string;
    vitamins: string;
    minerals: string;
    note: string;
  };
  nutrients: Record<NutrientId, string>;
}
