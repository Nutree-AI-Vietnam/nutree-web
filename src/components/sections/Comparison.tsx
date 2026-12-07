'use client';

import { CheckCircle, MinusCircle } from '@phosphor-icons/react';
import { useInView } from '@/hooks/useInView';
import { cn } from '@/lib/cn';
import { COMPARE_SECTION_LINK_LABEL } from '@/lib/compare/link-labels';
import { compareIndexAvailable, compareIndexPath } from '@/lib/compare/registry';
import { isIntlLanguage } from '@/lib/intl-languages';
import { pageFamilyPath } from '@/lib/intl-page-paths';
import { useLocale } from '@/lib/locale-context';
import { localizedPublicHref } from '@/lib/privacy-path';
import { renderTitle } from '@/lib/render-title';

// Desktop columns: label 28%, counter 32%, Nutree 40%, so the panel behind Nutree starts at 60%.
const COLUMNS = 'md:grid-cols-[28%_32%_40%]';
const HEAD_CELL = 'text-sm font-semibold md:px-6 md:pb-4 md:pt-7';
const MOBILE_LABEL = 'mb-1.5 block text-xs font-semibold md:hidden';

export function Comparison() {
  const { locale, language, t } = useLocale();
  const { ref, isInView } = useInView({ threshold: 0.15 });
  const { columns, rows } = t.comparison;
  const faqHref = isIntlLanguage(language)
    ? pageFamilyPath('faq', language)
    : localizedPublicHref('/faq', locale);
  const showCompare = compareIndexAvailable(language);

  return (
    <section
      ref={ref}
      id="compare"
      data-inview={isInView}
      className="section-padding relative overflow-hidden bg-[#F4F8F5]"
    >
      <div className="container relative mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 xl:px-14">
        <div className="mb-10 max-w-2xl md:mb-14">
          <h2 className="section-title">{renderTitle(t.comparison.title)}</h2>
          <p className="section-subtitle">{t.comparison.subtitle}</p>
        </div>

        <div className={cn('relative isolate md:grid', COLUMNS)}>
          <div
            aria-hidden="true"
            className="absolute -bottom-5 -top-5 left-[60%] right-0 -z-10 hidden rounded-[2rem] bg-[linear-gradient(165deg,#1A4739_0%,#0F1F1A_100%)] shadow-[0_28px_60px_-24px_rgba(15,31,26,0.45)] ring-1 ring-white/10 md:block"
          />

          <div className="hidden md:contents">
            <span aria-hidden="true" />
            <p className={cn(HEAD_CELL, 'text-[#6B655F]')}>{columns.counter}</p>
            <p className={cn(HEAD_CELL, 'text-energy-lime')}>{columns.nutree}</p>
          </div>

          <div className="flex flex-col gap-4 md:contents">
            {rows.map((row, index) => {
              const isLast = index === rows.length - 1;
              const rule = !isLast && 'md:border-b';

              return (
                <article
                  key={row.label}
                  className="rounded-[24px] border border-[#6B8F77]/15 bg-white p-5 shadow-sm md:contents"
                >
                  <p
                    className={cn(
                      'font-display text-lg font-bold tracking-[-0.015em] text-[#2D2926] md:px-2 md:py-6 md:text-xl',
                      rule,
                      'md:border-[#D8D3CE]'
                    )}
                  >
                    {row.label}
                  </p>

                  <div className={cn('mt-4 md:mt-0 md:px-6 md:py-6', rule, 'md:border-[#D8D3CE]')}>
                    <span className={cn(MOBILE_LABEL, 'text-[#6B655F]')}>{columns.counter}</span>
                    <p className="flex items-start gap-2.5 leading-relaxed text-[#5C5652]">
                      <MinusCircle size={20} weight="regular" className="mt-0.5 shrink-0 text-[#6B655F]/55" aria-hidden="true" />
                      <span>{row.counter}</span>
                    </p>
                  </div>

                  <div
                    className={cn(
                      'mt-4 rounded-[16px] bg-primary-forest/[0.06] p-4 md:mt-0 md:rounded-none md:bg-transparent md:px-6 md:py-6',
                      rule,
                      'md:border-white/15'
                    )}
                  >
                    <span className={cn(MOBILE_LABEL, 'text-primary-forest')}>{columns.nutree}</span>
                    <p className="flex items-start gap-2.5 font-medium leading-relaxed text-[#2D2926] md:text-white">
                      <CheckCircle size={20} weight="fill" className="mt-0.5 shrink-0 text-primary-teal md:text-energy-lime" aria-hidden="true" />
                      <span>{row.nutree}</span>
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#5C5652] md:mt-14">
          <p>
            {t.comparison.footnote}{' '}
            <a
              href={faqHref}
              className="font-semibold text-primary-forest underline decoration-primary-teal/50 underline-offset-4 transition hover:decoration-primary-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-teal focus-visible:ring-offset-2 motion-reduce:transition-none"
            >
              {t.comparison.footnoteLink}
            </a>
          </p>
          {showCompare && (
            <a
              href={compareIndexPath(language)}
              className="font-semibold text-primary-forest underline decoration-primary-teal/50 underline-offset-4 transition hover:decoration-primary-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-teal focus-visible:ring-offset-2 motion-reduce:transition-none"
            >
              {COMPARE_SECTION_LINK_LABEL[language]} →
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
