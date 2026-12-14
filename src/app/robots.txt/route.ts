import { NextResponse } from 'next/server';
import { AI_CATALOG_URL } from '@/lib/agent-discovery/constants';
import { SITE_CONFIG } from '@/lib/constants';

export const dynamic = 'force-static';

/**
 * `/robots.txt` route handler (replacing `robots.ts`) so we can publish the ARD §6.1
 * `Agentmap` directive alongside the standard crawl rules and `Sitemap` directive.
 * `/admin` stays crawlable on purpose: its page sets noindex, and a crawler blocked here
 * would never fetch the page to see that.
 * `Allow: /` leaves CSS, JavaScript and `/_next/static` crawlable. Query strings such as
 * `?_rsc=` are not disallowed: blocking them stops Google from rendering the page.
 */
export function GET() {
  const body = [
    'User-Agent: *',
    'Allow: /',
    'Disallow: /api/',
    '',
    `Sitemap: ${SITE_CONFIG.url}/sitemap.xml`,
    `Agentmap: ${AI_CATALOG_URL}`,
    '',
  ].join('\n');

  return new NextResponse(body, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
}
