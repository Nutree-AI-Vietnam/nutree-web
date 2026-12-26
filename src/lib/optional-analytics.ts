'use client';

import { readConsentCookie } from './cookie-consent';
import { SITE_CONFIG } from './constants';
import { initialGoogleTagState, optionalAnalyticsCalls, reduceGoogleTag, type GoogleTagState } from './optional-analytics-gate';

function consentGranted(): boolean {
  return readConsentCookie(document.cookie) === 'accepted';
}

/** Stop a PostHog instance that was already started. Does not initialize one. */
export async function stopPostHog(): Promise<void> {
  if (!process.env.NEXT_PUBLIC_POSTHOG_KEY) return;
  const { default: posthog } = await import('posthog-js');
  if (!posthog.__loaded) return;
  posthog.stopSessionRecording?.();
  posthog.opt_out_capturing();
}

/** Deny future Google Ads hits. Does nothing if gtag was never installed. */
export function stopGoogleAds(): void {
  if (!window.gtag) return;
  window.gtag('consent', 'update', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'denied',
  });
}

let googleTag: GoogleTagState = initialGoogleTagState();

function applyGoogleActions(actions: Array<'insert-script' | 'config' | 'deny'>, tagIds: string[]) {
  if (actions.includes('deny')) stopGoogleAds();
  if (actions.includes('config')) configureGoogleTags(tagIds);
  if (actions.includes('insert-script') && tagIds[0]) insertGoogleTagScript(tagIds);
}

let ga4ScriptInserted = false;
let ga4ConfiguredId: string | null = null;

function ensureGtagStub() {
  window.dataLayer = window.dataLayer ?? [];
  if (!window.gtag) {
    window.gtag = function gtag() {
      // gtag.js reads the arguments object itself, so it must be pushed as is.
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer?.push(arguments);
    };
  }
}

function configureGoogleTags(tagIds: string[]) {
  ensureGtagStub();
  window.gtag?.('js', new Date());
  window.gtag?.('set', 'linker', { domains: [new URL(SITE_CONFIG.quizUrl).host] });
  window.gtag?.('consent', 'update', {
    ad_storage: 'granted',
    ad_user_data: 'granted',
    ad_personalization: 'granted',
    analytics_storage: 'granted',
  });
  for (const id of tagIds) {
    window.gtag?.('config', id);
  }
}

/**
 * Load GA4 by default (matching PostHog) unless the visitor explicitly rejected cookies.
 * Keeps ad_* storage denied until explicit Allow.
 */
export function armGa4(measurementId: string): void {
  const id = measurementId.trim();
  if (!id.startsWith('G-') || readConsentCookie(document.cookie) === 'denied') return;
  if (ga4ConfiguredId === id) {
    window.gtag?.('consent', 'update', { analytics_storage: 'granted' });
    return;
  }
  ensureGtagStub();
  if (!ga4ScriptInserted) {
    ga4ScriptInserted = true;
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
    document.head.appendChild(script);
  }
  window.gtag?.('js', new Date());
  window.gtag?.('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'granted',
  });
  window.gtag?.('config', id);
  ga4ConfiguredId = id;
}

function insertGoogleTagScript(tagIds: string[]) {
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(tagIds[0])}`;
  script.onload = () => {
    const next = reduceGoogleTag(googleTag, 'script-load');
    googleTag = next.state;
    applyGoogleActions(next.actions, tagIds);
  };
  document.head.appendChild(script);
}

/** Load one or more Google tags (GA4 and/or Google Ads) via a single gtag.js script after consent. */
export function armGoogleTags(tagIds: string[]): void {
  const ids = tagIds.filter(Boolean);
  if (ids.length === 0 || !consentGranted()) return;
  const next = reduceGoogleTag(googleTag, 'allow');
  googleTag = next.state;
  applyGoogleActions(next.actions, ids);
}

/** Load Google Ads only after the script arrives and consent is still accepted. */
export function armGoogleAds(adsId: string): void {
  armGoogleTags([adsId]);
}

export function stopOptionalAnalytics(): void {
  const next = reduceGoogleTag(googleTag, 'deny');
  googleTag = next.state;
  applyGoogleActions(next.actions, []);
  if (ga4ConfiguredId) stopGoogleAds();
  const calls = optionalAnalyticsCalls('denied', { posthogLoaded: true, googleLoaded: false });
  if (calls.some((call) => call.method === 'optOut')) void stopPostHog();
}
