import { CalorieScannerPage } from '@/components/scanner/CalorieScannerPage';
import {
  CALORIE_SCANNER_ALTERNATES,
  CALORIE_SCANNER_CONTENT,
  CALORIE_SCANNER_PATH,
} from '@/lib/calorie-scanner-content';
import { createPageMetadata } from '@/lib/seo';

const content = CALORIE_SCANNER_CONTENT.vi;

export const metadata = createPageMetadata({
  title: content.metaTitle,
  description: content.metaDescription,
  path: CALORIE_SCANNER_PATH.vi,
  keywords: content.keywords,
  languages: CALORIE_SCANNER_ALTERNATES,
});

export default function AppScanCaloPage() {
  return <CalorieScannerPage locale="vi" />;
}
