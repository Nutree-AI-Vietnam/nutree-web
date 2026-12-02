import { FaqPageClient } from './faq-page-client';
import { JsonLd } from '@/components/seo/JsonLd';
import { savedLocale } from '@/lib/saved-locale';
import { faqPageMetadata } from '@/lib/shared-locale-metadata';
import { faqStructuredData } from '@/lib/structured-data';

export async function generateMetadata() {
  return faqPageMetadata();
}

export default async function FaqPage() {
  // /faq follows the saved language, so its data has to follow it too.
  const language = (await savedLocale()) === 'en' ? 'en' : 'vi';
  return (
    <>
      <JsonLd data={faqStructuredData(language)} />
      <FaqPageClient />
    </>
  );
}
