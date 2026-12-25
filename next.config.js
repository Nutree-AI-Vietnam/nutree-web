const withPostHog = require('@posthog/nextjs-config').withPostHogConfig;

const { liveBlogLocales } = require('./scripts/blog-live-locales.cjs');
const { buildHeaderEntries } = require('./src/lib/frame-headers.js');

const hasPostHogSourceMapConfig =
  process.env.POSTHOG_PERSONAL_API_KEY && process.env.POSTHOG_ENV_ID;

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  // The blog languages that have posts; an empty blog is hidden from the site navigation (src/lib/blog-live.ts).
  env: { NEXT_PUBLIC_BLOG_LIVE_LOCALES: liveBlogLocales().join(',') },
  // The Vietnamese layout reads the request (path header, language cookie), so its pages render
  // per request and Next streams their metadata into <body> for every client it does not treat
  // as an "HTML-limited bot". Googlebot is not on that list, and search engines read the title,
  // description, canonical, hreflang and robots tags from <head> only. Matching every user agent
  // keeps those tags in <head> for all clients.
  htmlLimitedBots: /.*/,
  // Blog picture sources are only read by the image scripts, so keep them out of the server bundles.
  outputFileTracingExcludes: {
    '*': ['content/blog/images/**'],
  },
  async headers() {
    const agentDiscoveryLinkHeader = [
      '</.well-known/api-catalog>; rel="api-catalog"; type="application/linkset+json"',
      '</.well-known/mcp/server-card.json>; rel="service-desc"; type="application/json"',
      '</.well-known/agent-skills/index.json>; rel="describedby"; type="application/json"',
      '</llms.txt>; rel="service-doc"; type="text/plain"',
      '</.well-known/ai-catalog.json>; rel="ai-catalog"; type="application/json"',
    ].join(', ');

    // Framing policy lives in src/lib/frame-headers.js (unit-tested). Site-wide blocking was
    // introduced in a separate commit so it can be dropped; /embed/* allows framing and sets
    // X-Robots-Tag: noindex. Prod previously sent neither XFO nor CSP frame-ancestors from the
    // app. No in-repo admin/webview iframes of nutreeai.com pages were found.
    return buildHeaderEntries({ agentDiscoveryLinkHeader });
  },
  async redirects() {
    return [
      // Canonicalize www → apex with a 301 so search engines never split signals across hosts.
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.nutreeai.com' }],
        destination: 'https://nutreeai.com/:path*',
        statusCode: 301,
      },
      // Legacy Vietnamese slugs → English legal paths
      { source: '/chinh-sach-gia', destination: '/pricing', permanent: true },
      { source: '/chinh-sach-thanh-toan', destination: '/payment', permanent: true },
      { source: '/chinh-sach-su-dung', destination: '/usage', permanent: true },
      { source: '/hoan-tien', destination: '/cancellation', permanent: true },
      { source: '/khieu-nai', destination: '/complaints', permanent: true },
      // /pay was the old checkout; it now leads to the purchase page (the query string is kept).
      { source: '/pay', destination: '/mua-goi', permanent: false },
    ];
  },
  async rewrites() {
    // A menu link in one of our emails opens the short menu page (src/lib/email-day-menu.ts) at the
    // same address: the day first, then the app button. Other visitors keep the full page.
    const fromEmail = { type: 'query', key: 'utm_source', value: 'email' };
    return {
      beforeFiles: [
        {
          source: '/thuc-don-giam-can',
          has: [fromEmail, { type: 'query', key: 'kcal', value: '(?<kcal>[1-5]\\d{3}|6000)' }],
          destination: '/thuc-don-tu-email/:kcal',
        },
        { source: '/thuc-don-giam-can', has: [fromEmail], destination: '/thuc-don-tu-email/1500' },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
  images: {
    // Serve pre-optimized static assets directly from public/ instead of routing through /_next/image
    // (which Cloudflare treats as DYNAMIC with max-age=0 and can fail on Vercel optimizer limits/503s).
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'images.pexels.com',
      },
      {
        protocol: 'https',
        hostname: 'github.com',
      },
    ],
  },
  experimental: {
    optimizePackageImports: ['framer-motion', '@phosphor-icons/react'],
  },
};

module.exports = hasPostHogSourceMapConfig
  ? withPostHog(nextConfig, {
      personalApiKey: process.env.POSTHOG_PERSONAL_API_KEY,
      envId: process.env.POSTHOG_ENV_ID,
      host: process.env.NEXT_PUBLIC_POSTHOG_HOST,
    })
  : nextConfig;
