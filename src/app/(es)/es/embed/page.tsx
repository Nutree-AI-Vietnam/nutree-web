import { EmbedLandingPage } from '@/components/tools/EmbedLandingPage';
import { EMBED_LANDING_ALTERNATES, EMBED_LANDING_COPY, EMBED_LANDING_PATH } from '@/lib/embed-landing-content';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: EMBED_LANDING_COPY.es.metaTitle,
  description: EMBED_LANDING_COPY.es.metaDescription,
  path: EMBED_LANDING_PATH.es,
  ogLocale: 'es_ES',
  languages: EMBED_LANDING_ALTERNATES,
});

export default function SpanishEmbedLandingPage() {
  return <EmbedLandingPage language="es" />;
}
