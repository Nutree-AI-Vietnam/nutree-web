/**
 * Optional advertising cookies (TikTok, Google Ads) stay off until Allow.
 * PostHog visit measurement is on unless the stored choice is denied.
 * A missing or outdated value stays denied for TikTok and Google.
 */
export const COOKIE_CONSENT_NAME = 'nutree-cookie-consent';
export const CONSENT_REGION_COOKIE = 'nutree-consent-region';
export const COOKIE_CONSENT_VERSION = '1';
export const TIKTOK_PIXEL_ID = 'D9DG1BJC77UD5IE51T1G';

/** EEA (EU27 + IS, LI, NO) + UK (GB) + Switzerland (CH). */
const EEA_UK_CH_COUNTRIES: ReadonlySet<string> = new Set([
  'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR',
  'DE', 'GR', 'HU', 'IS', 'IE', 'IT', 'LV', 'LI', 'LT', 'LU',
  'MT', 'NL', 'NO', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE',
  'GB', 'CH',
]);

export function isEeaOrUkCountry(country: string | null | undefined): boolean {
  if (!country) return false;
  return EEA_UK_CH_COUNTRIES.has(country.trim().toUpperCase());
}

export function consentRegionCookie(region: 'eea' | 'row', secure = false): string {
  const securePart = secure ? '; Secure' : '';
  return `${CONSENT_REGION_COOKIE}=${region}; Path=/; Max-Age=86400; SameSite=Lax${securePart}`;
}

export function readConsentRegion(cookieHeader: string | null | undefined): 'eea' | 'row' | null {
  if (!cookieHeader) return null;
  for (const part of cookieHeader.split(';')) {
    const [name, ...rest] = part.trim().split('=');
    if (name === CONSENT_REGION_COOKIE) {
      const value = rest.join('=').trim();
      if (value === 'eea' || value === 'row') return value;
    }
  }
  return null;
}

/** Auto-show the cookie banner only in EEA/UK/CH (or when region is unknown). */
export function shouldShowConsentBanner(
  cookieHeader: string | null | undefined,
  choice: CookieConsentChoice | null
): boolean {
  if (choice !== null) return false;
  return readConsentRegion(cookieHeader) !== 'row';
}

export type CookieConsentChoice = 'accepted' | 'denied';

const YEAR_SECONDS = 60 * 60 * 24 * 365;

export function consentValue(choice: CookieConsentChoice): string {
  return `${COOKIE_CONSENT_VERSION}.${choice}`;
}

/** Only the current version counts. An older accept must not unlock the pixel. */
export function parseCookieConsent(raw: string | null | undefined): CookieConsentChoice | null {
  if (raw === consentValue('accepted')) return 'accepted';
  if (raw === consentValue('denied')) return 'denied';
  return null;
}

/** First current nutree-cookie-consent value wins. Invalid and old values are ignored. */
export function readConsentCookie(cookieHeader: string | null | undefined): CookieConsentChoice | null {
  if (!cookieHeader) return null;
  for (const part of cookieHeader.split(';')) {
    const [name, ...rest] = part.trim().split('=');
    if (name === COOKIE_CONSENT_NAME) return parseCookieConsent(rest.join('='));
  }
  return null;
}

/**
 * Cookie wins when it is a current choice. Storage is used only when the cookie is absent,
 * so a denied cookie cannot be overridden by an older saved accept.
 */
export function resolveStoredConsent(
  cookieHeader: string | null | undefined,
  storageValue: string | null | undefined
): CookieConsentChoice | null {
  if (!cookieHeader) return parseCookieConsent(storageValue);
  const present = cookieHeader.split(';').some((part) => part.trim().startsWith(`${COOKIE_CONSENT_NAME}=`));
  if (!present) return parseCookieConsent(storageValue);
  return readConsentCookie(cookieHeader);
}

export function consentCookie(choice: CookieConsentChoice, secure = false): string {
  const securePart = secure ? '; Secure' : '';
  return `${COOKIE_CONSENT_NAME}=${consentValue(choice)}; Path=/; Max-Age=${YEAR_SECONDS}; SameSite=Lax${securePart}`;
}

export function tiktokEventsAllowed(cookieHeader: string | null | undefined): boolean {
  return readConsentCookie(cookieHeader) === 'accepted';
}

/** PostHog captures unless the visitor explicitly rejected cookies. */
export function posthogCaptureAllowed(choice: CookieConsentChoice | null): boolean {
  return choice !== 'denied';
}

/**
 * Send only after the current choice is accept and the SDK has finished loading.
 * Anything else is dropped. It is not stored for a later flush.
 */
export function tikTokDispatch(
  choice: CookieConsentChoice | null,
  sdkReady: boolean
): 'send' | 'drop' {
  return choice === 'accepted' && sdkReady ? 'send' : 'drop';
}
