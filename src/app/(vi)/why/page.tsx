import type { Metadata } from 'next';
import { pageFamilyAlternates } from '@/lib/intl-page-paths';
import { savedLocale } from '@/lib/saved-locale';
import { createPageMetadata } from '@/lib/seo';
import { translations } from '@/lib/translations';
import { WHY_DESCRIPTION } from '@/lib/why-description';
import { WhyNutreeContent } from './content';

export async function generateMetadata(): Promise<Metadata> {
  const locale = await savedLocale();
  const copy = translations[locale].whyNutree;
  return createPageMetadata({
    title: copy.heroTitle,
    description: WHY_DESCRIPTION[locale],
    path: '/why',
    ogType: 'article',
    ogDescription: WHY_DESCRIPTION[locale],
    ogLocale: locale === 'en' ? 'en_US' : 'vi_VN',
    languages: pageFamilyAlternates('why'),
  });
}

export default function WhyPage() {
  return <WhyNutreeContent />;
}
