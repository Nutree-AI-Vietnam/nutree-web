import { CalorieScannerPage } from '@/components/scanner/CalorieScannerPage';
import {
  CALORIE_SCANNER_ALTERNATES,
  CALORIE_SCANNER_CONTENT,
  CALORIE_SCANNER_PATH,
} from '@/lib/calorie-scanner-content';
import { createPageMetadata } from '@/lib/seo';

const content = CALORIE_SCANNER_CONTENT.en;

export const metadata = createPageMetadata({
  title: content.metaTitle,
  description: content.metaDescription,
  path: CALORIE_SCANNER_PATH.en,
  ogLocale: 'en_US',
  keywords: content.keywords,
  languages: CALORIE_SCANNER_ALTERNATES,
});

export default function EnglishAiCalorieScannerPage() {
  return <CalorieScannerPage locale="en" />;
}
