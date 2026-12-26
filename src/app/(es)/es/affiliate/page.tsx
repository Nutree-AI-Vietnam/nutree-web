import { AffiliatePage } from '@/components/affiliate/AffiliatePage';
import { AFFILIATE_ALTERNATES, AFFILIATE_COPY, AFFILIATE_PATH } from '@/lib/affiliate-content';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: AFFILIATE_COPY.es.metaTitle,
  description: AFFILIATE_COPY.es.metaDescription,
  path: AFFILIATE_PATH.es,
  ogLocale: 'es_ES',
  languages: AFFILIATE_ALTERNATES,
});

export default function SpanishAffiliatePage() {
  return <AffiliatePage language="es" />;
}
