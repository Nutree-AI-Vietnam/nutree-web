import { WhyNutreeContent } from '@/app/(vi)/why/content';
import { pageFamilyAlternates } from '@/lib/intl-page-paths';
import { createPageMetadata } from '@/lib/seo';
import { translations } from '@/lib/translations';
import { WHY_DESCRIPTION } from '@/lib/why-description';

export const metadata = createPageMetadata({
  title: translations.en.whyNutree.heroTitle,
  description: WHY_DESCRIPTION.en,
  path: '/en/why',
  ogType: 'article',
  ogLocale: 'en_US',
  languages: pageFamilyAlternates('why'),
});

export default function EnglishWhyPage() {
  return <WhyNutreeContent />;
}
