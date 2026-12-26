#!/usr/bin/env node
/**
 * Zero-dependency Google Search Console + GA4 read-only SEO report script.
 *
 * Usage:
 *   node scripts/seo-report.mjs [--days 28] [--site sc-domain:nutreeai.com] [--ga4 123456789]
 *
 * Credentials:
 *   Reads JSON service account key from SEO_SERVICE_ACCOUNT_PATH or
 *   ~/.config/nutree-seo/service-account.json. Never commit key files to git.
 */
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const DEFAULT_KEY_PATH = path.join(os.homedir(), '.config', 'nutree-seo', 'service-account.json');

function parseArgs(argv) {
  const args = { days: 28, site: process.env.GSC_SITE_URL || '', ga4: process.env.GA4_PROPERTY_ID || '' };
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i] === '--days' && argv[i + 1]) args.days = Number(argv[++i]);
    else if (argv[i] === '--site' && argv[i + 1]) args.site = argv[++i];
    else if (argv[i] === '--ga4' && argv[i + 1]) args.ga4 = argv[++i];
  }
  return args;
}

function base64url(input) {
  return Buffer.from(input).toString('base64').replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');
}

async function getAccessToken(creds, scopes) {
  const now = Math.floor(Date.now() / 1000);
  const header = base64url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const claim = base64url(
    JSON.stringify({
      iss: creds.client_email,
      scope: scopes.join(' '),
      aud: creds.token_uri,
      exp: now + 3600,
      iat: now,
    }),
  );
  const signer = crypto.createSign('RSA-SHA256');
  signer.update(`${header}.${claim}`);
  const signature = base64url(signer.sign(creds.private_key));
  const assertion = `${header}.${claim}.${signature}`;

  const res = await fetch(creds.token_uri, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion,
    }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(`OAuth token error (${res.status}): ${JSON.stringify(data)}`);
  return data.access_token;
}

async function apiFetch(url, token, options = {}) {
  const res = await fetch(url, {
    ...options,
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
  });
  const text = await res.text();
  let json;
  try {
    json = JSON.parse(text);
  } catch {
    json = { raw: text };
  }
  return { ok: res.ok, status: res.status, data: json };
}

function formatDate(date) {
  return date.toISOString().slice(0, 10);
}

function dateRange(days) {
  // GSC typically lags 2 days behind today
  const end = new Date();
  end.setDate(end.getDate() - 2);
  const start = new Date(end);
  start.setDate(start.getDate() - days + 1);
  return { startDate: formatDate(start), endDate: formatDate(end) };
}

async function runGsc(token, siteArg, days) {
  const sitesRes = await apiFetch('https://www.googleapis.com/webmasters/v3/sites', token);
  if (!sitesRes.ok) {
    console.log(`\n[GSC] Could not list sites (${sitesRes.status}):`, JSON.stringify(sitesRes.data?.error?.message || sitesRes.data));
    return;
  }
  const sites = sitesRes.data.siteEntry || [];
  if (sites.length === 0) {
    console.log('\n[GSC] No properties accessible by this service account.');
    return;
  }

  console.log('\n=== Google Search Console ===');
  console.log('Accessible properties:', sites.map((s) => `${s.siteUrl} (${s.permissionLevel})`).join(', '));

  const siteUrl = siteArg || sites.find((s) => s.siteUrl.includes('nutreeai.com'))?.siteUrl || sites[0].siteUrl;
  const { startDate, endDate } = dateRange(days);
  console.log(`Property: ${siteUrl} | Range: ${startDate} → ${endDate} (${days}d)`);

  const queryGsc = async (dimensions, rowLimit = 250) => {
    const endpoint = `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(siteUrl)}/searchAnalytics/query`;
    const res = await apiFetch(endpoint, token, {
      method: 'POST',
      body: JSON.stringify({ startDate, endDate, dimensions, rowLimit }),
    });
    if (!res.ok) throw new Error(`GSC query failed (${res.status}): ${JSON.stringify(res.data)}`);
    return res.data.rows || [];
  };

  const [totalsRows, queryRows, pageRows] = await Promise.all([
    queryGsc([], 1),
    queryGsc(['query'], 500),
    queryGsc(['page'], 500),
  ]);

  if (totalsRows[0]) {
    const t = totalsRows[0];
    console.log(
      `Totals: ${t.clicks} clicks | ${t.impressions} impressions | ${(t.ctr * 100).toFixed(2)}% CTR | avg pos ${t.position.toFixed(1)}`,
    );
  } else {
    console.log('Totals: 0 clicks / 0 impressions in this date range.');
  }

  console.log('\nTop 20 Queries (by clicks, then impressions):');
  const sortedQueries = [...queryRows].sort((a, b) => b.clicks - a.clicks || b.impressions - a.impressions);
  for (const r of sortedQueries.slice(0, 20)) {
    console.log(
      `  ${String(r.clicks).padStart(5)} clk | ${String(r.impressions).padStart(6)} imp | ${(r.ctr * 100).toFixed(1).padStart(5)}% | pos ${r.position.toFixed(1).padStart(5)} | ${r.keys[0]}`,
    );
  }

  console.log('\nTop 20 Pages (by clicks, then impressions):');
  const sortedPages = [...pageRows].sort((a, b) => b.clicks - a.clicks || b.impressions - a.impressions);
  for (const r of sortedPages.slice(0, 20)) {
    const shortUrl = r.keys[0].replace(/^https?:\/\/[^/]+/, '') || '/';
    console.log(
      `  ${String(r.clicks).padStart(5)} clk | ${String(r.impressions).padStart(6)} imp | ${(r.ctr * 100).toFixed(1).padStart(5)}% | pos ${r.position.toFixed(1).padStart(5)} | ${shortUrl}`,
    );
  }

  const strikingDistance = queryRows
    .filter((r) => r.position >= 4 && r.position <= 20 && r.impressions >= 20)
    .sort((a, b) => b.impressions - a.impressions)
    .slice(0, 15);
  console.log('\nStriking Distance Queries (pos 4–20, >= 20 imp):');
  if (strikingDistance.length === 0) console.log('  (none yet)');
  for (const r of strikingDistance) {
    console.log(
      `  ${String(r.impressions).padStart(6)} imp | ${String(r.clicks).padStart(4)} clk | ${(r.ctr * 100).toFixed(1).padStart(5)}% | pos ${r.position.toFixed(1).padStart(5)} | ${r.keys[0]}`,
    );
  }

  const lowCtrPages = pageRows
    .filter((r) => r.position <= 12 && r.impressions >= 30 && r.ctr < 0.03)
    .sort((a, b) => b.impressions - a.impressions)
    .slice(0, 15);
  console.log('\nLow-CTR Pages (pos <= 12, >= 30 imp, CTR < 3%):');
  if (lowCtrPages.length === 0) console.log('  (none yet)');
  for (const r of lowCtrPages) {
    const shortUrl = r.keys[0].replace(/^https?:\/\/[^/]+/, '') || '/';
    console.log(
      `  ${String(r.impressions).padStart(6)} imp | ${String(r.clicks).padStart(4)} clk | ${(r.ctr * 100).toFixed(1).padStart(5)}% | pos ${r.position.toFixed(1).padStart(5)} | ${shortUrl}`,
    );
  }
}

async function runGa4(token, ga4Arg, days) {
  console.log('\n=== Google Analytics 4 (GA4) ===');
  let propertyId = ga4Arg;

  if (!propertyId) {
    const adminRes = await apiFetch('https://analyticsadmin.googleapis.com/v1beta/accountSummaries', token);
    if (adminRes.ok && adminRes.data.accountSummaries?.length) {
      const props = adminRes.data.accountSummaries.flatMap((a) => a.propertySummaries || []);
      if (props.length > 0) {
        console.log('Discovered GA4 properties:', props.map((p) => `${p.displayName} (${p.property})`).join(', '));
        propertyId = props[0].property.replace(/^properties\//, '');
      }
    } else {
      console.log(
        '[GA4] Pass --ga4 <PROPERTY_ID> (or enable Google Analytics Admin API for auto-discovery).',
        adminRes.ok ? '' : `(${adminRes.status}: ${adminRes.data?.error?.message || ''})`,
      );
      return;
    }
  }

  if (!propertyId) {
    console.log('[GA4] No GA4 property found.');
    return;
  }

  const endpoint = `https://analyticsdata.googleapis.com/v1beta/properties/${propertyId}:runReport`;
  const [channelRes, landingRes] = await Promise.all([
    apiFetch(endpoint, token, {
      method: 'POST',
      body: JSON.stringify({
        dateRanges: [{ startDate: `${days}daysAgo`, endDate: 'today' }],
        dimensions: [{ name: 'sessionDefaultChannelGroup' }],
        metrics: [{ name: 'sessions' }, { name: 'activeUsers' }, { name: 'engagedSessions' }],
        orderBys: [{ metric: { metricName: 'sessions' }, desc: true }],
        limit: 10,
      }),
    }),
    apiFetch(endpoint, token, {
      method: 'POST',
      body: JSON.stringify({
        dateRanges: [{ startDate: `${days}daysAgo`, endDate: 'today' }],
        dimensions: [{ name: 'landingPagePlusQueryString' }],
        dimensionFilter: {
          filter: {
            fieldName: 'sessionDefaultChannelGroup',
            stringFilter: { matchType: 'EXACT', value: 'Organic Search' },
          },
        },
        metrics: [{ name: 'sessions' }, { name: 'activeUsers' }, { name: 'engagementRate' }],
        orderBys: [{ metric: { metricName: 'sessions' }, desc: true }],
        limit: 20,
      }),
    }),
  ]);

  if (!channelRes.ok) {
    console.log(`[GA4] Query failed (${channelRes.status}):`, channelRes.data?.error?.message || channelRes.data);
    return;
  }

  console.log(`Property: ${propertyId} | Range: last ${days} days`);
  console.log('\nTraffic by Channel:');
  for (const r of channelRes.data.rows || []) {
    const ch = r.dimensionValues[0].value;
    const [sessions, users, engaged] = r.metricValues.map((m) => m.value);
    console.log(`  ${ch.padEnd(22)} | ${String(sessions).padStart(6)} sessions | ${String(users).padStart(6)} users | ${String(engaged).padStart(6)} engaged`);
  }

  console.log('\nTop 20 Organic Search Landing Pages:');
  for (const r of landingRes.data?.rows || []) {
    const page = r.dimensionValues[0].value;
    const [sessions, users, engRate] = r.metricValues.map((m) => m.value);
    console.log(
      `  ${String(sessions).padStart(5)} sess | ${String(users).padStart(5)} users | ${(Number(engRate) * 100).toFixed(1).padStart(5)}% eng | ${page}`,
    );
  }
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const keyPath = process.env.SEO_SERVICE_ACCOUNT_PATH || DEFAULT_KEY_PATH;
  if (!fs.existsSync(keyPath)) {
    console.error(`Service account key not found at ${keyPath}. Set SEO_SERVICE_ACCOUNT_PATH.`);
    process.exit(1);
  }
  const creds = JSON.parse(fs.readFileSync(keyPath, 'utf8'));
  const token = await getAccessToken(creds, [
    'https://www.googleapis.com/auth/webmasters.readonly',
    'https://www.googleapis.com/auth/analytics.readonly',
  ]);

  await runGsc(token, args.site, args.days);
  await runGa4(token, args.ga4, args.days);
}

main().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});
