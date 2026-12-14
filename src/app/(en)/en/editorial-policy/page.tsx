import { EditorialPolicyPage } from '@/components/editorial/EditorialPolicyPage';
import { EDITORIAL_ALTERNATES, EDITORIAL_COPY, EDITORIAL_PATH } from '@/lib/editorial-policy-content';
import { createPageMetadata } from '@/lib/seo';

const content = EDITORIAL_COPY.en;

export const metadata = createPageMetadata({
  title: content.metaTitle,
  description: content.metaDescription,
  path: EDITORIAL_PATH.en,
  ogLocale: 'en_US',
  languages: EDITORIAL_ALTERNATES,
});

export default function EnglishEditorialPolicyPage() {
  return <EditorialPolicyPage language="en" />;
}
