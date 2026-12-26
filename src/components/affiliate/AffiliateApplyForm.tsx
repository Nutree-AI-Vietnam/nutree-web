'use client';

import { FormEvent, useEffect, useId, useRef, useState } from 'react';
import {
  AFFILIATE_CONTACT_EMAIL,
  AFFILIATE_MARKETS,
  AFFILIATE_PLATFORMS,
  type AffiliateCopy,
  type AffiliateLanguage,
  type AffiliateMarket,
  type AffiliatePlatform,
} from '@/lib/affiliate-content';
import {
  isHttpUrl,
  isValidAffiliateEmail,
  readAffiliateUtmFromSearch,
  type AffiliateUtmParams,
} from '@/lib/affiliate-apply-validation';
import { COOKIE_CONSENT_NAME, posthogCaptureAllowed, resolveStoredConsent } from '@/lib/cookie-consent';

const fieldClass =
  'mt-1.5 w-full rounded-2xl border border-primary-forest/15 bg-white px-4 py-3 text-base text-foreground shadow-sm outline-none transition focus:border-primary-teal focus:ring-2 focus:ring-primary-teal/30';

const labelClass = 'block text-sm font-semibold text-foreground';

interface FormState {
  name: string;
  email: string;
  platform: AffiliatePlatform | '';
  channelUrl: string;
  audienceNote: string;
  market: AffiliateMarket | '';
  company: string;
}

const EMPTY: FormState = {
  name: '',
  email: '',
  platform: '',
  channelUrl: '',
  audienceNote: '',
  market: '',
  company: '',
};

function currentConsent() {
  try {
    return resolveStoredConsent(document.cookie, window.localStorage.getItem(COOKIE_CONSENT_NAME));
  } catch {
    return resolveStoredConsent(document.cookie, null);
  }
}

function reportAffiliateSubmit(
  platform: AffiliatePlatform,
  locale: AffiliateLanguage,
  market: AffiliateMarket,
  utm: AffiliateUtmParams
) {
  if (!posthogCaptureAllowed(currentConsent())) return;
  if (!process.env.NEXT_PUBLIC_POSTHOG_KEY) return;
  void import('posthog-js').then(({ default: posthog }) => {
    if (!posthog.__loaded) return;
    posthog.capture('affiliate_application_submitted', {
      platform,
      locale,
      market,
      has_url: true,
      ...(utm.utm_source ? { utm_source: utm.utm_source } : {}),
      ...(utm.utm_medium ? { utm_medium: utm.utm_medium } : {}),
      ...(utm.utm_campaign ? { utm_campaign: utm.utm_campaign } : {}),
      ...(utm.utm_content ? { utm_content: utm.utm_content } : {}),
    });
  });
}

export function AffiliateApplyForm({ language, copy }: { language: AffiliateLanguage; copy: AffiliateCopy['form'] }) {
  const formId = useId();
  const successRef = useRef<HTMLDivElement>(null);
  const [values, setValues] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [utm, setUtm] = useState<AffiliateUtmParams>({});

  useEffect(() => {
    setUtm(readAffiliateUtmFromSearch(window.location.search));
  }, []);

  useEffect(() => {
    if (!submitted) return;
    const node = successRef.current;
    if (!node) return;
    node.focus();
    node.scrollIntoView({ block: 'center', behavior: 'smooth' });
  }, [submitted]);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setValues((current) => ({ ...current, [key]: value }));
  }

  function validate(next: FormState): Partial<Record<keyof FormState, string>> {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!next.name.trim()) nextErrors.name = copy.required;
    if (!next.email.trim()) nextErrors.email = copy.required;
    else if (!isValidAffiliateEmail(next.email.trim().toLowerCase())) nextErrors.email = copy.invalidEmail;
    if (!next.platform) nextErrors.platform = copy.invalidPlatform;
    if (!next.channelUrl.trim()) nextErrors.channelUrl = copy.required;
    else if (!isHttpUrl(next.channelUrl.trim())) nextErrors.channelUrl = copy.invalidUrl;
    if (!next.market) nextErrors.market = copy.invalidMarket;
    return nextErrors;
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    setSubmitError(null);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      const utmNow = readAffiliateUtmFromSearch(window.location.search);
      const response = await fetch('/api/affiliate-apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          platform: values.platform,
          channelUrl: values.channelUrl.trim(),
          audienceNote: values.audienceNote.trim(),
          market: values.market,
          locale: language,
          company: values.company,
          ...utmNow,
        }),
      });
      if (!response.ok) {
        setSubmitError(copy.submitError);
        return;
      }
      if (values.platform && values.market) {
        reportAffiliateSubmit(values.platform, language, values.market, utmNow);
      }
      setSubmitted(true);
    } catch {
      setSubmitError(copy.submitError);
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div
        ref={successRef}
        role="status"
        tabIndex={-1}
        className="rounded-[28px] border border-primary-forest/10 bg-white p-6 shadow-sm outline-none sm:p-8"
      >
        <h2 className="font-display text-2xl font-bold text-primary-forest">{copy.successTitle}</h2>
        <p className="mt-3 text-base leading-relaxed text-muted">{copy.successBody}</p>
        <p className="mt-4 text-base text-foreground">
          {copy.followUp}{' '}
          <a
            href={`mailto:${AFFILIATE_CONTACT_EMAIL}`}
            className="font-semibold text-primary-forest underline decoration-primary-teal/60 underline-offset-2 hover:text-foreground"
          >
            {AFFILIATE_CONTACT_EMAIL}
          </a>
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="relative rounded-[28px] border border-primary-forest/10 bg-white p-6 shadow-sm sm:p-8"
      aria-labelledby={`${formId}-title`}
    >
      <h2 id={`${formId}-title`} className="font-display text-2xl font-bold text-foreground">
        {copy.title}
      </h2>

      <div className="mt-6 space-y-5">
        <div>
          <label htmlFor={`${formId}-name`} className={labelClass}>
            {copy.nameLabel}
          </label>
          <input
            id={`${formId}-name`}
            name="name"
            type="text"
            autoComplete="name"
            required
            maxLength={120}
            value={values.name}
            onChange={(event) => update('name', event.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${formId}-name-error` : `${formId}-name-hint`}
            className={fieldClass}
          />
          <p id={`${formId}-name-hint`} className="mt-1 text-sm text-muted">
            {copy.nameHint}
          </p>
          {errors.name ? (
            <p id={`${formId}-name-error`} className="mt-1 text-sm text-red-700">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor={`${formId}-email`} className={labelClass}>
            {copy.emailLabel}
          </label>
          <input
            id={`${formId}-email`}
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
            value={values.email}
            onChange={(event) => update('email', event.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${formId}-email-error` : undefined}
            className={fieldClass}
          />
          {errors.email ? (
            <p id={`${formId}-email-error`} className="mt-1 text-sm text-red-700">
              {errors.email}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor={`${formId}-platform`} className={labelClass}>
            {copy.platformLabel}
          </label>
          <select
            id={`${formId}-platform`}
            name="platform"
            required
            value={values.platform}
            onChange={(event) => update('platform', event.target.value as AffiliatePlatform | '')}
            aria-invalid={Boolean(errors.platform)}
            aria-describedby={errors.platform ? `${formId}-platform-error` : undefined}
            className={fieldClass}
          >
            <option value="">{copy.platformPlaceholder}</option>
            {AFFILIATE_PLATFORMS.map((platform) => (
              <option key={platform} value={platform}>
                {copy.platforms[platform]}
              </option>
            ))}
          </select>
          {errors.platform ? (
            <p id={`${formId}-platform-error`} className="mt-1 text-sm text-red-700">
              {errors.platform}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor={`${formId}-url`} className={labelClass}>
            {copy.urlLabel}
          </label>
          <input
            id={`${formId}-url`}
            name="channelUrl"
            type="url"
            inputMode="url"
            autoComplete="url"
            required
            maxLength={500}
            value={values.channelUrl}
            onChange={(event) => update('channelUrl', event.target.value)}
            aria-invalid={Boolean(errors.channelUrl)}
            aria-describedby={errors.channelUrl ? `${formId}-url-error` : `${formId}-url-hint`}
            className={fieldClass}
          />
          <p id={`${formId}-url-hint`} className="mt-1 text-sm text-muted">
            {copy.urlHint}
          </p>
          {errors.channelUrl ? (
            <p id={`${formId}-url-error`} className="mt-1 text-sm text-red-700">
              {errors.channelUrl}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor={`${formId}-note`} className={labelClass}>
            {copy.noteLabel}
          </label>
          <textarea
            id={`${formId}-note`}
            name="audienceNote"
            rows={4}
            maxLength={1000}
            value={values.audienceNote}
            onChange={(event) => update('audienceNote', event.target.value)}
            aria-describedby={`${formId}-note-hint`}
            className={fieldClass}
          />
          <p id={`${formId}-note-hint`} className="mt-1 text-sm text-muted">
            {copy.noteHint}
          </p>
        </div>

        <div>
          <label htmlFor={`${formId}-market`} className={labelClass}>
            {copy.marketLabel}
          </label>
          <select
            id={`${formId}-market`}
            name="market"
            required
            value={values.market}
            onChange={(event) => update('market', event.target.value as AffiliateMarket | '')}
            aria-invalid={Boolean(errors.market)}
            aria-describedby={errors.market ? `${formId}-market-error` : undefined}
            className={fieldClass}
          >
            <option value="">{copy.marketPlaceholder}</option>
            {AFFILIATE_MARKETS.map((market) => (
              <option key={market} value={market}>
                {copy.markets[market]}
              </option>
            ))}
          </select>
          {errors.market ? (
            <p id={`${formId}-market-error`} className="mt-1 text-sm text-red-700">
              {errors.market}
            </p>
          ) : null}
        </div>

        <div className="absolute -left-[10000px] h-px w-px overflow-hidden" aria-hidden="true">
          <label htmlFor={`${formId}-company`}>Company</label>
          <input
            id={`${formId}-company`}
            name="company"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={values.company}
            onChange={(event) => update('company', event.target.value)}
          />
        </div>
      </div>

      {submitError ? (
        <p role="alert" className="mt-5 text-sm text-red-700">
          {submitError}{' '}
          <a href={`mailto:${AFFILIATE_CONTACT_EMAIL}`} className="font-semibold underline underline-offset-2">
            {AFFILIATE_CONTACT_EMAIL}
          </a>
        </p>
      ) : null}

      <button
        type="submit"
        disabled={submitting}
        className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-primary-forest px-6 text-sm font-semibold text-white transition hover:bg-primary-emerald focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-teal focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {submitting ? copy.submitting : copy.submit}
      </button>
    </form>
  );
}
