import { HeartRateZonesCalculatorPage } from '@/components/tools/HeartRateZonesCalculatorPage';
import { createPageMetadata } from '@/lib/seo';
import {
  HEART_RATE_ZONES_COPY,
  HEART_RATE_ZONES_LANGUAGE_ALTERNATES,
  HEART_RATE_ZONES_PATH,
} from '@/lib/heart-rate-zones-content';

export const metadata = createPageMetadata({
  title: HEART_RATE_ZONES_COPY.en.metaTitle,
  description: HEART_RATE_ZONES_COPY.en.metaDescription,
  path: HEART_RATE_ZONES_PATH.en,
  ogLocale: 'en_US',
  languages: HEART_RATE_ZONES_LANGUAGE_ALTERNATES,
});

export default function EnglishHeartRateZonesCalculatorPage() {
  return <HeartRateZonesCalculatorPage language="en" />;
}
