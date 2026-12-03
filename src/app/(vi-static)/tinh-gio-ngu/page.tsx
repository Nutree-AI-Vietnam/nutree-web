import { SleepCalculatorPage } from '@/components/tools/SleepCalculatorPage';
import { createPageMetadata } from '@/lib/seo';
import { SLEEP_COPY, SLEEP_LANGUAGE_ALTERNATES, SLEEP_PATH } from '@/lib/sleep-content';

export const metadata = createPageMetadata({
  title: SLEEP_COPY.vi.metaTitle,
  description: SLEEP_COPY.vi.metaDescription,
  path: SLEEP_PATH.vi,
  languages: SLEEP_LANGUAGE_ALTERNATES,
});

export default function SleepViPage() {
  return <SleepCalculatorPage language="vi" />;
}
