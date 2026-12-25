'use client';

import { useEffect, useSyncExternalStore } from 'react';
import { SITE_CONFIG } from '@/lib/constants';
import {
  COOKIE_CONSENT_NAME,
  posthogCaptureAllowed,
  readConsentCookie,
  resolveStoredConsent,
} from '@/lib/cookie-consent';
import {
  getCookieConsentServerSnapshot,
  getCookieConsentSnapshot,
  subscribeCookieConsent,
} from '@/lib/cookie-consent-store';
import { armGa4, armGoogleTags } from '@/lib/optional-analytics';
import { applyQuizAttribution } from '@/lib/quiz-attribution';
import {
  localeFromDocumentLang,
  pageTypeFromPathname,
  placementFromAnchor,
  type StorePlatform,
} from '@/lib/store-click';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Campaign tags and ad click IDs. The quiz on its own subdomain is where people buy, so these have
 * to travel with the visitor from the landing page to the quiz, or paid clicks can't be matched to
 * purchases.
 */
const ATTRIBUTION_PARAMS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
  'gclid',
  'gbraid',
  'wbraid',
  'fbclid',
  'ttclid',
  'msclkid',
] as const;

const STORAGE_KEY = 'nutree-ad-attribution';

// Google tags stay off until the team sets these; there is no placeholder account.
const GOOGLE_ADS_ID = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID;
const GA4_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA4_ID;
const GOOGLE_ADS_TAG_IDS = [GOOGLE_ADS_ID].filter((id): id is string => Boolean(id));
/** Conversion label for "clicked through to the quiz", from the Google Ads conversion action. */
const GOOGLE_ADS_QUIZ_LABEL = process.env.NEXT_PUBLIC_GOOGLE_ADS_QUIZ_LABEL;
const QUIZ_HOST = new URL(SITE_CONFIG.quizUrl).host;
const APP_STORE_HOST = new URL(SITE_CONFIG.stores.appStore).host;
const GOOGLE_PLAY_HOST = new URL(SITE_CONFIG.stores.googlePlay).host;
const TAG_DELAY_MS = 1500;

function storePlatformForHost(host: string): StorePlatform | null {
  if (host === APP_STORE_HOST) return 'app_store';
  if (host === GOOGLE_PLAY_HOST) return 'google_play';
  return null;
}

type Attribution = Partial<Record<(typeof ATTRIBUTION_PARAMS)[number], string>>;

/** Storage can be blocked (private mode, disabled cookies); attribution is then simply skipped. */
function readAttribution(): Attribution {
  try {
    return JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? '{}') as Attribution;
  } catch {
    return {};
  }
}

/** Keeps the tags of the latest ad click in this session; a landing without tags keeps the old ones. */
function captureLandingAttribution() {
  const params = new URLSearchParams(window.location.search);
  const found = Object.fromEntries(
    ATTRIBUTION_PARAMS.flatMap((name) => {
      const value = params.get(name);
      return value ? [[name, value]] : [];
    })
  );
  if (Object.keys(found).length === 0) return;
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(found));
  } catch {
    // Blocked storage: the quiz links just go out untagged.
  }
}

function currentConsent() {
  try {
    return resolveStoredConsent(
      document.cookie,
      window.localStorage.getItem(COOKIE_CONSENT_NAME)
    );
  } catch {
    return resolveStoredConsent(document.cookie, null);
  }
}

/** Reports a quiz click to PostHog unless the visitor rejected cookies. Google Ads still waits for Allow. */
function reportQuizClick(attribution: Attribution) {
  const choice = currentConsent();
  if (posthogCaptureAllowed(choice) && process.env.NEXT_PUBLIC_POSTHOG_KEY) {
    void import('posthog-js').then(({ default: posthog }) => {
      if (posthog.__loaded) {
        posthog.capture('quiz_cta_click', { from_path: window.location.pathname, ...attribution });
      }
    });
  }
  if (readConsentCookie(document.cookie) === 'accepted' && GOOGLE_ADS_ID && GOOGLE_ADS_QUIZ_LABEL) {
    window.gtag?.('event', 'conversion', {
      send_to: `${GOOGLE_ADS_ID}/${GOOGLE_ADS_QUIZ_LABEL}`,
      transport_type: 'beacon',
    });
  }
}

/** Reports a click to App Store or Google Play unless the visitor rejected cookies. */
function reportStoreClick(
  store: StorePlatform,
  href: string,
  attribution: Attribution,
  anchor: HTMLAnchorElement
) {
  if (!posthogCaptureAllowed(currentConsent())) return;
  const eventProps = {
    store,
    from_path: window.location.pathname,
    href,
    placement: placementFromAnchor(anchor),
    locale: localeFromDocumentLang(document.documentElement.lang),
    page_type: pageTypeFromPathname(window.location.pathname),
    cta_target: store,
    ...attribution,
  };
  if (GA4_MEASUREMENT_ID?.startsWith('G-')) {
    window.gtag?.('event', 'store_link_click', eventProps);
  }
  if (!process.env.NEXT_PUBLIC_POSTHOG_KEY) return;
  void import('posthog-js').then(({ default: posthog }) => {
    if (posthog.__loaded) {
      posthog.capture('store_link_click', eventProps);
    }
  });
}

export function AdAttribution() {
  const { choice } = useSyncExternalStore(
    subscribeCookieConsent,
    getCookieConsentSnapshot,
    getCookieConsentServerSnapshot
  );

  useEffect(() => {
    captureLandingAttribution();

    if (GA4_MEASUREMENT_ID && posthogCaptureAllowed(choice) && readConsentCookie(document.cookie) !== 'denied') {
      armGa4(GA4_MEASUREMENT_ID);
    }

    let idleHandle: number | undefined;
    const timer =
      GOOGLE_ADS_TAG_IDS.length > 0 && choice === 'accepted'
        ? window.setTimeout(() => {
            if (readConsentCookie(document.cookie) !== 'accepted' || GOOGLE_ADS_TAG_IDS.length === 0) return;
            const load = () => armGoogleTags(GOOGLE_ADS_TAG_IDS);
            if ('requestIdleCallback' in window) idleHandle = window.requestIdleCallback(load, { timeout: 3000 });
            else load();
          }, TAG_DELAY_MS)
        : undefined;

    // Runs before the browser follows the link, so the tagged URL is the one it opens.
    const handleClick = (event: MouseEvent) => {
      const anchor = (event.target as Element | null)?.closest('a');
      if (!anchor?.href) return;
      let targetUrl: URL;
      try {
        targetUrl = new URL(anchor.href);
      } catch {
        return;
      }

      if (targetUrl.host === QUIZ_HOST) {
        const attribution = readAttribution();
        anchor.href = applyQuizAttribution(anchor.href, attribution);
        if (event.type === 'click') reportQuizClick(attribution);
        return;
      }

      if (event.type === 'click') {
        const store = storePlatformForHost(targetUrl.host);
        if (store) reportStoreClick(store, targetUrl.href, readAttribution(), anchor);
      }
    };

    document.addEventListener('click', handleClick, true);
    document.addEventListener('auxclick', handleClick, true);
    return () => {
      window.clearTimeout(timer);
      if (idleHandle !== undefined) window.cancelIdleCallback(idleHandle);
      document.removeEventListener('click', handleClick, true);
      document.removeEventListener('auxclick', handleClick, true);
    };
  }, [choice]);

  return null;
}
