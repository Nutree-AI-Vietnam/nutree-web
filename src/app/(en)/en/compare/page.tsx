import { CompareIndexPage } from '@/components/compare/CompareIndexPage';
import { compareIndexMetadata } from '@/lib/compare/metadata';

export const metadata = compareIndexMetadata('en');

export default function CompareIndexEnPage() {
  return <CompareIndexPage language="en" />;
}
