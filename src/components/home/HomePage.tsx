import { AuroraBackground } from '@/components/layout/AuroraBackground';
import { HeroV2 } from '@/components/sections/Hero';
import { SocialProof } from '@/components/sections/SocialProof';
import { HowItWorks } from '@/components/sections/HowItWorks';
import { BentoFeatures } from '@/components/sections/BentoFeatures';
import { HomeTools } from '@/components/sections/HomeTools';
import { Comparison } from '@/components/sections/Comparison';
import { Testimonials } from '@/components/sections/Testimonials';
import { StartupPartners } from '@/components/sections/StartupPartners';
import { FinalCTA } from '@/components/sections/FinalCTA';
import { HomeFaq } from '@/components/sections/HomeFaq';
import { LatestPosts } from '@/components/sections/LatestPosts';
import { JsonLd } from '@/components/seo/JsonLd';
import { ScrollProgressBar } from '@/components/ui/ScrollProgressBar';
import { blogHasPosts } from '@/lib/blog';
import { isBlogLocale } from '@/lib/blog-locales';
import type { HomeLanguage } from '@/lib/intl-languages';
import { homeStructuredData } from '@/lib/structured-data';

export function HomePage({ language }: { language: HomeLanguage }) {
  return (
    <>
      <JsonLd data={homeStructuredData(language)} />
      <noscript>
        <style
          dangerouslySetInnerHTML={{ __html: '.reveal{opacity:1!important;transform:none!important}' }}
        />
      </noscript>
      <ScrollProgressBar />
      <AuroraBackground className="min-h-screen" intensity="subtle">
        <HeroV2 />
        <SocialProof />
        <StartupPartners />
        <HowItWorks />
        <BentoFeatures />
        <HomeTools language={language} />
        <Comparison />
        <Testimonials />
        {/* Only a language whose blog has posts shows its latest posts. */}
        {isBlogLocale(language) && blogHasPosts(language) && <LatestPosts language={language} />}
        <HomeFaq language={language} />
        <FinalCTA storePlacement="home_bottom" />
      </AuroraBackground>
    </>
  );
}
