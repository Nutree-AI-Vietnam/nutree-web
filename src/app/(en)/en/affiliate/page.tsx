import { AffiliatePage } from '@/components/affiliate/AffiliatePage';
import { AFFILIATE_ALTERNATES, AFFILIATE_COPY, AFFILIATE_PATH } from '@/lib/affiliate-content';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: AFFILIATE_COPY.en.metaTitle,
  description: AFFILIATE_COPY.en.metaDescription,
  path: AFFILIATE_PATH.en,
  ogLocale: 'en_US',
  languages: AFFILIATE_ALTERNATES,
});

export default function EnglishAffiliatePage() {
  return <AffiliatePage language="en" />;
}
