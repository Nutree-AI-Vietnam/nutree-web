import { AffiliatePage } from '@/components/affiliate/AffiliatePage';
import { AFFILIATE_ALTERNATES, AFFILIATE_COPY, AFFILIATE_PATH } from '@/lib/affiliate-content';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: AFFILIATE_COPY.vi.metaTitle,
  description: AFFILIATE_COPY.vi.metaDescription,
  path: AFFILIATE_PATH.vi,
  languages: AFFILIATE_ALTERNATES,
});

export default function VietnameseAffiliatePage() {
  return <AffiliatePage language="vi" />;
}
