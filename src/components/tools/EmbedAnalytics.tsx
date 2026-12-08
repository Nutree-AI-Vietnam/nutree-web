'use client';

import { useEffect } from 'react';
import { readConsentCookie } from '@/lib/cookie-consent';
import type { CalculatorLanguage } from '@/lib/calculator-tools';
import type { EmbedTool } from '@/lib/embed-snippet';

/**
 * Cookieless PostHog ping for publisher embeds (`ref=embed`). Uses a named memory-only
 * instance with no person profiles so the iframe can report without the cookie banner.
 * Skips when the shared consent cookie is present and says denied.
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
      const referrer = typeof document !== 'undefined' ? document.referrer : '';
      let referrerHost = '';
      try {
        referrerHost = referrer ? new URL(referrer).host : '';
      } catch {
        referrerHost = '';
      }

      const payload = {
        tool,
        lang: language,
        referrer,
        referrer_host: referrerHost,
      };

      const send = (instance: { capture: (event: string, props: typeof payload) => void }) => {
        if (cancelled) return;
        instance.capture('embed_widget_loaded', payload);
      };

      // Embed layout has no main-site PostHogProvider, so the primary instance is free.
      // Capture in `loaded` and again on the returned instance (Strict Mode remounts).
      const instance = posthog.init(key, {
        api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST ?? 'https://app.posthog.com',
        persistence: 'memory',
        person_profiles: 'never',
        autocapture: false,
        capture_pageview: false,
        disable_session_recording: true,
        // Headless verification (Playwright) and some publisher previews use bot-like UAs;
        // still record the embed ping so referral analytics stay trustworthy.
        opt_out_useragent_filter: true,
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
