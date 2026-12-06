import { createHash, randomBytes, randomUUID } from 'node:crypto';
import type { NextRequest, NextResponse } from 'next/server';

export const WEB_FUNNEL_LEAD_COOKIE = 'nutree-wf-lead';
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export interface WebFunnelBffConfig {
  apiUrl: string;
  sharedSecret: string;
  origin?: string;
}

export interface LeadSessionCookie {
  leadId: string;
  accessKey: string;
}

export function getWebFunnelBffConfig(): WebFunnelBffConfig | null {
  const apiUrl = (
    process.env.WEB_FUNNEL_API_URL ??
    process.env.MEALTRACK_API_URL ??
    process.env.MEALTRACK_PROD_API_URL ??
    ''
  )
    .trim()
    .replace(/\/$/, '');
  const sharedSecret = (process.env.WEB_FUNNEL_BFF_SHARED_SECRET ?? '').trim();
  const origin = (process.env.WEB_FUNNEL_BFF_ORIGIN ?? '').trim() || undefined;

  if (!apiUrl || !sharedSecret) return null;
  return { apiUrl, sharedSecret, origin };
}

export function normalizeEmail(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  const trimmed = raw.trim().toLowerCase();
  if (!trimmed || trimmed.length > 254 || !EMAIL_PATTERN.test(trimmed)) return null;
  return trimmed;
}

export function generateLeadCredentials(): { requestId: string; accessKey: string } {
  return {
    requestId: randomUUID(),
    accessKey: randomBytes(32).toString('base64url'),
  };
}

export function hashRedemptionUrl(redemptionUrl: string): string {
  return createHash('sha256').update(redemptionUrl.trim()).digest('hex');
}

export function setLeadSessionCookie(response: NextResponse, session: LeadSessionCookie): void {
  const encoded = Buffer.from(JSON.stringify(session), 'utf8').toString('base64url');
  response.cookies.set(WEB_FUNNEL_LEAD_COOKIE, encoded, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/api/web-funnel',
    maxAge: 60 * 60,
  });
}

export function readLeadSessionCookie(request: NextRequest): LeadSessionCookie | null {
  const raw = request.cookies.get(WEB_FUNNEL_LEAD_COOKIE)?.value;
  if (!raw) return null;
  try {
    const parsed = JSON.parse(Buffer.from(raw, 'base64url').toString('utf8')) as Partial<LeadSessionCookie>;
    if (
      typeof parsed.leadId === 'string' &&
      parsed.leadId.length > 0 &&
      typeof parsed.accessKey === 'string' &&
      parsed.accessKey.length >= 32
    ) {
      return { leadId: parsed.leadId, accessKey: parsed.accessKey };
    }
    return null;
  } catch {
    return null;
  }
}

export function buildBffHeaders(
  config: WebFunnelBffConfig,
  extra: Record<string, string>
): Record<string, string> {
  return {
    'Content-Type': 'application/json',
    'X-Web-Funnel-BFF-Token': config.sharedSecret,
    ...(config.origin ? { Origin: config.origin } : {}),
    ...extra,
  };
}
