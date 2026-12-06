import { NextResponse, type NextRequest } from 'next/server';
import {
  buildBffHeaders,
  getWebFunnelBffConfig,
  hashRedemptionUrl,
  readLeadSessionCookie,
} from '@/lib/web-funnel-bff';

export async function POST(request: NextRequest) {
  const config = getWebFunnelBffConfig();
  if (!config) {
    return NextResponse.json(
      { error: 'Web checkout BFF is not configured on this environment.' },
      { status: 503 }
    );
  }

  const session = readLeadSessionCookie(request);
  if (!session) {
    return NextResponse.json({ error: 'Checkout session expired.' }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body.' }, { status: 400 });
  }

  const appUserId =
    typeof (body as { appUserId?: unknown } | null)?.appUserId === 'string'
      ? (body as { appUserId: string }).appUserId.trim()
      : '';
  const redemptionUrl =
    typeof (body as { redemptionUrl?: unknown } | null)?.redemptionUrl === 'string'
      ? (body as { redemptionUrl: string }).redemptionUrl.trim()
      : '';

  if (!appUserId || !redemptionUrl) {
    return NextResponse.json({ error: 'Missing purchase correlation parameters.' }, { status: 400 });
  }

  const redemptionLinkHash = hashRedemptionUrl(redemptionUrl);

  let upstream: Response;
  try {
    upstream = await fetch(
      `${config.apiUrl}/v1/web-funnel/leads/${encodeURIComponent(session.leadId)}/revenuecat-correlation`,
      {
        method: 'POST',
        headers: buildBffHeaders(config, {
          'X-Lead-Access-Key': session.accessKey,
        }),
        body: JSON.stringify({
          app_user_id: appUserId,
          redemption_link_hash: redemptionLinkHash,
        }),
        cache: 'no-store',
      }
    );
  } catch {
    return NextResponse.json({ error: 'Could not reach activation service.' }, { status: 502 });
  }

  if (!upstream.ok) {
    return NextResponse.json(
      { error: 'Unable to verify purchase activation.' },
      { status: upstream.status >= 500 ? 502 : upstream.status }
    );
  }

  const data = (await upstream.json()) as {
    status?: string;
    access_status?: string;
  };

  return NextResponse.json({
    status: data.status ?? 'payment_verified',
    accessStatus: data.access_status ?? 'pending',
    correlated: true,
  });
}
