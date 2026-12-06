'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle,
  Copy,
  EnvelopeSimple,
  ShieldCheck,
  Sparkle,
} from '@phosphor-icons/react';
import type { Package, Purchases } from '@revenuecat/purchases-js';
import { QRCodeSVG } from 'qrcode.react';
import { StoreBadges } from '@/components/ui/StoreBadges';
import { SITE_CONFIG } from '@/lib/constants';
import type { PayActivationCopy, PayPlanCopy } from '@/lib/pay-page-content';

interface WebFunnelCheckoutProps {
  plan: PayPlanCopy;
  activation: PayActivationCopy;
}

interface ActivationResult {
  maskedEmail: string;
  redeemUrl: string;
  correlationWarning: boolean;
}

interface LivePricing {
  amount: string;
  perMonth: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function createWebCustomerId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `web_${crypto.randomUUID().replace(/-/g, '')}`;
  }
  return `web_${Date.now()}_${Math.random().toString(36).slice(2, 12)}`;
}

function formatMonthlyBreakdown(amountMicros: number, currency: string): string {
  const monthly = amountMicros / 1_000_000 / 12;
  if (currency.toUpperCase() === 'VND') {
    return `${Math.round(monthly).toLocaleString('vi-VN')}đ`;
  }
  try {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency,
      maximumFractionDigits: 2,
    }).format(monthly);
  } catch {
    return `${monthly.toFixed(2)} ${currency}`;
  }
}

function packageMatchesId(pkg: Package, packageId: string): boolean {
  if (pkg.identifier === packageId) return true;
  const prod = pkg.webBillingProduct ?? pkg.rcBillingProduct;
  if (!prod) return false;
  if (prod.identifier === packageId || prod.identifier.includes(packageId)) return true;
  const defaultOptId = prod.defaultPurchaseOption?.id;
  if (defaultOptId && (defaultOptId === packageId || defaultOptId.includes(packageId))) return true;
  const subOptionIds = Object.keys(prod.subscriptionOptions ?? {});
  return subOptionIds.some((id) => id === packageId || id.includes(packageId));
}

function selectPackage(
  offerings: Awaited<ReturnType<Purchases['getOfferings']>>,
  offeringId: string,
  packageId: string
): Package | undefined {
  const offering = (offeringId ? offerings.all[offeringId] : undefined) ?? offerings.current;
  if (packageId) {
    const inOffering = offering?.availablePackages.find((pkg) => packageMatchesId(pkg, packageId));
    if (inOffering) return inOffering;
    for (const candidateOffering of Object.values(offerings.all)) {
      const found = candidateOffering.availablePackages.find((pkg) =>
        packageMatchesId(pkg, packageId)
      );
      if (found) return found;
    }
  }
  return offering?.annual ?? offering?.availablePackages[0];
}

export function WebFunnelCheckout({ plan, activation }: WebFunnelCheckoutProps) {
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ActivationResult | null>(null);
  const [copied, setCopied] = useState(false);

  const rcApiKey = (process.env.NEXT_PUBLIC_REVENUECAT_WEB_API_KEY ?? '').trim();
  const offeringId = (process.env.NEXT_PUBLIC_REVENUECAT_WEB_OFFERING_ID ?? '').trim();
  const packageId = (process.env.NEXT_PUBLIC_REVENUECAT_WEB_PACKAGE_ID ?? '').trim();

  const [pricingLoading, setPricingLoading] = useState(Boolean(rcApiKey));
  const [livePricing, setLivePricing] = useState<LivePricing | null>(null);

  const appUserIdRef = useRef<string | null>(null);
  const purchasesRef = useRef<Purchases | null>(null);
  const packageRef = useRef<Package | null>(null);
  const checkoutTargetRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!rcApiKey) {
      setPricingLoading(false);
      return;
    }

    let cancelled = false;
    const timeoutId = window.setTimeout(() => {
      if (!cancelled) setPricingLoading(false);
    }, 6000);

    async function loadOfferingPrice() {
      try {
        const { Purchases } = await import('@revenuecat/purchases-js');
        const appUserId = appUserIdRef.current ?? createWebCustomerId();
        appUserIdRef.current = appUserId;

        const purchases = Purchases.configure({
          apiKey: rcApiKey,
          appUserId,
        });
        purchasesRef.current = purchases;

        const offerings = await purchases.getOfferings();
        const pkg = selectPackage(offerings, offeringId, packageId);
        if (!pkg || cancelled) return;

        packageRef.current = pkg;
        const price = pkg.webBillingProduct?.currentPrice ?? pkg.rcBillingProduct?.currentPrice;
        if (price?.formattedPrice) {
          const perMonthFormatted =
            typeof price.amountMicros === 'number' && price.currency
              ? activation.perMonthTemplate(formatMonthlyBreakdown(price.amountMicros, price.currency))
              : plan.perMonth;
          setLivePricing({
            amount: price.formattedPrice,
            perMonth: perMonthFormatted,
          });
        }
      } catch {
        // Keep fallback copy if RevenueCat offerings cannot be fetched on mount.
      } finally {
        window.clearTimeout(timeoutId);
        if (!cancelled) setPricingLoading(false);
      }
    }

    void loadOfferingPrice();
    return () => {
      cancelled = true;
      window.clearTimeout(timeoutId);
    };
  }, [rcApiKey, offeringId, packageId, activation, plan.perMonth]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = email.trim().toLowerCase();
    if (!EMAIL_PATTERN.test(trimmed)) {
      setError(activation.emailInvalidError);
      return;
    }

    if (!rcApiKey) {
      setError(activation.configMissingError);
      return;
    }

    setError(null);
    setSubmitting(true);

    try {
      // 1. Create possession-bound email-only lead via Nutree BFF (keeps app onboarding required).
      const leadRes = await fetch('/api/web-funnel/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: trimmed }),
      });

      if (!leadRes.ok) {
        const errPayload = (await leadRes.json().catch(() => null)) as { error?: string } | null;
        setError(errPayload?.error || activation.genericError);
        return;
      }

      const leadData = (await leadRes.json()) as {
        leadId: string;
        maskedEmail?: string;
      };

      // 2. Open RevenueCat Web Billing checkout for the configured offering/package.
      const { Purchases, ErrorCode } = await import('@revenuecat/purchases-js');
      const appUserId = appUserIdRef.current ?? createWebCustomerId();
      appUserIdRef.current = appUserId;

      const purchases =
        purchasesRef.current ??
        Purchases.configure({
          apiKey: rcApiKey,
          appUserId,
        });
      purchasesRef.current = purchases;

      let rcPackage = packageRef.current;
      if (!rcPackage) {
        const offerings = await purchases.getOfferings();
        rcPackage = selectPackage(offerings, offeringId, packageId) ?? null;
        packageRef.current = rcPackage;
      }

      if (!rcPackage) {
        setError(activation.configMissingError);
        return;
      }

      setCheckoutOpen(true);
      await new Promise<void>((resolve) => {
        window.requestAnimationFrame(() => resolve());
      });

      let purchaseResult;
      try {
        purchaseResult = await purchases.purchase({
          rcPackage,
          customerEmail: trimmed,
          htmlTarget: checkoutTargetRef.current ?? undefined,
        });
      } catch (purchaseErr: unknown) {
        setCheckoutOpen(false);
        const code = (purchaseErr as { errorCode?: unknown } | null)?.errorCode;
        if (code === ErrorCode.UserCancelledError) {
          setError(activation.cancelledError);
          return;
        }
        throw purchaseErr;
      }

      setCheckoutOpen(false);

      const redeemUrl = purchaseResult.redemptionInfo?.redeemUrl ?? '';
      if (!redeemUrl) {
        setError(activation.genericError);
        return;
      }

      // 3. Correlate RevenueCat anonymous customer + SHA-256 hash of redeemUrl with the lead.
      let correlationWarning = false;
      try {
        const correlateRes = await fetch('/api/web-funnel/correlate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ appUserId, redemptionUrl: redeemUrl }),
        });
        if (!correlateRes.ok) {
          correlationWarning = true;
        }
      } catch {
        correlationWarning = true;
      }

      setResult({
        maskedEmail: leadData.maskedEmail || trimmed,
        redeemUrl,
        correlationWarning,
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch {
      setCheckoutOpen(false);
      setError(activation.genericError);
    } finally {
      setSubmitting(false);
    }
  }

  async function handleCopyLink() {
    if (!result?.redeemUrl) return;
    try {
      await navigator.clipboard.writeText(result.redeemUrl);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = result.redeemUrl;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  const displayedAmount = livePricing?.amount ?? plan.amount;
  const displayedPerMonth = livePricing?.perMonth ?? plan.perMonth;

  if (result) {
    return (
      <section className="mx-auto max-w-2xl rounded-3xl border border-[#1A4739]/15 bg-white p-7 shadow-glass-lg sm:p-10">
        <div className="flex flex-col items-center text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#10B981]/15 px-3.5 py-1 text-xs font-semibold text-[#047857]">
            <CheckCircle size={15} weight="fill" aria-hidden="true" />
            <span>{activation.successBadge}</span>
          </span>

          <h2 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-primary-forest sm:text-3xl">
            {activation.successTitle}
          </h2>
          <p className="mt-2 max-w-lg text-sm leading-relaxed text-[#5C5652] sm:text-base">
            {activation.successSubtitle}
          </p>

          <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#D8D3CE] bg-[#FAF9F6] px-4 py-1.5 text-xs font-medium text-[#2D2926]">
            <EnvelopeSimple size={14} weight="bold" className="text-primary-emerald" aria-hidden="true" />
            <span>
              {activation.accountLabel}: <strong>{result.maskedEmail}</strong>
            </span>
          </p>

          {result.correlationWarning && (
            <p className="mt-4 rounded-2xl border border-amber-300/70 bg-amber-50 px-4 py-3 text-xs leading-relaxed text-amber-900">
              {activation.correlationWarning}
            </p>
          )}

          {/* QR Code for desktop-to-mobile activation */}
          <div className="mt-6 rounded-2xl border border-[#1A4739]/10 bg-[#FAF9F6] p-5">
            <div className="mx-auto w-fit rounded-xl bg-white p-3 shadow-sm">
              <QRCodeSVG value={result.redeemUrl} size={180} level="M" />
            </div>
            <p className="mt-3 text-xs font-medium text-[#5C5652]">{activation.qrHint}</p>
          </div>

          <div className="mt-6 flex w-full flex-col gap-3 sm:flex-row sm:justify-center">
            <a
              href={result.redeemUrl}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary-forest px-7 text-sm font-semibold text-white shadow-sm transition hover:bg-primary-emerald focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-teal focus-visible:ring-offset-2"
            >
              <span>{activation.openAppCta}</span>
              <ArrowRight size={16} weight="bold" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => void handleCopyLink()}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-primary-forest/20 bg-white px-5 text-sm font-semibold text-primary-forest transition hover:border-primary-forest/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-teal focus-visible:ring-offset-2"
            >
              {copied ? (
                <>
                  <Check size={16} weight="bold" aria-hidden="true" />
                  <span>{activation.copiedLink}</span>
                </>
              ) : (
                <>
                  <Copy size={16} weight="bold" aria-hidden="true" />
                  <span>{activation.copyLink}</span>
                </>
              )}
            </button>
          </div>

          <p className="mt-6 rounded-2xl bg-[#F4F8F5] px-4 py-3 text-xs leading-relaxed text-[#3F4A45]">
            {activation.onboardingNote}
          </p>

          <div className="mt-6 flex w-full flex-col items-center gap-2.5 border-t border-[#EDE8E3] pt-6">
            <p className="text-xs font-medium text-[#6B655F]">{activation.installHint}</p>
            <StoreBadges size="sm" />
            <p className="mt-2 text-xs text-[#6B655F]">
              {activation.supportPrefix}{' '}
              <a
                href={`mailto:${SITE_CONFIG.supportEmail}`}
                className="font-semibold text-primary-forest underline underline-offset-2"
              >
                {SITE_CONFIG.supportEmail}
              </a>
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      {checkoutOpen && (
        <section className="mx-auto max-w-4xl overflow-hidden rounded-3xl border border-[#1A4739]/15 bg-white p-4 shadow-glass-lg sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-[#EDE8E3] pb-3.5">
            <div className="flex items-center gap-2 text-xs font-medium text-[#5C5652]">
              <EnvelopeSimple size={15} weight="duotone" className="text-primary-emerald" aria-hidden="true" />
              <span>{email.trim().toLowerCase()}</span>
            </div>
            <span className="rounded-full bg-[#F4F8F5] px-3 py-1 text-xs font-semibold text-primary-forest">
              {plan.name} · {displayedAmount}
            </span>
          </div>
          <div ref={checkoutTargetRef} className="relative h-[680px] w-full overflow-hidden rounded-2xl" />
        </section>
      )}

      {!checkoutOpen && (
        <article className="mx-auto grid max-w-4xl overflow-hidden rounded-3xl border border-border bg-white shadow-glass-lg md:grid-cols-[1.08fr_0.92fr]">
      {/* Left: Dynamic RevenueCat Yearly Plan + Email Checkout Form */}
      <div className="relative overflow-hidden bg-primary-forest px-7 py-9 text-white md:px-10 md:py-11">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-primary-teal/30 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 -left-20 h-56 w-56 rounded-full bg-energy-lime/10 blur-3xl"
        />

        <div className="relative">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-lg font-semibold">{plan.name}</h2>
            <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold tracking-wide">
              {plan.badge}
            </span>
          </div>

          <div className="mt-7 min-h-[4.5rem]">
            {pricingLoading ? (
              <div className="space-y-2.5" aria-busy="true" aria-label="Loading price">
                <div className="h-12 w-52 animate-pulse rounded-xl bg-white/15" />
                <div className="h-4 w-36 animate-pulse rounded-lg bg-white/10" />
              </div>
            ) : (
              <>
                <p className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                  <span className="font-display text-4xl font-extrabold tracking-tight tabular-nums sm:text-5xl">
                    {displayedAmount}
                  </span>
                  <span className="whitespace-nowrap text-base font-medium text-white/90">{plan.period}</span>
                </p>
                <p className="mt-1.5 text-sm text-white/85">{displayedPerMonth}</p>
              </>
            )}
          </div>

          <form onSubmit={(event) => void handleSubmit(event)} noValidate className="mt-7 space-y-3">
            <div>
              <label
                htmlFor="mua-goi-email"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em] text-white/85"
              >
                {activation.emailLabel}
              </label>
              <div className="relative">
                <EnvelopeSimple
                  size={18}
                  weight="duotone"
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#5C5652]"
                />
                <input
                  id="mua-goi-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    if (error) setError(null);
                  }}
                  placeholder={activation.emailPlaceholder}
                  disabled={submitting}
                  className="h-12 w-full rounded-2xl border border-white/20 bg-white pl-10 pr-4 text-sm font-medium text-[#2D2926] placeholder:text-[#8A837C] focus:border-energy-lime focus:outline-none focus:ring-2 focus:ring-energy-lime/60 disabled:opacity-70"
                />
              </div>
              <p className="mt-1.5 text-xs text-white/75">{activation.emailHint}</p>
            </div>

            {error && (
              <p
                role="alert"
                className="rounded-xl border border-red-300/40 bg-red-950/45 px-3.5 py-2.5 text-xs font-medium leading-relaxed text-red-100"
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="mt-2 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-white px-6 text-base font-semibold text-primary-forest transition hover:bg-energy-lime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary-forest disabled:cursor-not-allowed disabled:opacity-75"
            >
              <span>{submitting ? activation.processingCta : plan.cta}</span>
              {!submitting && <ArrowRight size={17} weight="bold" aria-hidden="true" />}
            </button>
          </form>

          <ul className="mt-6 space-y-2">
            {plan.assurances.map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm text-white/80">
                <ShieldCheck size={16} weight="duotone" className="shrink-0 text-energy-lime" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Right: Included Features + 3-Step Activation Flow */}
      <div className="flex flex-col justify-between px-7 py-9 md:px-10 md:py-11">
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
            {plan.featuresTitle}
          </h3>
          <ul className="mt-5 space-y-4">
            {plan.features.map((feature) => (
              <li key={feature} className="flex items-start gap-3 text-[15px] font-medium text-foreground">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary-teal/15 text-primary-emerald">
                  <Check size={12} weight="bold" aria-hidden="true" />
                </span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 rounded-2xl border border-[#1A4739]/10 bg-[#FAF9F6] p-5">
          <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.08em] text-primary-forest">
            <Sparkle size={13} weight="fill" className="text-primary-teal" aria-hidden="true" />
            <span>{activation.stepsTitle}</span>
          </p>
          <ol className="mt-3 space-y-2.5 text-xs leading-relaxed text-[#5C5652]">
            {activation.steps.map((step, index) => (
              <li key={step} className="flex items-start gap-2.5">
                <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary-forest/10 font-mono text-[10px] font-bold text-primary-forest">
                  {index + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </article>
      )}
    </>
  );
}
