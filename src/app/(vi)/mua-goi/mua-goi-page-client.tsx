'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { BankTransferCheckout } from '@/components/sections/BankTransferCheckout';
import { PricingCard } from '@/components/sections/PricingCard';
import { WebFunnelCheckout } from '@/components/sections/WebFunnelCheckout';
import { quizEntryUrl, SHOW_QUIZ_CTA, SITE_CONFIG } from '@/lib/constants';
import { useLocale } from '@/lib/locale-context';
import { payPageContent } from '@/lib/pay-page-content';
import { translations, type Locale } from '@/lib/translations';

const USE_REVENUECAT_CHECKOUT =
  (process.env.NEXT_PUBLIC_WEB_CHECKOUT_MODE ?? '').trim().toLowerCase() === 'revenuecat';

export function MuaGoiPageClient({ serverLocale }: { serverLocale: Locale }) {
  const { locale, preferenceReady } = useLocale();
  const displayLocale = preferenceReady ? locale : serverLocale;
  const copy = payPageContent[displayLocale];
  const showDirectCheckout = displayLocale !== 'en';
  const [isVietQrCheckout, setIsVietQrCheckout] = useState(false);

  useEffect(() => {
    if (!showDirectCheckout || USE_REVENUECAT_CHECKOUT) {
      setIsVietQrCheckout(false);
      return;
    }
    const requested = new URLSearchParams(window.location.search).get('plan');
    if (requested === copy.plan.id) setIsVietQrCheckout(true);
  }, [copy.plan.id, showDirectCheckout]);

  const showVietQrStep = (value: boolean) => {
    setIsVietQrCheckout(value);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const vietqrPlan = {
    ...copy.plan,
    cta: copy.vietqrCta,
    assurances:
      displayLocale === 'vi'
        ? ['Thanh toán một lần cho 12 tháng', 'Chuyển khoản qua VietQR']
        : ['One payment for 12 months', 'Bank transfer via VietQR'],
  };

  const legalLinks = [
    { href: '/payment', label: copy.legalPayment },
    { href: '/pricing', label: copy.legalPricing },
    { href: '/cancellation', label: copy.legalCancel },
    { href: '/usage', label: copy.legalUsage },
  ];

  return (
    <div className="container mx-auto px-4 pb-16 pt-28 md:pt-32">
      {showDirectCheckout && !USE_REVENUECAT_CHECKOUT && isVietQrCheckout ? (
        <>
          <h1 className="sr-only">{copy.title}</h1>
          <BankTransferCheckout
            plan={vietqrPlan}
            copy={copy.checkout}
            onBack={() => showVietQrStep(false)}
          />
        </>
      ) : (
        <>
          <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-primary-forest">
            {copy.eyebrow}
          </p>
          <h1 className="mx-auto mt-3 max-w-2xl text-balance text-center font-display text-3xl font-extrabold tracking-tight text-primary-forest md:text-5xl">
            {copy.title}
          </h1>

          {showDirectCheckout ? (
            USE_REVENUECAT_CHECKOUT ? (
              <>
                <p className="mx-auto mt-4 max-w-xl text-center text-base text-muted md:text-lg">
                  {copy.subtitle}
                </p>
                <div className="mt-10 md:mt-12">
                  <WebFunnelCheckout plan={copy.plan} activation={copy.activation} />
                </div>
                <p className="mt-6 text-center text-sm text-muted">{copy.footnote}</p>
              </>
            ) : (
              <>
                <p className="mx-auto mt-4 max-w-xl text-center text-base text-muted md:text-lg">
                  {copy.vietqrSubtitle}
                </p>
                <div className="mt-12">
                  <PricingCard plan={vietqrPlan} onSelect={() => showVietQrStep(true)} />
                </div>
                <p className="mt-6 text-center text-sm text-muted">{copy.vietqrFootnote}</p>
              </>
            )
          ) : (
            <div className="mx-auto mt-12 flex max-w-xl flex-col items-center gap-4 text-center">
              {SHOW_QUIZ_CTA && (
                <>
                  <a
                    className="inline-flex min-h-12 items-center justify-center rounded-full bg-primary-forest px-6 text-base font-semibold text-white"
                    href={quizEntryUrl('en')}
                  >
                    {translations.en.hero.primaryCta}
                  </a>
                  <p className="text-base text-muted">{translations[displayLocale].hero.orDownload}</p>
                </>
              )}
              <a
                className="font-semibold text-primary-forest underline-offset-4 hover:underline"
                href={SITE_CONFIG.stores.appStore}
              >
                {translations[displayLocale].common.appStoreDownloadLabel}
              </a>
              <a
                className="font-semibold text-primary-forest underline-offset-4 hover:underline"
                href={SITE_CONFIG.stores.googlePlay}
              >
                {translations[displayLocale].common.googlePlayDownloadLabel}
              </a>
            </div>
          )}
        </>
      )}

      <nav
        aria-label={copy.legalNavLabel}
        className="mt-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm"
      >
        {legalLinks.map((link) => (
          <Link key={link.href} href={link.href} className="text-primary-forest underline-offset-4 hover:underline">
            {link.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
