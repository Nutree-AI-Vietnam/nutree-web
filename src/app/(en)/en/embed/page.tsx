import { EmbedLandingPage } from '@/components/tools/EmbedLandingPage';
import { EMBED_LANDING_ALTERNATES, EMBED_LANDING_COPY, EMBED_LANDING_PATH } from '@/lib/embed-landing-content';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: EMBED_LANDING_COPY.en.metaTitle,
  description: EMBED_LANDING_COPY.en.metaDescription,
  path: EMBED_LANDING_PATH.en,
  ogLocale: 'en_US',
  languages: EMBED_LANDING_ALTERNATES,
});

export default function EnglishEmbedLandingPage() {
  return <EmbedLandingPage language="en" />;
}
