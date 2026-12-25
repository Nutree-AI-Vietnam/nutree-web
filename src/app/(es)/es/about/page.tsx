import { AboutPage } from '@/components/about/AboutPage';
import { ABOUT_ALTERNATES, ABOUT_COPY, ABOUT_PATH } from '@/lib/about-content';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: ABOUT_COPY.es.metaTitle,
  description: ABOUT_COPY.es.metaDescription,
  path: ABOUT_PATH.es,
  ogLocale: 'es_ES',
  languages: ABOUT_ALTERNATES,
});

export default function SpanishAboutPage() {
  return <AboutPage language="es" />;
}
