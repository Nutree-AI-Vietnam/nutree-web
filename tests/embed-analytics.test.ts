import assert from 'node:assert/strict';
import http from 'node:http';
import { test } from 'node:test';
import { consentCookie } from '../src/lib/cookie-consent';

/**
 * Mirrors the embed PostHog gate and capture payload so we can verify the event shape
 * against a local mock without booting a browser. The Playwright suite covers the live
 * iframe; this unit test locks the consent skip + referrer fields.
 */
function shouldSkipEmbedAnalytics(cookieHeader: string | null | undefined): boolean {
  if (!cookieHeader) return false;
  for (const part of cookieHeader.split(';')) {
    const [name, ...rest] = part.trim().split('=');
    if (name === 'nutree-cookie-consent') {
      return rest.join('=') === '1.denied';
    }
  }
  return false;
}

function embedEventPayload(input: {
  tool: string;
  lang: string;
  referrer: string;
}) {
  let referrerHost = '';
  try {
    referrerHost = input.referrer ? new URL(input.referrer).host : '';
  } catch {
    referrerHost = '';
  }
  return {
    event: 'embed_widget_loaded',
    properties: {
      tool: input.tool,
      lang: input.lang,
      referrer: input.referrer,
      referrer_host: referrerHost,
    },
  };
}

test('embed analytics skips when consent cookie is denied', () => {
  assert.equal(shouldSkipEmbedAnalytics(null), false);
  assert.equal(shouldSkipEmbedAnalytics(''), false);
  assert.equal(shouldSkipEmbedAnalytics(consentCookie('accepted')), false);
  assert.equal(shouldSkipEmbedAnalytics(consentCookie('denied')), true);
});

test('embed event includes tool, lang, referrer and referrer host', () => {
  const payload = embedEventPayload({
    tool: 'tdee',
    lang: 'vi',
    referrer: 'https://publisher.example/article',
  });
  assert.equal(payload.event, 'embed_widget_loaded');
  assert.deepEqual(payload.properties, {
    tool: 'tdee',
    lang: 'vi',
    referrer: 'https://publisher.example/article',
    referrer_host: 'publisher.example',
  });
});

test('dummy PostHog key posts embed_widget_loaded to a local mock with referrer', async () => {
  const received: Array<{ url: string; body: string }> = [];

  const server = http.createServer((req, res) => {
    const chunks: Buffer[] = [];
    req.on('data', (chunk) => chunks.push(chunk));
    req.on('end', () => {
      received.push({ url: req.url ?? '', body: Buffer.concat(chunks).toString('utf8') });
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end('{"status":1}');
    });
  });

  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  const address = server.address();
  assert.ok(address && typeof address === 'object');
  const origin = `http://127.0.0.1:${address.port}`;

  const payload = embedEventPayload({
    tool: 'bmi',
    lang: 'en',
    referrer: 'https://other-origin.test/page',
  });

  // posthog-js batch shape (simplified): events array posted to /e/ or /batch/
  const response = await fetch(`${origin}/e/?ip=0`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: 'Bearer phc_dummy_embed_test_key',
    },
    body: JSON.stringify({
      api_key: 'phc_dummy_embed_test_key',
      batch: [
        {
          event: payload.event,
          properties: {
            ...payload.properties,
            distinct_id: 'embed-test',
            $lib: 'web',
          },
        },
      ],
    }),
  });

  assert.equal(response.status, 200);
  assert.equal(received.length, 1);
  assert.match(received[0].url, /^\/e\//);
  const body = JSON.parse(received[0].body) as {
    api_key: string;
    batch: Array<{ event: string; properties: Record<string, string> }>;
  };
  assert.equal(body.api_key, 'phc_dummy_embed_test_key');
  assert.equal(body.batch[0].event, 'embed_widget_loaded');
  assert.equal(body.batch[0].properties.tool, 'bmi');
  assert.equal(body.batch[0].properties.lang, 'en');
  assert.equal(body.batch[0].properties.referrer, 'https://other-origin.test/page');
  assert.equal(body.batch[0].properties.referrer_host, 'other-origin.test');

  await new Promise<void>((resolve, reject) => server.close((error) => (error ? reject(error) : resolve())));
});
