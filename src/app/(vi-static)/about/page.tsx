import { AboutPage } from '@/components/about/AboutPage';
import { ABOUT_ALTERNATES, ABOUT_COPY, ABOUT_PATH } from '@/lib/about-content';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: ABOUT_COPY.vi.metaTitle,
  description: ABOUT_COPY.vi.metaDescription,
  path: ABOUT_PATH.vi,
  languages: ABOUT_ALTERNATES,
});

export default function VietnameseAboutPage() {
  return <AboutPage language="vi" />;
}
