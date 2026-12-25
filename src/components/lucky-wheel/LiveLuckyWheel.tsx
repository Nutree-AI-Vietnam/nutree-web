'use client';

import { COOKIE_CONSENT_NAME, posthogCaptureAllowed, resolveStoredConsent } from '@/lib/cookie-consent';
import { DISH_WHEEL } from '@/lib/lucky-wheel';
import { LuckyWheel } from './LuckyWheel';

function currentConsent() {
  try {
    return resolveStoredConsent(document.cookie, window.localStorage.getItem(COOKIE_CONSENT_NAME));
  } catch {
    return resolveStoredConsent(document.cookie, null);
  }
}

function capture(name: string, properties: Record<string, string>) {
  if (!posthogCaptureAllowed(currentConsent()) || !process.env.NEXT_PUBLIC_POSTHOG_KEY) return;
  void import('posthog-js').then(({ default: posthog }) => {
    if (posthog.__loaded) posthog.capture(name, properties);
  });
}

export function LiveLuckyWheel() {
  return <LuckyWheel set={DISH_WHEEL} onEvent={capture} />;
}
