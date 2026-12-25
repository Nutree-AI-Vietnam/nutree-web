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

function applicationLogPayload(application: AffiliateApplication) {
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
    destination: affiliateApplyDestinationEmail(),
  };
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

async function deliverWebhook(application: AffiliateApplication): Promise<'skipped' | 'sent' | 'failed'> {
  const url = webhookUrlFromEnv();
  if (!url) return 'skipped';
  const ok = await postJson(url, applicationLogPayload(application), {});
  return ok ? 'sent' : 'failed';
}

async function deliverEmail(application: AffiliateApplication): Promise<'skipped' | 'sent' | 'failed'> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.AFFILIATE_APPLY_FROM?.trim();
  if (!apiKey || !from) return 'skipped';

  const to = affiliateApplyDestinationEmail();
  const text = [
    'New Nutree creator affiliate application',
    '',
    `Name: ${application.name}`,
    `Email: ${application.email}`,
    `Platform: ${application.platform}`,
    `Channel URL: ${application.channelUrl}`,
    `Market: ${application.market}`,
    `Page locale: ${application.locale}`,
    `UTM source: ${application.utm_source || '(none)'}`,
    `UTM medium: ${application.utm_medium || '(none)'}`,
    `UTM campaign: ${application.utm_campaign || '(none)'}`,
    `Note: ${application.audienceNote || '(none)'}`,
  ].join('\n');

  const ok = await postJson(
    'https://api.resend.com/emails',
    {
      from,
      to: [to],
      reply_to: application.email,
      subject: `Nutree affiliate application: ${application.platform}`,
      text,
    },
    { Authorization: `Bearer ${apiKey}` }
  );
  return ok ? 'sent' : 'failed';
}

export async function deliverAffiliateApplication(application: AffiliateApplication): Promise<void> {
  console.info(JSON.stringify(applicationLogPayload(application)));
  const [webhook, email] = await Promise.all([deliverWebhook(application), deliverEmail(application)]);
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

  await deliverAffiliateApplication(result.application);
  return { status: 201, body: { ok: true } };
}
