import { AboutPage } from '@/components/about/AboutPage';
import { ABOUT_ALTERNATES, ABOUT_COPY, ABOUT_PATH } from '@/lib/about-content';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: ABOUT_COPY.en.metaTitle,
  description: ABOUT_COPY.en.metaDescription,
  path: ABOUT_PATH.en,
  ogLocale: 'en_US',
  languages: ABOUT_ALTERNATES,
});

export default function EnglishAboutPage() {
  return <AboutPage language="en" />;
}
