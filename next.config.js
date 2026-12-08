const withPostHog = require('@posthog/nextjs-config').withPostHogConfig;

const { liveBlogLocales } = require('./scripts/blog-live-locales.cjs');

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

    // Block third-party framing site-wide (except /_next static assets). Embed routes that
    // intentionally allow framing are added in a later commit with their own CSP exception.
    // Prod currently sends neither X-Frame-Options nor CSP frame-ancestors from the app, so
    // this is a behavior change. No in-repo admin or webview iframes of nutreeai.com pages
    // were found; drop this commit if an external embed breaks.
    const frameBlockingHeaders = [
      { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
      { key: 'Content-Security-Policy', value: "frame-ancestors 'self'" },
    ];

    return [
      {
        source: '/',
        headers: [
          { key: 'Link', value: agentDiscoveryLinkHeader },
          ...frameBlockingHeaders,
        ],
      },
      {
        source: '/en',
        headers: [{ key: 'Link', value: agentDiscoveryLinkHeader }],
      },
      {
        source: '/:lang(es|fr|de|ja|zh)',
        headers: [{ key: 'Link', value: agentDiscoveryLinkHeader }],
      },
      {
        source: '/en/privacy',
        headers: [{ key: 'Content-Language', value: 'en' }],
      },
      {
        // Matches every path except /_next/* so static chunks stay framable by the app itself.
        source: '/:path((?!_next/).*)',
        headers: frameBlockingHeaders,
      },
    ];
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
