import { AFFILIATE_CONTACT_EMAIL } from './affiliate-content';
import {
  isValidAffiliateEmail,
  parseAffiliateApplication,
  type AffiliateApplication,
} from './affiliate-apply-validation';

export {
  isHttpUrl,
  isValidAffiliateEmail,
  parseAffiliateApplication,
  readAffiliateUtmFromSearch,
  type AffiliateApplication,
} from './affiliate-apply-validation';

const BODY_MAX_BYTES = 8_192;
const DELIVERY_TIMEOUT_MS = 8_000;
const USER_AGENT_MAX = 500;

export function affiliateApplyDestinationEmail(): string {
  const fromEnv = process.env.AFFILIATE_APPLY_TO?.trim();
  return fromEnv && isValidAffiliateEmail(fromEnv) ? fromEnv : AFFILIATE_CONTACT_EMAIL;
}

function webhookUrlFromEnv(): string | undefined {
  const raw = process.env.AFFILIATE_APPLY_WEBHOOK_URL?.trim();
  if (!raw) return undefined;
  try {
    const parsed = new URL(raw);
    if (parsed.protocol === 'https:') return parsed.toString();
    if (parsed.protocol === 'http:' && (parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1')) {
      return parsed.toString();
    }
    return undefined;
  } catch {
    return undefined;
  }
}

function mealtrackApiUrl(): string | undefined {
  const raw = (
    process.env.MEALTRACK_PROD_API_URL ||
    process.env.MEALTRACK_API_URL ||
    process.env.NEXT_PUBLIC_MEALTRACK_API_URL ||
    ''
  )
    .trim()
    .replace(/\/$/, '');
  if (!raw) return undefined;
  try {
    const parsed = new URL(raw);
    if (parsed.protocol === 'https:') return parsed.toString().replace(/\/$/, '');
    if (parsed.protocol === 'http:' && (parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1')) {
      return parsed.toString().replace(/\/$/, '');
    }
    return undefined;
  } catch {
    return undefined;
  }
}

function clipUserAgent(value: string | null): string | undefined {
  const trimmed = value?.trim();
  if (!trimmed) return undefined;
  return trimmed.length > USER_AGENT_MAX ? trimmed.slice(0, USER_AGENT_MAX) : trimmed;
}

export function applicationLogPayload(application: AffiliateApplication) {
  return {
    event: 'affiliate_application',
    name: application.name,
    email: application.email,
    platform: application.platform,
    channelUrl: application.channelUrl,
    audienceNote: application.audienceNote,
    market: application.market,
    locale: application.locale,
    ...(application.utm_source ? { utm_source: application.utm_source } : {}),
    ...(application.utm_medium ? { utm_medium: application.utm_medium } : {}),
    ...(application.utm_campaign ? { utm_campaign: application.utm_campaign } : {}),
    ...(application.utm_content ? { utm_content: application.utm_content } : {}),
    ...(application.userAgent ? { user_agent: application.userAgent } : {}),
    destination: affiliateApplyDestinationEmail(),
  };
}

function formatTimestamp(date: Date, timeZone: string): string {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23',
  }).format(date);
}

export function affiliateApplicationEmailText(
  application: AffiliateApplication,
  submittedAt: Date,
  storedId?: string
): string {
  return [
    'New Nutree creator affiliate application',
    '',
    `Submitted (Asia/Saigon): ${formatTimestamp(submittedAt, 'Asia/Saigon')}`,
    `Submitted (UTC): ${formatTimestamp(submittedAt, 'UTC')}`,
    storedId ? `Stored id: ${storedId}` : 'Stored id: (not stored)',
    `Name: ${application.name}`,
    `Email: ${application.email}`,
    `Platform: ${application.platform}`,
    `Channel URL: ${application.channelUrl}`,
    `Market: ${application.market}`,
    `Page locale: ${application.locale}`,
    `UTM source: ${application.utm_source || '(none)'}`,
    `UTM medium: ${application.utm_medium || '(none)'}`,
    `UTM campaign: ${application.utm_campaign || '(none)'}`,
    `UTM content: ${application.utm_content || '(none)'}`,
    `User agent: ${application.userAgent || '(none)'}`,
    `Note: ${application.audienceNote || '(none)'}`,
  ].join('\n');
}

async function postJson(url: string, payload: unknown, headers: Record<string, string>): Promise<boolean> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), DELIVERY_TIMEOUT_MS);
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...headers },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    return response.ok;
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
  }
}

async function storeApplication(
  application: AffiliateApplication
): Promise<{ status: 'skipped' | 'stored' | 'failed'; id?: string }> {
  const base = mealtrackApiUrl();
  const secret = process.env.AFFILIATE_APPLY_INGEST_SECRET?.trim();
  if (!base || !secret) return { status: 'skipped' };

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), DELIVERY_TIMEOUT_MS);
  try {
    const response = await fetch(`${base}/v1/affiliate-applications`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Affiliate-Apply-Token': secret,
      },
      body: JSON.stringify({
        name: application.name,
        email: application.email,
        platform: application.platform,
        channel_url: application.channelUrl,
        market: application.market,
        locale: application.locale,
        note: application.audienceNote,
        utm_source: application.utm_source,
        utm_medium: application.utm_medium,
        utm_campaign: application.utm_campaign,
        utm_content: application.utm_content,
        user_agent: application.userAgent,
      }),
      signal: controller.signal,
    });
    if (!response.ok) return { status: 'failed' };
    const payload = (await response.json()) as { id?: unknown };
    return { status: 'stored', id: typeof payload.id === 'string' ? payload.id : undefined };
  } catch {
    return { status: 'failed' };
  } finally {
    clearTimeout(timer);
  }
}

async function deliverWebhook(application: AffiliateApplication): Promise<'skipped' | 'sent' | 'failed'> {
  const url = webhookUrlFromEnv();
  if (!url) return 'skipped';
  const ok = await postJson(url, applicationLogPayload(application), {});
  return ok ? 'sent' : 'failed';
}

export async function deliverEmail(
  application: AffiliateApplication,
  submittedAt: Date,
  storedId?: string
): Promise<'skipped' | 'sent' | 'failed'> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.AFFILIATE_APPLY_FROM?.trim();
  if (!apiKey || !from) return 'skipped';

  const to = affiliateApplyDestinationEmail();
  const ok = await postJson(
    'https://api.resend.com/emails',
    {
      from,
      to: [to],
      reply_to: application.email,
      subject: `Nutree affiliate application: ${application.platform}`,
      text: affiliateApplicationEmailText(application, submittedAt, storedId),
    },
    { Authorization: `Bearer ${apiKey}` }
  );
  return ok ? 'sent' : 'failed';
}

export async function deliverAffiliateApplication(
  application: AffiliateApplication
): Promise<{ stored: boolean; logged: boolean; emailed: boolean }> {
  let logged = false;
  try {
    console.info(JSON.stringify(applicationLogPayload(application)));
    logged = true;
  } catch {
    logged = false;
  }

  const submittedAt = new Date();
  const stored = await storeApplication(application);
  if (stored.status === 'failed' || stored.status === 'skipped') {
    console.error(
      JSON.stringify({
        ...applicationLogPayload(application),
        event: 'affiliate_application_store_failed',
        store: stored.status,
      })
    );
  }

  const [webhook, email] = await Promise.all([
    deliverWebhook(application),
    deliverEmail(application, submittedAt, stored.id),
  ]);
  if (webhook === 'failed' || email === 'failed') {
    console.error(
      JSON.stringify({
        event: 'affiliate_application_delivery_failed',
        webhook,
        email,
        platform: application.platform,
        locale: application.locale,
        market: application.market,
      })
    );
  }

  return {
    stored: stored.status === 'stored',
    logged,
    emailed: email === 'sent',
  };
}

export async function handleAffiliateApplyRequest(request: Request): Promise<{
  status: number;
  body: Record<string, unknown>;
}> {
  const contentType = request.headers.get('content-type') ?? '';
  if (!contentType.toLowerCase().startsWith('application/json')) {
    return { status: 415, body: { error: 'Send the application as JSON.' } };
  }

  const raw = await request.text();
  if (raw.length > BODY_MAX_BYTES) {
    return { status: 413, body: { error: 'Application is too large.' } };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw) as unknown;
  } catch {
    return { status: 400, body: { error: 'Invalid JSON body.' } };
  }

  const result = parseAffiliateApplication(parsed);
  if (!result.ok) {
    return { status: result.status, body: { error: result.error, field: result.field } };
  }
  if ('honeypot' in result) {
    console.info(JSON.stringify({ event: 'affiliate_application_honeypot' }));
    return { status: 200, body: { ok: true } };
  }

  const application: AffiliateApplication = {
    ...result.application,
    userAgent: clipUserAgent(request.headers.get('user-agent')),
  };
  const delivery = await deliverAffiliateApplication(application);
  // Insert failure still returns success when the log line or the email went out,
  // so a MealTrack outage does not lose the application from the operator's view.
  if (delivery.stored || delivery.logged || delivery.emailed) {
    return { status: 201, body: { ok: true } };
  }
  return { status: 503, body: { error: 'Could not record the application.' } };
}
