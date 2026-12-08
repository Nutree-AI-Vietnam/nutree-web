/**
 * Helpers for the cookieless `/embed` PostHog ping. Kept free of React so unit tests can
 * lock the referrer redaction without booting a browser.
 */

/** Origin + path only: drop query and fragment (publisher URLs can carry tokens or emails). */
export function sanitizeEmbedReferrer(raw: string): { referrer: string; referrer_host: string } {
  if (!raw) return { referrer: '', referrer_host: '' };
  try {
    const url = new URL(raw);
    return {
      referrer: `${url.origin}${url.pathname}`,
      referrer_host: url.host,
    };
  } catch {
    return { referrer: '', referrer_host: '' };
  }
}

const AUTO_REFERRER_KEYS = [
  '$referrer',
  '$session_entry_referrer',
  '$initial_referrer',
] as const;

/**
 * Strip `$ip` and redact PostHog-auto referrer fields to origin+path.
 * posthog-js documents that `ip: false` has no effect; server-side IP discard still
 * requires the PostHog project "Discard IP data" setting.
 * Typed loosely to match posthog-js `BeforeSendFn` without importing its private types.
 */
export function sanitizeEmbedCaptureEvent<T extends { properties?: Record<string, unknown> } | null>(
  event: T
): T {
  if (!event?.properties) return event;
  const properties: Record<string, unknown> = { ...event.properties };
  if ('$ip' in properties) delete properties.$ip;
  for (const key of AUTO_REFERRER_KEYS) {
    const value = properties[key];
    if (typeof value === 'string' && value) {
      properties[key] = sanitizeEmbedReferrer(value).referrer;
    }
  }
  // Keep our explicit `referrer` property redacted even if a caller passed a raw URL.
  if (typeof properties.referrer === 'string') {
    properties.referrer = sanitizeEmbedReferrer(properties.referrer).referrer;
  }
  return { ...event, properties };
}

/** Same host fallback as `PostHogProvider` so embed and the main site stay aligned. */
export const POSTHOG_API_HOST_FALLBACK = 'https://app.posthog.com';
