'use client';

import { useEffect } from 'react';
import { readConsentCookie } from '@/lib/cookie-consent';
import type { CalculatorLanguage } from '@/lib/calculator-tools';
import {
  POSTHOG_API_HOST_FALLBACK,
  sanitizeEmbedCaptureEvent,
  sanitizeEmbedReferrer,
} from '@/lib/embed-analytics';
import type { EmbedTool } from '@/lib/embed-snippet';

/**
 * Cookieless PostHog ping for publisher embeds (`ref=embed`). Uses a memory-only instance
 * with no person profiles so the iframe can report without the cookie banner.
 * Skips when the shared consent cookie is present and says denied.
 *
 * Bot / crawler UAs stay filtered in production so they are not counted as embeds.
 * `NEXT_PUBLIC_EMBED_ANALYTICS_TEST=1` is a build-time opt-out for Playwright only.
 */
export function EmbedAnalytics({
  tool,
  language,
  track,
}: {
  tool: EmbedTool;
  language: CalculatorLanguage;
  track: boolean;
}) {
  useEffect(() => {
    if (!track) return;
    const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;
    if (!key) return;
    if (readConsentCookie(document.cookie) === 'denied') return;

    let cancelled = false;
    void import('posthog-js').then(({ default: posthog }) => {
      if (cancelled) return;
      const { referrer, referrer_host } = sanitizeEmbedReferrer(
        typeof document !== 'undefined' ? document.referrer : ''
      );

      const payload = {
        tool,
        lang: language,
        referrer,
        referrer_host,
      };

      const send = (instance: {
        capture: (event: string, props: typeof payload) => void;
      }) => {
        if (cancelled) return;
        instance.capture('embed_widget_loaded', payload);
      };

      const testAnalytics = process.env.NEXT_PUBLIC_EMBED_ANALYTICS_TEST === '1';

      // Embed layout has no main-site PostHogProvider, so the primary instance is free.
      // Capture in `loaded` and again on the returned instance (Strict Mode remounts).
      const instance = posthog.init(key, {
        // Match PostHogProvider: env host, else the same app.posthog.com fallback.
        api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST ?? POSTHOG_API_HOST_FALLBACK,
        persistence: 'memory',
        person_profiles: 'never',
        autocapture: false,
        capture_pageview: false,
        disable_session_recording: true,
        // Avoid persisting the raw document.referrer (query/fragment) into $initial_*.
        save_referrer: false,
        save_campaign_params: false,
        // posthog-js `ip: false` is a documented no-op; strip $ip / redact auto-referrers
        // here and rely on the PostHog project "Discard IP data" setting for IP discard.
        before_send: sanitizeEmbedCaptureEvent,
        ...(testAnalytics ? { opt_out_useragent_filter: true } : {}),
        loaded: send,
      });
      if (instance) send(instance);
    });

    return () => {
      cancelled = true;
    };
  }, [tool, language, track]);

  return null;
}
