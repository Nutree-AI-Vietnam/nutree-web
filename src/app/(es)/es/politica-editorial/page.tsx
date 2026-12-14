import { EditorialPolicyPage } from '@/components/editorial/EditorialPolicyPage';
import { EDITORIAL_ALTERNATES, EDITORIAL_COPY, EDITORIAL_PATH } from '@/lib/editorial-policy-content';
import { createPageMetadata } from '@/lib/seo';

const content = EDITORIAL_COPY.es;

export const metadata = createPageMetadata({
  title: content.metaTitle,
  description: content.metaDescription,
  path: EDITORIAL_PATH.es,
  ogLocale: 'es_ES',
  languages: EDITORIAL_ALTERNATES,
});

export default function SpanishEditorialPolicyPage() {
  return <EditorialPolicyPage language="es" />;
}
