import { FaqPageClient } from '@/app/(vi)/faq/faq-page-client';
import { JsonLd } from '@/components/seo/JsonLd';
import { faqStructuredData } from '@/lib/structured-data';
import { languageAlternatesFor } from '@/lib/privacy-path';
import { createPageMetadata } from '@/lib/seo';
import { translations } from '@/lib/translations';

const faq = translations.en.faq;

export const metadata = createPageMetadata({
  title: `${faq.pageTitle} | Nutree`,
  description: faq.pageDescription,
  path: '/en/faq',
  ogLocale: 'en_US',
  languages: languageAlternatesFor('/faq'),
});

export default function EnglishFaqPage() {
  return (
    <>
      <JsonLd data={faqStructuredData('en')} />
      <FaqPageClient locale="en" />
    </>
  );
}
