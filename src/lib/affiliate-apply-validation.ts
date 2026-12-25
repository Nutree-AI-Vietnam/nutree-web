import {
  AFFILIATE_MARKETS,
  AFFILIATE_PLATFORMS,
  type AffiliateMarket,
  type AffiliatePlatform,
} from './affiliate-content';

const NAME_MAX = 120;
const EMAIL_MAX = 254;
const URL_MAX = 500;
const NOTE_MAX = 1000;
export const AFFILIATE_UTM_MAX = 100;

export const AFFILIATE_UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'] as const;
export type AffiliateUtmKey = (typeof AFFILIATE_UTM_KEYS)[number];
export type AffiliateUtmParams = Partial<Record<AffiliateUtmKey, string>>;

const PLATFORM_SET: ReadonlySet<string> = new Set(AFFILIATE_PLATFORMS);
const MARKET_SET: ReadonlySet<string> = new Set(AFFILIATE_MARKETS);
const PAGE_LOCALES: ReadonlySet<string> = new Set(['vi', 'en', 'es', 'id', 'th']);

export interface AffiliateApplication {
  name: string;
  email: string;
  platform: AffiliatePlatform;
  channelUrl: string;
  audienceNote: string;
  market: AffiliateMarket;
  locale: 'vi' | 'en' | 'es' | 'id' | 'th';
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  userAgent?: string;
}

export type AffiliateApplyField =
  | 'name'
  | 'email'
  | 'platform'
  | 'channelUrl'
  | 'audienceNote'
  | 'market'
  | 'locale'
  | AffiliateUtmKey
  | 'userAgent';

export interface AffiliateApplyFailure {
  ok: false;
  status: 400;
  error: string;
  field?: AffiliateApplyField;
}

export interface AffiliateApplySuccess {
  ok: true;
  status: 201;
  application: AffiliateApplication;
}

export interface AffiliateApplyHoneypot {
  ok: true;
  status: 200;
  honeypot: true;
}

export type AffiliateApplyParseResult = AffiliateApplyFailure | AffiliateApplySuccess | AffiliateApplyHoneypot;

function asTrimmedString(value: unknown): string | undefined {
  if (typeof value !== 'string') return undefined;
  return value.trim();
}

function hasWhitespace(value: string): boolean {
  for (const char of value) {
    if (char === ' ' || char === '\t' || char === '\n' || char === '\r') return true;
  }
  return false;
}

/** Linear scan: one @, a local part, and a domain with a dot. No regex. */
export function isValidAffiliateEmail(value: string): boolean {
  if (value.length === 0 || value.length > EMAIL_MAX) return false;
  if (hasWhitespace(value)) return false;
  const at = value.indexOf('@');
  if (at <= 0 || at !== value.lastIndexOf('@') || at === value.length - 1) return false;
  const local = value.slice(0, at);
  const domain = value.slice(at + 1);
  if (!local || !domain) return false;
  if (domain.startsWith('.') || domain.endsWith('.') || domain.startsWith('-') || domain.endsWith('-')) {
    return false;
  }
  const dot = domain.indexOf('.');
  if (dot <= 0 || dot === domain.length - 1) return false;
  return true;
}

/** Accept only absolute http(s) URLs. Protocol is read from URL, never from a substring check. */
export function isHttpUrl(value: string): boolean {
  if (value.length === 0 || value.length > URL_MAX) return false;
  try {
    const parsed = new URL(value);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return false;
    if (!parsed.hostname) return false;
    return true;
  } catch {
    return false;
  }
}

function isAffiliatePlatform(value: string): value is AffiliatePlatform {
  return PLATFORM_SET.has(value);
}

function isAffiliateMarket(value: string): value is AffiliateMarket {
  return MARKET_SET.has(value);
}

function isPageLocale(value: string): value is AffiliateApplication['locale'] {
  return PAGE_LOCALES.has(value);
}

function hasControlChar(value: string): boolean {
  for (const char of value) {
    const code = char.charCodeAt(0);
    if (code < 32 || code === 127) return true;
  }
  return false;
}

/** Optional campaign tag: trimmed string, 1–100 chars, no control characters. */
export function parseOptionalUtm(
  value: unknown,
  field: AffiliateUtmKey
): { ok: true; value?: string } | { ok: false; error: string; field: AffiliateUtmKey } {
  if (value === undefined || value === null) return { ok: true };
  if (typeof value !== 'string') {
    return { ok: false, error: `${field} must be a string.`, field };
  }
  const trimmed = value.trim();
  if (!trimmed) return { ok: true };
  if (trimmed.length > AFFILIATE_UTM_MAX) {
    return { ok: false, error: `${field} must be at most ${AFFILIATE_UTM_MAX} characters.`, field };
  }
  if (hasControlChar(trimmed)) {
    return { ok: false, error: `${field} contains invalid characters.`, field };
  }
  return { ok: true, value: trimmed };
}

/** Read optional UTM tags from a page query string. Invalid or empty values are dropped. */
export function readAffiliateUtmFromSearch(search: string): AffiliateUtmParams {
  const params = new URLSearchParams(search.startsWith('?') ? search.slice(1) : search);
  const utm: AffiliateUtmParams = {};
  for (const key of AFFILIATE_UTM_KEYS) {
    const parsed = parseOptionalUtm(params.get(key), key);
    if (parsed.ok && parsed.value) utm[key] = parsed.value;
  }
  return utm;
}

export function parseAffiliateApplication(body: unknown): AffiliateApplyParseResult {
  if (body === null || typeof body !== 'object' || Array.isArray(body)) {
    return { ok: false, status: 400, error: 'Invalid JSON body.' };
  }

  const input = body as Record<string, unknown>;
  const honeypot = asTrimmedString(input.company) ?? asTrimmedString(input.website) ?? '';
  if (honeypot.length > 0) {
    return { ok: true, status: 200, honeypot: true };
  }

  const name = asTrimmedString(input.name);
  if (!name) return { ok: false, status: 400, error: 'Full name or creator handle is required.', field: 'name' };
  if (name.length > NAME_MAX) {
    return { ok: false, status: 400, error: 'Full name or creator handle is too long.', field: 'name' };
  }

  const email = asTrimmedString(input.email)?.toLowerCase();
  if (!email) return { ok: false, status: 400, error: 'Email is required.', field: 'email' };
  if (!isValidAffiliateEmail(email)) {
    return { ok: false, status: 400, error: 'Enter a valid email address.', field: 'email' };
  }

  const platform = asTrimmedString(input.platform);
  if (!platform || !isAffiliatePlatform(platform)) {
    return { ok: false, status: 400, error: 'Choose a primary platform.', field: 'platform' };
  }

  const channelUrl = asTrimmedString(input.channelUrl);
  if (!channelUrl) {
    return { ok: false, status: 400, error: 'Channel or website URL is required.', field: 'channelUrl' };
  }
  if (!isHttpUrl(channelUrl)) {
    return {
      ok: false,
      status: 400,
      error: 'Enter a channel or website URL that starts with http:// or https://.',
      field: 'channelUrl',
    };
  }

  const audienceNote = asTrimmedString(input.audienceNote) ?? '';
  if (audienceNote.length > NOTE_MAX) {
    return { ok: false, status: 400, error: 'The note is too long.', field: 'audienceNote' };
  }

  const market = asTrimmedString(input.market);
  if (!market || !isAffiliateMarket(market)) {
    return { ok: false, status: 400, error: 'Choose a language or market.', field: 'market' };
  }

  const localeRaw = asTrimmedString(input.locale) ?? 'en';
  if (!isPageLocale(localeRaw)) {
    return { ok: false, status: 400, error: 'Unsupported page language.', field: 'locale' };
  }

  const utm: AffiliateUtmParams = {};
  for (const key of AFFILIATE_UTM_KEYS) {
    const parsed = parseOptionalUtm(input[key], key);
    if (!parsed.ok) {
      return { ok: false, status: 400, error: parsed.error, field: parsed.field };
    }
    if (parsed.value) utm[key] = parsed.value;
  }

  return {
    ok: true,
    status: 201,
    application: {
      name,
      email,
      platform,
      channelUrl,
      audienceNote,
      market,
      locale: localeRaw,
      ...utm,
    },
  };
}
