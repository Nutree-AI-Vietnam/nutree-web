import { SleepCalculatorPage } from '@/components/tools/SleepCalculatorPage';
import { createPageMetadata } from '@/lib/seo';
import { SLEEP_COPY, SLEEP_LANGUAGE_ALTERNATES, SLEEP_PATH } from '@/lib/sleep-content';

export const metadata = createPageMetadata({
  title: SLEEP_COPY.en.metaTitle,
  description: SLEEP_COPY.en.metaDescription,
  path: SLEEP_PATH.en,
  ogLocale: 'en_US',
  languages: SLEEP_LANGUAGE_ALTERNATES,
});

export default function EnglishSleepCalculatorPage() {
  return <SleepCalculatorPage language="en" />;
}
