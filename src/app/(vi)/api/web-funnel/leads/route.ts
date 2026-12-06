import { NextResponse, type NextRequest } from 'next/server';
import {
  buildBffHeaders,
  generateLeadCredentials,
  getWebFunnelBffConfig,
  normalizeEmail,
  setLeadSessionCookie,
} from '@/lib/web-funnel-bff';

export async function POST(request: NextRequest) {
  const config = getWebFunnelBffConfig();
  if (!config) {
    return NextResponse.json(
      { error: 'Web checkout BFF is not configured on this environment.' },
      { status: 503 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body.' }, { status: 400 });
  }

  const email = normalizeEmail((body as { email?: unknown } | null)?.email);
  if (!email) {
    return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
  }

  const { requestId, accessKey } = generateLeadCredentials();

  let upstream: Response;
  try {
    upstream = await fetch(`${config.apiUrl}/v1/web-funnel/leads`, {
      method: 'POST',
      headers: buildBffHeaders(config, {
        'X-Lead-Access-Key': accessKey,
        'X-Request-ID': requestId,
      }),
      body: JSON.stringify({ email, payload: null }),
      cache: 'no-store',
    });
  } catch {
    return NextResponse.json({ error: 'Could not reach checkout service.' }, { status: 502 });
  }

  if (!upstream.ok) {
    return NextResponse.json(
      { error: 'Unable to initialize checkout session.' },
      { status: upstream.status >= 500 ? 502 : upstream.status }
    );
  }

  const data = (await upstream.json()) as {
    lead_id?: string;
    masked_email?: string;
    status?: string;
  };

  if (!data.lead_id) {
    return NextResponse.json({ error: 'Invalid response from checkout service.' }, { status: 502 });
  }

  const response = NextResponse.json(
    {
      leadId: data.lead_id,
      maskedEmail: data.masked_email ?? email,
      status: data.status ?? 'draft',
    },
    { status: 201 }
  );
  setLeadSessionCookie(response, { leadId: data.lead_id, accessKey });
  return response;
}
