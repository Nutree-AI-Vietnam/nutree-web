import Link from 'next/link';
import {
  ArrowRight,
  Barcode,
  BookOpen,
  Calculator,
  Camera,
  CaretRight,
  CheckCircle,
  FileText,
  Microphone,
  Question,
  Scales,
  Sparkle,
} from '@phosphor-icons/react/dist/ssr';
import { AdaptiveWeekDashboardStage } from '@/components/dart/AdaptiveWeekDashboardStage';
import { AiScannerStage } from '@/components/dart/AiScannerStage';
import { MealPortionEditorCard } from '@/components/dart/MealPortionEditorCard';
import { ContentByline } from '@/components/editorial/ContentByline';
import { FinalCTA } from '@/components/sections/FinalCTA';
import { JsonLd } from '@/components/seo/JsonLd';
import { RelatedToolLinks } from '@/components/tools/RelatedCalculators';
import { StoreBadges } from '@/components/ui/StoreBadges';
import {
  CALORIE_SCANNER_CONTENT,
  calorieScannerStructuredData,
  type ScannerLocale,
  type ScannerModeCard,
} from '@/lib/calorie-scanner-content';
import { quizEntryUrl } from '@/lib/constants';
import { VIETNAMESE_RELATED_TOOLS_HEADING, vietnameseScannerRelatedLinks } from '@/lib/vietnamese-tool-links';

function ModeIcon({ id }: { id: ScannerModeCard['id'] }) {
  switch (id) {
    case 'photo':
      return <Camera size={22} weight="duotone" aria-hidden="true" />;
    case 'barcode':
      return <Barcode size={22} weight="duotone" aria-hidden="true" />;
    case 'label':
      return <FileText size={22} weight="duotone" aria-hidden="true" />;
    case 'voice':
      return <Microphone size={22} weight="duotone" aria-hidden="true" />;
  }
}

function RelatedIcon({ kind }: { kind: 'blog' | 'tools' | 'compare' | 'faq' }) {
  switch (kind) {
    case 'blog':
      return <BookOpen size={16} weight="duotone" aria-hidden="true" />;
    case 'tools':
      return <Calculator size={16} weight="duotone" aria-hidden="true" />;
    case 'compare':
      return <Scales size={16} weight="duotone" aria-hidden="true" />;
    case 'faq':
      return <Question size={16} weight="duotone" aria-hidden="true" />;
  }
}

/**
 * Dedicated commercial landing page for AI calorie scanner queries
 * (/app-scan-calo, /en/ai-calorie-scanner and /es/ai-calorie-scanner).
 * Pairs crawlable editorial copy and structured data with live interactive Dart-ported UI widgets.
 */
export function CalorieScannerPage({ locale }: { locale: ScannerLocale }) {
  const content = CALORIE_SCANNER_CONTENT[locale];
  const homeHref = locale === 'vi' ? '/' : `/${locale}`;
  const quizLocale = locale === 'vi' ? 'vi' : 'en';

  return (
    <>
      <JsonLd data={calorieScannerStructuredData(locale)} />

      {/* 1. Hero + Live Interactive AiScannerStage */}
      <section className="relative overflow-hidden bg-[linear-gradient(180deg,#EAF3EE_0%,#F4F8F5_60%,#FAF9F6_100%)] pb-16 pt-20 md:pb-24 md:pt-24">
        <div className="container mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 xl:px-14">
          <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-1.5 text-xs font-medium text-[#5C5652]">
            <Link href={homeHref} className="transition-colors hover:text-primary-forest">
              {content.breadcrumbHome}
            </Link>
            <CaretRight size={12} weight="bold" aria-hidden="true" className="text-[#6B655F]" />
            <span className="font-semibold text-primary-forest">{content.breadcrumbCurrent}</span>
          </nav>

          <div className="grid items-start gap-6 lg:grid-cols-2 lg:gap-10">
            <div className="max-w-xl lg:max-w-none">
              <h1 className="text-balance font-display text-[2rem] font-extrabold leading-[1.08] tracking-[-0.035em] text-primary-forest sm:text-[2.6rem] lg:text-[3rem]">
                {content.h1}
              </h1>
              <p className="mt-3 max-w-[36rem] text-base leading-snug text-[#3F4A45]">
                {content.lead}
              </p>
              <ContentByline language={locale} />
            </div>

            {/* Live interactive scanner: first on the page, beside the title on desktop. */}
            <div className="relative isolate overflow-hidden rounded-[32px] border border-[#1A4739]/10 bg-[linear-gradient(145deg,#F3F7F4_0%,#FAF9F6_55%,#F2F6F3_100%)] p-5 shadow-[0_24px_64px_-28px_rgba(26,71,57,0.22)] sm:p-7">
              <div aria-hidden="true" className="dart-canvas-dots pointer-events-none absolute inset-0 opacity-50" />
              <div className="relative z-10">
                <AiScannerStage language={locale} answerFirst />
              </div>
            </div>
          </div>

          <div className="mt-8 max-w-xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-primary-forest/15 bg-white/85 px-3.5 py-1.5 text-[13px] font-semibold text-primary-forest backdrop-blur-sm">
              <Sparkle size={14} weight="fill" className="text-primary-teal" aria-hidden="true" />
              <span>{content.badge}</span>
            </p>

            <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center">
              <a
                href={quizEntryUrl(quizLocale)}
                className="cta-primary group inline-flex h-[52px] w-full items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-primary-forest px-8 text-base font-semibold text-white shadow-[0_18px_38px_-14px_rgba(26,71,57,0.55)] transition duration-200 hover:bg-primary-emerald focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-teal focus-visible:ring-offset-2 active:scale-[0.98] sm:w-auto"
              >
                <Sparkle size={18} weight="fill" className="text-energy-lime" aria-hidden="true" />
                <span>{content.primaryCta}</span>
                <ArrowRight
                  size={18}
                  weight="bold"
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </a>
            </div>

            <div className="mt-5">
              <p className="mb-2 text-xs font-medium text-[#6B655F]">{content.orDownload}</p>
              <StoreBadges size="sm" className="justify-start" />
            </div>

            <ul className="mt-6 space-y-2 text-sm font-medium text-[#3F4A45]">
              {content.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle size={18} weight="duotone" className="mt-0.5 shrink-0 text-primary-teal" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 2. Dark Forest 4-Mode Capture Matrix + Mode Comparison Table */}
      <section className="on-dark section-padding relative overflow-hidden bg-[linear-gradient(180deg,#0F1F1A_0%,#153329_100%)] text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-72 w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(41,182,161,0.16)_0%,transparent_70%)]"
        />

        <div className="container relative mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="mb-10 max-w-2xl md:mb-14">
            <p className="mb-2.5 text-sm font-semibold text-energy-lime">{content.modesEyebrow}</p>
            <h2 className="section-title text-balance text-white">{content.modesTitle}</h2>
            <p className="section-subtitle text-white/75">{content.modesSubtitle}</p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {content.modes.map((mode) => (
              <article
                key={mode.id}
                className="flex flex-col justify-between rounded-[24px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm transition-colors hover:border-[#29B6A1]/35 hover:bg-white/[0.06]"
              >
                <div>
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-[14px] bg-[#29B6A1]/15 text-[#7DD3C0]">
                    <ModeIcon id={mode.id} />
                  </span>
                  <h3 className="mt-4 font-display text-[19px] font-bold tracking-[-0.015em] text-white">
                    {mode.title}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-energy-lime">{mode.tagline}</p>
                  <p className="mt-3 text-sm leading-relaxed text-white/75">{mode.description}</p>
                </div>
                <p className="mt-5 border-t border-white/10 pt-3.5 text-xs text-[#A3B0AB]">
                  {mode.bestFor}
                </p>
              </article>
            ))}
          </div>

          {/* Structured HTML comparison table for search & user clarity */}
          <div className="mt-12 overflow-hidden rounded-[24px] border border-white/10 bg-[#11241E]/90 md:mt-16">
            <div className="border-b border-white/10 px-6 py-4">
              <h3 className="font-display text-lg font-bold text-white">{content.tableTitle}</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-left text-sm">
                <thead>
                  <tr className="border-b border-white/10 text-xs font-semibold uppercase tracking-[0.06em] text-[#8FD3B8]">
                    <th className="px-6 py-3.5">{content.tableHeaders.scenario}</th>
                    <th className="px-6 py-3.5">{content.tableHeaders.mode}</th>
                    <th className="px-6 py-3.5">{content.tableHeaders.why}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {content.tableRows.map((row) => (
                    <tr key={row.scenario} className="align-top transition-colors hover:bg-white/[0.02]">
                      <td className="px-6 py-4 font-medium text-white">{row.scenario}</td>
                      <td className="px-6 py-4 font-semibold text-energy-lime whitespace-nowrap">{row.mode}</td>
                      <td className="px-6 py-4 text-white/75">{row.why}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Transparent Ingredient Breakdown + Live Interactive MealPortionEditorCard */}
      <section className="section-padding relative bg-[#FAF9F6]">
        <div className="container mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
            <div className="relative isolate overflow-hidden rounded-[32px] border border-[#1A4739]/10 bg-[linear-gradient(145deg,#F3F7F4_0%,#FAF9F6_55%,#F2F6F3_100%)] p-5 shadow-[0_24px_64px_-28px_rgba(26,71,57,0.2)] sm:p-7">
              <div aria-hidden="true" className="dart-canvas-dots pointer-events-none absolute inset-0 opacity-50" />
              <div className="relative z-10">
                <MealPortionEditorCard language={locale} />
              </div>
            </div>

            <div>
              <p className="mb-2.5 text-sm font-semibold text-primary-emerald">{content.editEyebrow}</p>
              <h2 className="section-title text-balance">{content.editTitle}</h2>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-[#5C5652]">
                {content.editBody.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <ul className="mt-6 space-y-3 text-sm font-medium text-[#2D2926]">
                {content.editPoints.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <CheckCircle size={18} weight="fill" className="mt-0.5 shrink-0 text-primary-teal" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-7">
                <Link
                  href={content.editDeepLinkHref}
                  className="inline-flex items-center gap-2 font-semibold text-primary-forest underline decoration-primary-teal/50 underline-offset-4 transition hover:decoration-primary-teal"
                >
                  <span>{content.editDeepLinkLabel}</span>
                  <ArrowRight size={15} weight="bold" aria-hidden="true" />
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Adaptive Weekly Calorie Budget + Live AdaptiveWeekDashboardStage */}
      <section className="section-padding relative bg-[#F4F8F5]">
        <div className="container mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
            <div>
              <p className="mb-2.5 text-sm font-semibold text-primary-emerald">{content.weekEyebrow}</p>
              <h2 className="section-title text-balance">{content.weekTitle}</h2>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-[#5C5652]">
                {content.weekBody.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <ul className="mt-6 space-y-3 text-sm font-medium text-[#2D2926]">
                {content.weekPoints.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <CheckCircle size={18} weight="fill" className="mt-0.5 shrink-0 text-primary-teal" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative isolate overflow-hidden rounded-[32px] border border-[#1A4739]/10 bg-[linear-gradient(145deg,#FFFFFF_0%,#FAF9F6_60%,#F2F6F3_100%)] p-5 shadow-[0_24px_64px_-28px_rgba(26,71,57,0.2)] sm:p-7">
              <div aria-hidden="true" className="dart-canvas-dots pointer-events-none absolute inset-0 opacity-45" />
              <div className="relative z-10">
                <AdaptiveWeekDashboardStage language={locale} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Visible steps match the HowTo JSON-LD. */}
      <section className="section-padding bg-[#FAF9F6]" aria-labelledby="scanner-howto">
        <div className="container mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 xl:px-14">
          <h2 id="scanner-howto" className="section-title text-balance">
            {content.howToName}
          </h2>
          <p className="section-subtitle">{content.howToDescription}</p>
          <ol className="mt-8 grid gap-4 md:grid-cols-3">
            {content.howToSteps.map((step, index) => (
              <li key={step.name} className="rounded-[24px] border border-[#1A4739]/10 bg-white p-6">
                <p className="font-mono text-sm font-bold text-primary-teal">{String(index + 1).padStart(2, '0')}</p>
                <h3 className="mt-2 font-display text-lg font-bold text-primary-forest">{step.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5C5652]">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 5. Scanner-Specific Visible FAQ (Mirrors FAQPage JSON-LD 1:1) */}
      <section id="scanner-faq" className="relative bg-[#FAF9F6] pb-8 pt-16 md:pb-12 md:pt-24 lg:pb-14 lg:pt-28">
        <div className="container mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="mb-10 max-w-2xl md:mb-14">
            <p className="mb-2.5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-emerald">
              <Question size={16} weight="bold" aria-hidden="true" />
              <span>{content.faqEyebrow}</span>
            </p>
            <h2 className="section-title text-balance">{content.faqTitle}</h2>
            <p className="section-subtitle">{content.faqSubtitle}</p>
          </div>

          <dl className="grid gap-4 md:grid-cols-2 md:gap-5">
            {content.faqItems.map((item, index) => (
              <div
                key={item.question}
                className="rounded-[24px] border border-[#1A4739]/10 bg-white p-6 shadow-[0_12px_32px_-24px_rgba(26,71,57,0.28)] sm:p-7"
              >
                <dt className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#1A4739]/10 font-mono text-[11px] font-bold text-primary-forest tabular-nums">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="font-display text-[17px] font-bold leading-snug tracking-[-0.015em] text-[#2D2926]">
                    {item.question}
                  </h3>
                </dt>
                <dd className="mt-3 pl-9 text-[14.5px] leading-relaxed text-[#5C5652]">
                  {item.answer}
                </dd>
              </div>
            ))}
          </dl>

          {locale === 'vi' && (
            <RelatedToolLinks label={VIETNAMESE_RELATED_TOOLS_HEADING} links={vietnameseScannerRelatedLinks()} />
          )}

          {/* Related hub links */}
          <div className="mt-10 rounded-[24px] border border-[#1A4739]/10 bg-white/85 p-6">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.08em] text-[#4F6F5A]">
              {content.relatedTitle}
            </p>
            <div className="flex flex-wrap gap-2.5">
              {content.relatedLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="inline-flex items-center gap-2 rounded-full border border-[#6B8F77]/25 bg-[#F4F8F5] px-4 py-2 text-sm font-semibold text-primary-forest transition-all hover:border-primary-forest hover:bg-primary-forest hover:text-white"
                >
                  <RelatedIcon kind={link.kind} />
                  <span>{link.label}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Shared FinalCTA with interactive dark-forest WaveRibbonCard + MacroBeakerCard */}
      <FinalCTA />
    </>
  );
}
