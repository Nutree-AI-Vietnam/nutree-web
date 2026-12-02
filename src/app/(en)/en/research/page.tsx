import { researchContent } from '@/app/(vi)/research/research-content';
import { ResearchPageClient } from '@/app/(vi)/research/research-page-client';
import { pageFamilyAlternates } from '@/lib/intl-page-paths';
import { createPageMetadata } from '@/lib/seo';

const copy = researchContent.en;

export const metadata = createPageMetadata({
  title: `${copy.title} | Nutree`,
  // Shorter than the on-page summary, which is shared with /research and stays as it is.
  description:
    'Nutree’s nutrition estimates follow peer-reviewed papers, public-health references and documented product rules. See the sources, formulas and limits.',
  path: '/en/research',
  ogType: 'article',
  ogLocale: 'en_US',
  languages: pageFamilyAlternates('research'),
});

export default function EnglishResearchPage() {
  return <ResearchPageClient />;
}
