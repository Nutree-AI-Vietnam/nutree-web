import { EmbedLandingPage } from '@/components/tools/EmbedLandingPage';
import { EMBED_LANDING_ALTERNATES, EMBED_LANDING_COPY, EMBED_LANDING_PATH } from '@/lib/embed-landing-content';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: EMBED_LANDING_COPY.vi.metaTitle,
  description: EMBED_LANDING_COPY.vi.metaDescription,
  path: EMBED_LANDING_PATH.vi,
  languages: EMBED_LANDING_ALTERNATES,
});

export default function VietnameseEmbedLandingPage() {
  return <EmbedLandingPage language="vi" />;
}
