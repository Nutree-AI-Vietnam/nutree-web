'use client';

import { useEffect, useSyncExternalStore } from 'react';
import {
  COOKIE_CONSENT_NAME,
  posthogCaptureAllowed,
  resolveStoredConsent,
} from '@/lib/cookie-consent';
import {
  getCookieConsentServerSnapshot,
  getCookieConsentSnapshot,
  hydrateCookieConsent,
  subscribeCookieConsent,
} from '@/lib/cookie-consent-store';
import { POSTHOG_API_HOST_FALLBACK } from '@/lib/embed-analytics';
import { stopPostHog } from '@/lib/optional-analytics';
import { optionalAnalyticsCalls } from '@/lib/optional-analytics-gate';

interface User {
  id: string;
  email?: string;
  name?: string;
}

function storedConsent() {
  try {
    return resolveStoredConsent(
      document.cookie,
      window.localStorage.getItem(COOKIE_CONSENT_NAME)
    );
  } catch {
    return resolveStoredConsent(document.cookie, null);
  }
}

export function PostHogProvider({
  children,
  user,
}: {
  children: React.ReactNode;
  user?: User;
}) {
  const { choice } = useSyncExternalStore(
    subscribeCookieConsent,
    getCookieConsentSnapshot,
    getCookieConsentServerSnapshot
  );

  useEffect(() => {
    const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;
    if (!key) return;

    // Read the stored choice before loading so a previous Reject is not captured.
    hydrateCookieConsent();
    const current = storedConsent();
    if (!posthogCaptureAllowed(current) || choice === 'denied') {
      void stopPostHog();
      return;
    }

    let cancelled = false;

    void import('posthog-js').then(({ default: posthog }) => {
      const latest = storedConsent();
      const calls = optionalAnalyticsCalls(
        latest,
        { posthogLoaded: Boolean(posthog.__loaded), googleLoaded: false },
        user?.id ? { id: user.id } : undefined
      );
      if (cancelled || !posthogCaptureAllowed(latest) || !calls.some((call) => call.method === 'init' || call.method === 'optIn')) {
        if (calls.some((call) => call.method === 'stopSessionRecording')) posthog.stopSessionRecording?.();
        if (calls.some((call) => call.method === 'optOut')) posthog.opt_out_capturing();
        return;
      }
      if (calls.some((call) => call.method === 'init')) {
        posthog.init(key, {
          api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST ?? POSTHOG_API_HOST_FALLBACK,
          capture_pageview: true,
          session_recording: {
            recordCrossOriginIframes: true,
          },
        });
      }
      if (calls.some((call) => call.method === 'optIn')) posthog.opt_in_capturing();
      if (calls.some((call) => call.method === 'startSessionRecording')) posthog.startSessionRecording();
      if (calls.some((call) => call.method === 'identify') && user?.id) {
        posthog.identify(user.id, {
          email: user.email,
          name: user.name,
        });
      }
    });

    return () => {
      cancelled = true;
    };
  }, [choice, user]);

  return children;
}
