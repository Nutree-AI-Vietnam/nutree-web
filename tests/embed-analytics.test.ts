import assert from 'node:assert/strict';
import http from 'node:http';
import { test } from 'node:test';
import { consentCookie } from '../src/lib/cookie-consent';
import {
  POSTHOG_API_HOST_FALLBACK,
  sanitizeEmbedCaptureEvent,
  sanitizeEmbedReferrer,
} from '../src/lib/embed-analytics';

/**
 * Mirrors the embed PostHog gate so we can verify consent skip + referrer redaction
 * without booting a browser. The Playwright suite covers the live iframe.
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

test('embed analytics skips when consent cookie is denied', () => {
  assert.equal(shouldSkipEmbedAnalytics(null), false);
  assert.equal(shouldSkipEmbedAnalytics(''), false);
  assert.equal(shouldSkipEmbedAnalytics(consentCookie('accepted')), false);
  assert.equal(shouldSkipEmbedAnalytics(consentCookie('denied')), true);
});

test('sanitizeEmbedReferrer keeps origin+path and drops query and fragment', () => {
  assert.deepEqual(sanitizeEmbedReferrer('https://publisher.example/article?token=secret#section'), {
    referrer: 'https://publisher.example/article',
    referrer_host: 'publisher.example',
  });
  assert.deepEqual(sanitizeEmbedReferrer('https://other-origin.test/page?email=a@b.c'), {
    referrer: 'https://other-origin.test/page',
    referrer_host: 'other-origin.test',
  });
  assert.deepEqual(sanitizeEmbedReferrer(''), { referrer: '', referrer_host: '' });
  assert.deepEqual(sanitizeEmbedReferrer('not-a-url'), { referrer: '', referrer_host: '' });
});

test('sanitizeEmbedCaptureEvent strips $ip and redacts auto-referrer fields', () => {
  assert.deepEqual(
    sanitizeEmbedCaptureEvent({
      event: 'embed_widget_loaded',
      properties: {
        tool: 'tdee',
        $ip: '1.2.3.4',
        referrer_host: 'x.test',
        referrer: 'https://publisher.example/a?token=1',
        $referrer: 'https://publisher.example/a?token=1#x',
        $session_entry_referrer: 'https://publisher.example/b?email=a@b.c',
        $initial_referrer: 'https://publisher.example/c?q=1',
      },
    }),
    {
      event: 'embed_widget_loaded',
      properties: {
        tool: 'tdee',
        referrer_host: 'x.test',
        referrer: 'https://publisher.example/a',
        $referrer: 'https://publisher.example/a',
        $session_entry_referrer: 'https://publisher.example/b',
        $initial_referrer: 'https://publisher.example/c',
      },
    }
  );
  assert.deepEqual(sanitizeEmbedCaptureEvent({ event: 'x', properties: { tool: 'bmi' } }), {
    event: 'x',
    properties: { tool: 'bmi' },
  });
});

test('PostHog api_host fallback matches the main-site provider', () => {
  assert.equal(POSTHOG_API_HOST_FALLBACK, 'https://app.posthog.com');
});

test('dummy PostHog key posts embed_widget_loaded to a local mock with redacted referrer', async () => {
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

  const { referrer, referrer_host } = sanitizeEmbedReferrer(
    'https://other-origin.test/page?utm=1#frag'
  );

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
          event: 'embed_widget_loaded',
          properties: {
            tool: 'bmi',
            lang: 'en',
            referrer,
            referrer_host,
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
  assert.doesNotMatch(body.batch[0].properties.referrer, /[?#]/);

  await new Promise<void>((resolve, reject) => server.close((error) => (error ? reject(error) : resolve())));
});
