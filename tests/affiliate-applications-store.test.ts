import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import sitemap from '../src/app/sitemap';
import { POST } from '../src/app/api/affiliate-apply/route';
import {
  affiliateApplicationEmailText,
  deliverEmail,
} from '../src/lib/affiliate-apply';
import type { AffiliateApplication } from '../src/lib/affiliate-apply-validation';

// The admin client reads this when it loads, so set it before importing it.
process.env.NEXT_PUBLIC_MEALTRACK_ADMIN_USE_PROXY = 'true';

const VALID = {
  name: 'Lan Nguyen',
  email: 'lan@example.com',
  platform: 'threads',
  channelUrl: 'https://www.threads.net/@lan',
  audienceNote: 'Chạy bộ',
  market: 'vi',
  locale: 'vi',
  utm_source: 'outreach_email',
  utm_content: 'lan-creator',
};

const APPLICATION: AffiliateApplication = {
  name: 'Lan Nguyen',
  email: 'lan@example.com',
  platform: 'threads',
  channelUrl: 'https://www.threads.net/@lan',
  audienceNote: 'Chạy bộ',
  market: 'vi',
  locale: 'vi',
  utm_source: 'outreach_email',
  utm_content: 'lan-creator',
  userAgent: 'Mozilla/5.0',
};

function jsonRequest(body: unknown, userAgent = 'NutreeTest/1.0') {
  return new Request('https://nutreeai.com/api/affiliate-apply', {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'user-agent': userAgent },
    body: JSON.stringify(body),
  });
}

test('a valid application is inserted into MealTrack and a honeypot is not stored', async () => {
  const previous = {
    url: process.env.MEALTRACK_PROD_API_URL,
    secret: process.env.AFFILIATE_APPLY_INGEST_SECRET,
  };
  process.env.MEALTRACK_PROD_API_URL = 'https://mealtrack.example';
  process.env.AFFILIATE_APPLY_INGEST_SECRET = 'ingest-secret';

  const calls: { url: string; headers: Record<string, string>; body: string }[] = [];
  const realFetch = globalThis.fetch;
  globalThis.fetch = (async (url: string, init: RequestInit = {}) => {
    calls.push({
      url: String(url),
      headers: init.headers as Record<string, string>,
      body: String(init.body ?? ''),
    });
    return new Response(JSON.stringify({ id: 'app-1', status: 'new' }), {
      status: 201,
      headers: { 'Content-Type': 'application/json' },
    });
  }) as typeof fetch;

  try {
    const created = await POST(jsonRequest(VALID));
    assert.equal(created.status, 201);
    const insert = calls.find((call) => call.url === 'https://mealtrack.example/v1/affiliate-applications');
    assert.ok(insert);
    assert.equal(insert.headers['X-Affiliate-Apply-Token'], 'ingest-secret');
    const payload = JSON.parse(insert.body) as Record<string, string>;
    assert.equal(payload.email, 'lan@example.com');
    assert.equal(payload.utm_content, 'lan-creator');
    assert.equal(payload.user_agent, 'NutreeTest/1.0');

    calls.length = 0;
    const honeypot = await POST(jsonRequest({ ...VALID, company: 'Spam LLC' }));
    assert.equal(honeypot.status, 200);
    assert.equal(calls.length, 0);
  } finally {
    globalThis.fetch = realFetch;
    process.env.MEALTRACK_PROD_API_URL = previous.url;
    process.env.AFFILIATE_APPLY_INGEST_SECRET = previous.secret;
  }
});

test('insert failure still logs the application and returns success', async () => {
  const previous = {
    url: process.env.MEALTRACK_PROD_API_URL,
    secret: process.env.AFFILIATE_APPLY_INGEST_SECRET,
  };
  process.env.MEALTRACK_PROD_API_URL = 'https://mealtrack.example';
  process.env.AFFILIATE_APPLY_INGEST_SECRET = 'ingest-secret';

  const logs: string[] = [];
  const originalInfo = console.info;
  const originalError = console.error;
  console.info = (message?: unknown) => {
    logs.push(String(message));
  };
  console.error = () => undefined;

  const realFetch = globalThis.fetch;
  globalThis.fetch = (async () => new Response('nope', { status: 500 })) as typeof fetch;

  try {
    const created = await POST(jsonRequest(VALID));
    assert.equal(created.status, 201);
    const logged = logs.find((line) => line.includes('"event":"affiliate_application"'));
    assert.ok(logged);
    assert.equal(logged.includes('lan@example.com'), true);
    assert.equal(logged.includes('"utm_content":"lan-creator"'), true);
  } finally {
    globalThis.fetch = realFetch;
    console.info = originalInfo;
    console.error = originalError;
    process.env.MEALTRACK_PROD_API_URL = previous.url;
    process.env.AFFILIATE_APPLY_INGEST_SECRET = previous.secret;
  }
});

test('the notification email is plain text with every field and both timestamps', async () => {
  const submittedAt = new Date('2026-12-25T04:00:00.000Z');
  const text = affiliateApplicationEmailText(APPLICATION, submittedAt, 'app-1');
  assert.equal(text.includes('<'), false);
  assert.match(text, /Submitted \(Asia\/Saigon\):/);
  assert.match(text, /Submitted \(UTC\):/);
  assert.match(text, /lan@example.com/);
  assert.match(text, /utm_content|UTM content: lan-creator/);
  assert.match(text, /Stored id: app-1/);
  assert.match(text, /Mozilla\/5.0/);

  const previous = {
    key: process.env.RESEND_API_KEY,
    from: process.env.AFFILIATE_APPLY_FROM,
    to: process.env.AFFILIATE_APPLY_TO,
  };
  process.env.RESEND_API_KEY = 're_test';
  process.env.AFFILIATE_APPLY_FROM = 'Nutree <noreply@nutreeai.com>';
  process.env.AFFILIATE_APPLY_TO = 'alex.nguyen@nutreeai.com';

  let captured: { url: string; body: Record<string, unknown> } | undefined;
  const realFetch = globalThis.fetch;
  globalThis.fetch = (async (url: string, init: RequestInit = {}) => {
    captured = { url: String(url), body: JSON.parse(String(init.body)) as Record<string, unknown> };
    return new Response('{}', { status: 200 });
  }) as typeof fetch;

  try {
    const result = await deliverEmail(APPLICATION, submittedAt, 'app-1');
    assert.equal(result, 'sent');
    assert.ok(captured);
    assert.equal(captured.url, 'https://api.resend.com/emails');
    assert.deepEqual(captured.body.to, ['alex.nguyen@nutreeai.com']);
    assert.equal(typeof captured.body.text, 'string');
    assert.equal(String(captured.body.text).includes('lan-creator'), true);
    assert.equal('html' in captured.body, false);
  } finally {
    globalThis.fetch = realFetch;
    process.env.RESEND_API_KEY = previous.key;
    process.env.AFFILIATE_APPLY_FROM = previous.from;
    process.env.AFFILIATE_APPLY_TO = previous.to;
  }
});

test('the admin applications page is noindex, guarded, and absent from the sitemap', async () => {
  const page = readFileSync(
    new URL('../src/app/(vi)/admin/affiliate-applications/page.tsx', import.meta.url),
    'utf8'
  );
  assert.match(page, /robots:\s*\{\s*index:\s*false,\s*follow:\s*false,/);
  const entries = sitemap();
  assert.equal(
    entries.some((item) => new URL(item.url).pathname === '/admin/affiliate-applications'),
    false
  );

  const layout = readFileSync(new URL('../src/app/(vi)/admin/layout.tsx', import.meta.url), 'utf8');
  const frame = readFileSync(new URL('../src/components/admin/AdminFrame.tsx', import.meta.url), 'utf8');
  const client = readFileSync(
    new URL('../src/app/(vi)/admin/affiliate-applications/admin-affiliate-applications-page-client.tsx', import.meta.url),
    'utf8'
  );
  assert.match(layout, /AdminFrame/);
  assert.match(frame, /AdminLoginPanel/);
  assert.match(frame, /\/admin\/affiliate-applications/);
  assert.match(client, /useAdminSession/);
  assert.match(client, /AdminPageShell/);

  const calls: { url: string; headers: Record<string, string> }[] = [];
  const realFetch = globalThis.fetch;
  globalThis.fetch = (async (url: string, init: RequestInit = {}) => {
    calls.push({ url: String(url), headers: init.headers as Record<string, string> });
    return new Response(JSON.stringify({ items: [], total: 0, limit: 50, offset: 0 }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  }) as typeof fetch;
  try {
    const api = await import('../src/lib/affiliate-application-admin-api');
    await api.fetchAffiliateApplications(
      { limit: 50, offset: 0, market: 'vi', utmSource: 'outreach_email' },
      'id-token',
      'prod'
    );
    assert.equal(
      calls[0]?.url,
      '/api/mealtrack-admin/affiliate-applications?limit=50&offset=0&market=vi&utm_source=outreach_email'
    );
    assert.equal(calls[0]?.headers.Authorization, 'Bearer id-token');
  } finally {
    globalThis.fetch = realFetch;
  }

  const { affiliateApplicationsCsv } = await import('../src/lib/affiliate-application-admin-api');
  const csv = affiliateApplicationsCsv([
    {
      id: 'app-1',
      created_at: '2026-12-25T04:00:00Z',
      name: 'Lan, Nguyen',
      email: 'lan@example.com',
      platform: 'threads',
      channel_url: 'https://www.threads.net/@lan',
      market: 'vi',
      locale: 'vi',
      note: 'note',
      utm_source: 'outreach_email',
      utm_medium: null,
      utm_campaign: null,
      utm_content: 'lan-creator',
      user_agent: null,
      status: 'new',
    },
  ]);
  assert.match(csv, /"Lan, Nguyen"/);
  assert.match(csv, /lan-creator/);
});

test('CSV export prefixes formula-leading cells and leaves normal values unchanged', async () => {
  const { affiliateApplicationsCsv } = await import('../src/lib/affiliate-application-admin-api');
  const csv = affiliateApplicationsCsv([
    {
      id: 'app-2',
      created_at: '2026-12-25T04:00:00Z',
      name: '=1+1',
      email: 'lan@example.com',
      platform: 'threads',
      channel_url: 'https://www.threads.net/@lan',
      market: 'vi',
      locale: 'vi',
      note: '+cmd',
      utm_source: '-2+3',
      utm_medium: '@SUM(A1)',
      utm_campaign: '\t=1+1',
      utm_content: '\r=1+1',
      user_agent: 'Mozilla/5.0',
      status: 'new',
    },
    {
      id: 'app-3',
      created_at: '2026-12-25T04:00:00Z',
      name: 'Lan Nguyen',
      email: 'lan@example.com',
      platform: 'threads',
      channel_url: 'https://www.threads.net/@lan',
      market: 'vi',
      locale: 'vi',
      note: 'Runs 5k',
      utm_source: 'outreach_email',
      utm_medium: 'email',
      utm_campaign: 'spring',
      utm_content: 'lan-creator',
      user_agent: null,
      status: 'new',
    },
  ]);

  assert.match(csv, /'=1\+1/);
  assert.match(csv, /'\+cmd/);
  assert.match(csv, /'-2\+3/);
  assert.match(csv, /'@SUM\(A1\)/);
  assert.match(csv, /'\t=1\+1/);
  assert.match(csv, /"'\r=1\+1"/);
  assert.match(csv, /Lan Nguyen/);
  assert.match(csv, /https:\/\/www\.threads\.net\/@lan/);
  assert.match(csv, /lan@example.com/);
  assert.match(csv, /Runs 5k/);
  assert.match(csv, /outreach_email/);
  assert.equal(csv.includes(',=1+1,'), false);
  assert.equal(csv.includes(',+cmd,'), false);
  assert.equal(csv.includes(',-2+3,'), false);
  assert.equal(csv.includes(',@SUM(A1),'), false);
});
