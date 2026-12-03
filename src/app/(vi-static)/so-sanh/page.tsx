import { CompareIndexPage } from '@/components/compare/CompareIndexPage';
import { compareIndexMetadata } from '@/lib/compare/metadata';

export const metadata = compareIndexMetadata('vi');

export default function CompareIndexViPage() {
  return <CompareIndexPage language="vi" />;
}
