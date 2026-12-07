import Link from 'next/link';
import { ArrowRight, Calculator, Camera, Question, Scales } from '@phosphor-icons/react/dist/ssr';
import { toolsIndexPath } from '@/lib/calculator-tools';
import { CALORIE_SCANNER_PATH } from '@/lib/calorie-scanner-content';
import { COMPARE_FAQ_LINK_LABEL } from '@/lib/compare/link-labels';
import { compareIndexAvailable, compareIndexPath } from '@/lib/compare/registry';
import { HOME_FAQ_CONTENT } from '@/lib/home-faq-content';
import { htmlLang, isIntlLanguage, type HomeLanguage } from '@/lib/intl-languages';
import { pageFamilyPath } from '@/lib/intl-page-paths';
import { privacyAwareHref } from '@/lib/privacy-path';

/**
 * Crawlable, always-visible FAQ section on the homepage mirroring the homepage FAQPage JSON-LD 1:1.
 * Also passes internal PageRank directly into the localized FAQ, Tools, and Compare hubs.
 */
export function HomeFaq({ language }: { language: HomeLanguage }) {
  const content = HOME_FAQ_CONTENT[language];
  const faqHref = isIntlLanguage(language)
    ? pageFamilyPath('faq', language)
    : privacyAwareHref('/faq', language === 'vi' ? 'vi' : 'en');
  const toolsHref = toolsIndexPath(language);
  const showCompare = compareIndexAvailable(language);

  return (
    <section
      id="faq"
      lang={htmlLang(language)}
      aria-labelledby="home-faq-heading"
      className="relative bg-[#FAF9F6] pb-8 pt-16 md:pb-12 md:pt-24 lg:pb-14 lg:pt-28"
    >
      <div className="container mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 xl:px-14">
        <div className="mb-10 max-w-2xl md:mb-14">
          <p className="mb-3 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-emerald">
            <Question size={16} weight="bold" aria-hidden="true" />
            <span>{content.eyebrow}</span>
          </p>
          <h2 id="home-faq-heading" className="section-title text-balance">
            {content.title}
          </h2>
          <p className="section-subtitle">{content.subtitle}</p>
        </div>

        <dl className="grid gap-4 md:grid-cols-2 md:gap-5">
          {content.items.map((item, index) => (
            <div
              key={item.question}
              className="rounded-[24px] border border-[#1A4739]/10 bg-white p-6 shadow-[0_12px_32px_-24px_rgba(26,71,57,0.28)] transition-colors duration-200 hover:border-[#29B6A1]/35 sm:p-7"
            >
              <dt className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#1A4739]/10 font-mono text-[11px] font-bold text-primary-forest tabular-nums">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="font-display text-[17px] font-bold leading-snug tracking-[-0.015em] text-[#2D2926] sm:text-[18px]">
                  {item.question}
                </span>
              </dt>
              <dd className="mt-3 pl-9 text-[14.5px] leading-relaxed text-[#5C5652]">
                {item.answer}
              </dd>
            </div>
          ))}
        </dl>

        {/* Contextual internal hub links flowing homepage authority to Scanner, FAQ, Calculators, and Comparisons */}
        <div className="mt-8 flex flex-wrap items-center gap-3 md:mt-10">
          {(language === 'vi' || language === 'en') && (
            <Link
              href={CALORIE_SCANNER_PATH[language]}
              className="inline-flex items-center gap-2 rounded-full bg-primary-forest px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-primary-emerald active:scale-[0.98]"
            >
              <Camera size={16} weight="duotone" aria-hidden="true" />
              <span>{language === 'vi' ? 'Tìm hiểu app scan calo AI' : 'Explore AI calorie scanner'}</span>
              <ArrowRight size={15} weight="bold" aria-hidden="true" />
            </Link>
          )}

          <Link
            href={faqHref}
            className="inline-flex items-center gap-2 rounded-full border border-primary-forest/20 bg-white px-5 py-2.5 text-sm font-semibold text-primary-forest transition-all duration-200 hover:border-primary-forest hover:bg-primary-forest hover:text-white active:scale-[0.98]"
          >
            <span>{content.allFaqLabel}</span>
            <ArrowRight size={15} weight="bold" aria-hidden="true" />
          </Link>

          <Link
            href={toolsHref}
            className="inline-flex items-center gap-2 rounded-full border border-[#6B8F77]/25 bg-[#F2F6F3] px-5 py-2.5 text-sm font-semibold text-[#1A4739] transition-all duration-200 hover:border-primary-forest hover:bg-white active:scale-[0.98]"
          >
            <Calculator size={16} weight="duotone" aria-hidden="true" />
            <span>{content.toolsHubLabel}</span>
          </Link>

          {showCompare && (
            <Link
              href={compareIndexPath(language)}
              className="inline-flex items-center gap-2 rounded-full border border-[#6B8F77]/25 bg-[#F2F6F3] px-5 py-2.5 text-sm font-semibold text-[#1A4739] transition-all duration-200 hover:border-primary-forest hover:bg-white active:scale-[0.98]"
            >
              <Scales size={16} weight="duotone" aria-hidden="true" />
              <span>{COMPARE_FAQ_LINK_LABEL[language]}</span>
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
