import assert from 'node:assert/strict';
import fs from 'node:fs';
import { test } from 'node:test';
import {
  consentRegionCookie,
  consentValue,
  isEeaOrUkCountry,
  posthogCaptureAllowed,
  readConsentCookie,
  resolveStoredConsent,
  shouldShowConsentBanner,
} from '../src/lib/cookie-consent';
import { optionalAnalyticsCalls } from '../src/lib/optional-analytics-gate';

const provider = fs.readFileSync(new URL('../src/components/providers/PostHogProvider.tsx', import.meta.url), 'utf8');
const attribution = fs.readFileSync(new URL('../src/components/providers/AdAttribution.tsx', import.meta.url), 'utf8');

test('default consent (no cookie) allows PostHog to initialize immediately', () => {
  assert.equal(readConsentCookie(null), null);
  assert.equal(readConsentCookie(''), null);
  assert.equal(posthogCaptureAllowed(null), true);
  assert.equal(resolveStoredConsent(null, null), null);
  const calls = optionalAnalyticsCalls(null, { posthogLoaded: false, googleLoaded: false });
  assert.equal(calls.some((call) => call.provider === 'posthog' && call.method === 'init'), true);
  assert.equal(calls.some((call) => call.provider === 'google'), false);
});

test('explicit rejected consent does not initialize PostHog and opts out when loaded', () => {
  assert.equal(readConsentCookie(`nutree-cookie-consent=${consentValue('denied')}`), 'denied');
  assert.equal(posthogCaptureAllowed('denied'), false);
  assert.deepEqual(optionalAnalyticsCalls('denied', { posthogLoaded: false, googleLoaded: false }), []);
  const stopped = optionalAnalyticsCalls('denied', { posthogLoaded: true, googleLoaded: false });
  assert.deepEqual(stopped, [
    { provider: 'posthog', method: 'stopSessionRecording' },
    { provider: 'posthog', method: 'optOut' },
  ]);
});

test('PostHogProvider initializes on mount without an Allow gate or idle delay', () => {
  assert.equal(provider.includes('ANALYTICS_DELAY_MS'), false);
  assert.equal(provider.includes('requestIdleCallback'), false);
  assert.equal(provider.includes("choice !== 'accepted'"), false);
  assert.equal(provider.includes('setTimeout'), false);
  assert.ok(provider.includes('hydrateCookieConsent'));
  assert.ok(provider.includes('posthogCaptureAllowed'));
  assert.ok(provider.includes("import('posthog-js')"));
  assert.ok(provider.includes('disable_session_recording: true'));
  assert.equal(provider.includes('startSessionRecording'), false);
});

test('store_link_click still sends placement, locale, page_type, cta_target, store, from_path, and href', () => {
  assert.ok(attribution.includes("posthog.capture('store_link_click'"));
  for (const property of ['store', 'from_path', 'href', 'placement', 'locale', 'page_type', 'cta_target']) {
    assert.ok(attribution.includes(property), `missing ${property}`);
  }
  assert.ok(attribution.includes('posthogCaptureAllowed'));
  const start = attribution.indexOf('function reportStoreClick');
  const end = attribution.indexOf('export function AdAttribution');
  const storeClick = attribution.slice(start, end);
  assert.ok(storeClick.includes('posthogCaptureAllowed'));
  assert.equal(storeClick.includes('accepted'), false);
});

test('cookie banner auto-opens only in EEA/UK/CH and stays hidden for VN/JP/KR/US', () => {
  assert.equal(isEeaOrUkCountry('FR'), true);
  assert.equal(isEeaOrUkCountry('ES'), true);
  assert.equal(isEeaOrUkCountry('GB'), true);
  assert.equal(isEeaOrUkCountry('CH'), true);
  assert.equal(isEeaOrUkCountry('VN'), false);
  assert.equal(isEeaOrUkCountry('JP'), false);
  assert.equal(isEeaOrUkCountry('KR'), false);
  assert.equal(isEeaOrUkCountry('US'), false);

  assert.equal(shouldShowConsentBanner(consentRegionCookie('row'), null), false);
  assert.equal(shouldShowConsentBanner(consentRegionCookie('eea'), null), true);
  assert.equal(shouldShowConsentBanner(consentRegionCookie('eea'), 'accepted'), false);
  assert.equal(shouldShowConsentBanner(consentRegionCookie('eea'), 'denied'), false);
  assert.equal(shouldShowConsentBanner('', null), true);
});
