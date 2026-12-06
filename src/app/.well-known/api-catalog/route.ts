import { NextResponse } from 'next/server';
import { API_CATALOG_CONTENT_TYPE, buildApiCatalog } from '@/lib/agent-discovery/api-catalog';
import { PUBLIC_CORS_HEADERS } from '@/lib/agent-discovery/constants';

export const dynamic = 'force-static';

export function GET() {
  return new NextResponse(JSON.stringify(buildApiCatalog(), null, 2), {
    status: 200,
    headers: {
      'Content-Type': API_CATALOG_CONTENT_TYPE,
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
      ...PUBLIC_CORS_HEADERS,
    },
  });
}

export function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: PUBLIC_CORS_HEADERS });
}
