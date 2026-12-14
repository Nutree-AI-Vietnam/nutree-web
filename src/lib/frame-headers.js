/**
 * Shared Next.js `headers()` entries for framing policy. Kept as plain CommonJS so
 * `next.config.js` and the unit tests can require the same source of truth.
 *
 * Prod previously sent neither X-Frame-Options nor CSP frame-ancestors from the app.
 */

const FRAME_BLOCKING = [
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Content-Security-Policy', value: "frame-ancestors 'self'" },
];

const EMBED_ALLOW = [
  { key: 'Content-Security-Policy', value: 'frame-ancestors *' },
  { key: 'X-Robots-Tag', value: 'noindex' },
];

/**
 * @param {{ agentDiscoveryLinkHeader: string }} options
 * @returns {Array<{ source: string, headers: Array<{ key: string, value: string }> }>}
 */
function buildHeaderEntries({ agentDiscoveryLinkHeader }) {
  return [
    {
      source: '/',
      headers: [{ key: 'Link', value: agentDiscoveryLinkHeader }, ...FRAME_BLOCKING],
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
      // Intentionally allow third-party framing. Do NOT send X-Frame-Options here —
      // that header would still block embeds even with a permissive CSP.
      source: '/embed/:path*',
      headers: EMBED_ALLOW,
    },
    {
      // Everything except /_next/* and /embed/* gets frame-blocking.
      source: '/:path((?!_next/|embed/).*)',
      headers: FRAME_BLOCKING,
    },
  ];
}

module.exports = {
  FRAME_BLOCKING,
  EMBED_ALLOW,
  buildHeaderEntries,
};
