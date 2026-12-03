#!/usr/bin/env node
// Reads Google Search Console through Google's own API with a service account, so the daily SEO job
// does not depend on a metered connector. No dependencies; needs Node 20 or newer.
//
// Key: the service account's JSON key, base64-encoded, in the GSC_SA_KEY_B64 environment variable.
// The key is never printed. The account needs to be a user of the property in Search Console.
//
//   node scripts/gsc.mjs sites
//   node scripts/gsc.mjs sitemaps
//   node scripts/gsc.mjs analytics --days 7 --dimensions page [--row-limit 500] [--filter page:contains:/ja/]
//   node scripts/gsc.mjs analytics --start 2026-11-01 --end 2026-11-28 --dimensions query,page
//   node scripts/gsc.mjs inspect https://nutreeai.com/blog/pho-bo-bao-nhieu-calo [more urls]
//   node scripts/gsc.mjs submit-sitemap [https://nutreeai.com/sitemap.xml]
//
// --site picks the property (default sc-domain:nutreeai.com, or GSC_SITE). Output is JSON on stdout.
import { createSign } from 'node:crypto';

// The Domain property: every host and protocol of nutreeai.com, and the one earlier run-log numbers
// came from. The service account is also a user of the URL-prefix property https://nutreeai.com/;
// pass --site https://nutreeai.com/ (or set GSC_SITE) to read that one instead.
const DEFAULT_SITE = process.env.GSC_SITE || 'sc-domain:nutreeai.com';
const READ_SCOPE = 'https://www.googleapis.com/auth/webmasters.readonly';
// Only submit-sitemap asks for the write scope.
const WRITE_SCOPE = 'https://www.googleapis.com/auth/webmasters';

function fail(message) {
  console.error(`gsc: ${message}`);
  process.exit(1);
}

function readKey() {
  const encoded = process.env.GSC_SA_KEY_B64;
  if (!encoded) fail('GSC_SA_KEY_B64 is not set');
  try {
    const key = JSON.parse(Buffer.from(encoded, 'base64').toString('utf8'));
    if (!key.client_email || !key.private_key) throw new Error('missing fields');
    return key;
  } catch {
    fail('GSC_SA_KEY_B64 is not a base64-encoded service account key');
  }
}

const base64url = (value) => Buffer.from(value).toString('base64url');

async function accessToken(key, scope = READ_SCOPE) {
  const now = Math.floor(Date.now() / 1000);
  const header = base64url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const claims = base64url(
    JSON.stringify({ iss: key.client_email, scope, aud: 'https://oauth2.googleapis.com/token', iat: now, exp: now + 600 })
  );
  const signature = createSign('RSA-SHA256').update(`${header}.${claims}`).sign(key.private_key).toString('base64url');
  const response = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion: `${header}.${claims}.${signature}`,
    }),
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok || !body.access_token) fail(`token request failed: ${response.status} ${body.error ?? ''} ${body.error_description ?? ''}`);
  return body.access_token;
}

async function call(token, url, body, method = body ? 'POST' : 'GET') {
  const response = await fetch(url, {
    method,
    headers: { authorization: `Bearer ${token}`, ...(body && { 'content-type': 'application/json' }) },
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await response.text();
  let json;
  try {
    json = text ? JSON.parse(text) : {};
  } catch {
    json = { raw: text.slice(0, 500) };
  }
  if (!response.ok) fail(`${response.status} from ${new URL(url).pathname}: ${json.error?.message ?? text.slice(0, 300)}`);
  return json;
}

function parseArgs(argv) {
  const options = {};
  const positional = [];
  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    if (arg.startsWith('--')) {
      const name = arg.slice(2);
      const value = argv[index + 1];
      if (value === undefined || value.startsWith('--')) fail(`--${name} needs a value`);
      (options[name] ??= []).push(value);
      index += 1;
    } else positional.push(arg);
  }
  return { options, positional };
}

const isoDate = (date) => date.toISOString().slice(0, 10);

/** Search Console data lags about two days, so a --days window ends three days ago. */
function dateRange(options) {
  if (options.start || options.end) {
    if (!options.start || !options.end) fail('--start and --end go together');
    return { startDate: options.start[0], endDate: options.end[0] };
  }
  const days = Number(options.days?.[0] ?? 7);
  if (!Number.isInteger(days) || days < 1) fail('--days must be a positive whole number');
  const end = new Date(Date.now() - 3 * 86400000);
  const start = new Date(end.getTime() - (days - 1) * 86400000);
  return { startDate: isoDate(start), endDate: isoDate(end) };
}

function filters(options) {
  if (!options.filter) return undefined;
  return [
    {
      filters: options.filter.map((spec) => {
        const [dimension, operator, ...rest] = spec.split(':');
        if (!dimension || !operator || rest.length === 0) fail(`bad --filter "${spec}", use dimension:operator:expression`);
        return { dimension, operator, expression: rest.join(':') };
      }),
    },
  ];
}

const [command, ...rest] = process.argv.slice(2);
if (!command || command === '--help') {
  console.error('usage: node scripts/gsc.mjs sites | sitemaps | submit-sitemap | analytics [--days N] [--dimensions a,b] | inspect <url>...');
  process.exit(command ? 0 : 1);
}
const { options, positional } = parseArgs(rest);
const site = options.site?.[0] ?? DEFAULT_SITE;
const sitePath = `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(site)}`;
const token = await accessToken(readKey(), command === 'submit-sitemap' ? WRITE_SCOPE : READ_SCOPE);
let result;

if (command === 'sites') {
  result = await call(token, 'https://www.googleapis.com/webmasters/v3/sites');
} else if (command === 'sitemaps') {
  result = await call(token, `${sitePath}/sitemaps`);
} else if (command === 'analytics') {
  const range = dateRange(options);
  const dimensions = (options.dimensions?.[0] ?? 'page').split(',').filter(Boolean);
  const data = await call(token, `${sitePath}/searchAnalytics/query`, {
    ...range,
    dimensions,
    rowLimit: Number(options['row-limit']?.[0] ?? 500),
    dimensionFilterGroups: filters(options),
  });
  result = { site, ...range, dimensions, rows: data.rows ?? [] };
} else if (command === 'inspect') {
  if (positional.length === 0) fail('inspect needs at least one URL');
  result = [];
  for (const inspectionUrl of positional) {
    const data = await call(token, 'https://searchconsole.googleapis.com/v1/urlInspection/index:inspect', {
      inspectionUrl,
      siteUrl: site,
    });
    const index = data.inspectionResult?.indexStatusResult ?? {};
    result.push({
      url: inspectionUrl,
      verdict: index.verdict,
      coverage: index.coverageState,
      lastCrawl: index.lastCrawlTime,
      googleCanonical: index.googleCanonical,
      userCanonical: index.userCanonical,
      robots: index.robotsTxtState,
      fetch: index.pageFetchState,
    });
  }
} else if (command === 'submit-sitemap') {
  // Asks Google to fetch the sitemap again. It is the supported way to tell Google about new pages
  // from a script: the "Request indexing" button has no API.
  const sitemap = positional[0] ?? 'https://nutreeai.com/sitemap.xml';
  await call(token, `${sitePath}/sitemaps/${encodeURIComponent(sitemap)}`, undefined, 'PUT');
  result = { site, submitted: sitemap };
} else fail(`unknown command "${command}"`);

console.log(JSON.stringify(result, null, 2));
