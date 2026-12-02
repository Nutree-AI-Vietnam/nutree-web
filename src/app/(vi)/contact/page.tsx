import type { Metadata } from 'next';
import { pageFamilyAlternates } from '@/lib/intl-page-paths';
import { savedLocale } from '@/lib/saved-locale';
import { createPageMetadata } from '@/lib/seo';
import { translations } from '@/lib/translations';
import { ContactPageClient } from './contact-page-client';

export async function generateMetadata(): Promise<Metadata> {
  const locale = await savedLocale();
  const copy = translations[locale].contact;
  return createPageMetadata({
    title: `${copy.title} | Nutree`,
    description: copy.description,
    path: '/contact',
    ogLocale: locale === 'en' ? 'en_US' : 'vi_VN',
    languages: pageFamilyAlternates('contact'),
  });
}

export default function ContactPage() {
  return <ContactPageClient />;
}
