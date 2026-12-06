import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { CrmListParams, CrmUser } from '../src/types/crm-admin';

process.env.NEXT_PUBLIC_NEON_DATA_API_PROD_URL = 'https://ep-x.apirest.example.neon.tech/neondb/rest/v1/';

const BASE: CrmListParams = {
  q: '',
  statuses: [],
  segments: [],
  platform: 'all',
  sort: 'priority',
  ascending: true,
  limit: 50,
  offset: 0,
};

test('the query filters, sorts with nulls last and pages', async () => {
  const { buildCrmQuery } = await import('../src/lib/crm-data-api');
  const query = buildCrmQuery({
    ...BASE,
    q: '  An*,(x)@Gmail ',
    statuses: ['expired', 'cancelling'],
    segments: ['winback_recent'],
    platform: 'ios',
    sort: 'expires_at',
    ascending: false,
    offset: 100,
  });
  assert.equal(query.get('email'), 'ilike.*anx@gmail*');
  assert.equal(query.get('crm_status'), 'in.(expired,cancelling)');
  assert.equal(query.get('segment'), 'in.(winback_recent)');
  assert.equal(query.get('platform'), 'eq.ios');
  assert.equal(query.get('order'), 'expires_at.desc.nullslast,user_id.asc');
  assert.equal(query.get('limit'), '50');
  assert.equal(query.get('offset'), '100');
});

test('no filter means no filter parameter', async () => {
  const { buildCrmQuery } = await import('../src/lib/crm-data-api');
  const query = buildCrmQuery(BASE);
  assert.deepEqual([...query.keys()].sort(), ['limit', 'offset', 'order', 'select']);
  assert.equal(query.get('order'), 'priority.asc.nullslast,last_accessed.desc.nullslast,user_id.asc');
});

test('the page sends the Firebase token and reads the total from Content-Range', async () => {
  const { fetchCrmUsers } = await import('../src/lib/crm-data-api');
  const realFetch = globalThis.fetch;
  let seen: { url: string; headers: Record<string, string> } | null = null;
  globalThis.fetch = (async (url: string, init: RequestInit = {}) => {
    seen = { url, headers: init.headers as Record<string, string> };
    return new Response('[]', { status: 200, headers: { 'Content-Range': '*/1234' } });
  }) as typeof fetch;
  try {
    const result = await fetchCrmUsers(BASE, 'firebase-id-token', 'prod');
    assert.equal(result.total, 1234);
    assert.ok(seen);
    const call = seen as { url: string; headers: Record<string, string> };
    assert.ok(call.url.startsWith('https://ep-x.apirest.example.neon.tech/neondb/rest/v1/crm_users?'));
    assert.equal(call.headers.Authorization, 'Bearer firebase-id-token');
    assert.equal(call.headers.Prefer, 'count=exact');
  } finally {
    globalThis.fetch = realFetch;
  }
});

test('a missing crm_admin claim gets an actionable message', async () => {
  const { fetchCrmUsers } = await import('../src/lib/crm-data-api');
  const realFetch = globalThis.fetch;
  globalThis.fetch = (async () =>
    new Response(JSON.stringify({ code: '42501', message: 'permission denied for view crm_users' }), {
      status: 403,
    })) as typeof fetch;
  try {
    await assert.rejects(fetchCrmUsers(BASE, 't', 'prod'), /crm_admin/);
  } finally {
    globalThis.fetch = realFetch;
  }
});

test('an unconfigured environment fails before any request', async () => {
  const { fetchCrmUsers } = await import('../src/lib/crm-data-api');
  await assert.rejects(fetchCrmUsers(BASE, 't', 'sit'), /NEXT_PUBLIC_NEON_DATA_API_SIT_URL/);
});

test('counts fold per status and per segment', async () => {
  const { foldCounts } = await import('../src/lib/crm-data-api');
  const counts = foldCounts([
    { crm_status: 'expired', segment: 'winback_recent', count: 3 },
    { crm_status: 'expired', segment: 'winback_cold', count: 5 },
    { crm_status: 'free', segment: 'convert_new', count: 2 },
  ]);
  assert.deepEqual(counts.byStatus, { expired: 8, free: 2 });
  assert.deepEqual(counts.bySegment, { winback_recent: 3, winback_cold: 5, convert_new: 2 });
  assert.equal(counts.total, 10);
});

test('CSV quotes commas and neutralises spreadsheet formulas', async () => {
  const { crmUsersToCsv } = await import('../src/lib/crm-data-api');
  const row = {
    email: 'a@example.com',
    display_name: '=HYPERLINK("x"), Inc',
    crm_status: 'free',
    segment: 'convert_new',
    meals_30d: 4,
  } as unknown as CrmUser;
  const csv = crmUsersToCsv([row]);
  const [header, line] = csv.replace('﻿', '').split('\r\n');
  assert.ok(header.startsWith('email,display_name,crm_status'));
  assert.ok(line.startsWith('a@example.com,"\'=HYPERLINK(""x""), Inc",free,convert_new'));
});
