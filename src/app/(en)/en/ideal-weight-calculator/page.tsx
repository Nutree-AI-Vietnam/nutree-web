import { IdealWeightCalculatorPage } from '@/components/tools/IdealWeightCalculatorPage';
import { createPageMetadata } from '@/lib/seo';
import {
  IDEAL_WEIGHT_COPY,
  IDEAL_WEIGHT_LANGUAGE_ALTERNATES,
  IDEAL_WEIGHT_PATH,
} from '@/lib/ideal-weight-content';

export const metadata = createPageMetadata({
  title: IDEAL_WEIGHT_COPY.en.metaTitle,
  description: IDEAL_WEIGHT_COPY.en.metaDescription,
  path: IDEAL_WEIGHT_PATH.en,
  ogLocale: 'en_US',
  languages: IDEAL_WEIGHT_LANGUAGE_ALTERNATES,
});

export default function EnglishIdealWeightCalculatorPage() {
  return <IdealWeightCalculatorPage language="en" />;
}
