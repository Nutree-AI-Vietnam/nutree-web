import { WaterIntakeCalculatorPage } from '@/components/tools/WaterIntakeCalculatorPage';
import { createPageMetadata } from '@/lib/seo';
import {
  WATER_INTAKE_COPY,
  WATER_INTAKE_LANGUAGE_ALTERNATES,
  WATER_INTAKE_PATH,
} from '@/lib/water-intake-content';

export const metadata = createPageMetadata({
  title: WATER_INTAKE_COPY.vi.metaTitle,
  description: WATER_INTAKE_COPY.vi.metaDescription,
  path: WATER_INTAKE_PATH.vi,
  languages: WATER_INTAKE_LANGUAGE_ALTERNATES,
});

export default function WaterIntakeViPage() {
  return <WaterIntakeCalculatorPage language="vi" />;
}
