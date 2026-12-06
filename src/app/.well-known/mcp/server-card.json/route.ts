import { NextResponse } from 'next/server';
import { PUBLIC_CORS_HEADERS } from '@/lib/agent-discovery/constants';
import { buildMcpServerCard } from '@/lib/agent-discovery/mcp-server-card';

export const dynamic = 'force-static';

export function GET() {
  return new NextResponse(JSON.stringify(buildMcpServerCard(), null, 2), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
      ...PUBLIC_CORS_HEADERS,
    },
  });
}

export function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: PUBLIC_CORS_HEADERS });
}
