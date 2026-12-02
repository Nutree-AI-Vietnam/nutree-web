import { ContactPageClient } from '@/app/(vi)/contact/contact-page-client';
import { pageFamilyAlternates } from '@/lib/intl-page-paths';
import { createPageMetadata } from '@/lib/seo';
import { translations } from '@/lib/translations';

const copy = translations.en.contact;

export const metadata = createPageMetadata({
  title: `${copy.title} | Nutree`,
  description: copy.description,
  path: '/en/contact',
  ogLocale: 'en_US',
  languages: pageFamilyAlternates('contact'),
});

export default function EnglishContactPage() {
  return <ContactPageClient />;
}
