import { NextRequest, NextResponse } from 'next/server';
import { AGENT_DISCOVERY_LINK_HEADER } from '@/lib/agent-discovery/constants';
import { renderPageAsMarkdown } from '@/lib/agent-discovery/markdown-renderer';

export async function GET(request: NextRequest) {
  const targetPath = request.nextUrl.searchParams.get('path') ?? '/';
  const rendered = await renderPageAsMarkdown(targetPath);
  if (!rendered) {
    return new NextResponse('# 404 Not Found\n\nThe requested page does not exist on nutreeai.com.\n', {
      status: 404,
      headers: {
        'Content-Type': 'text/markdown; charset=utf-8',
        Vary: 'Accept',
      },
    });
  }

  return new NextResponse(rendered.markdown, {
    status: 200,
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Content-Language': rendered.language,
      'x-markdown-tokens': String(rendered.tokens),
      Vary: 'Accept',
      Link: AGENT_DISCOVERY_LINK_HEADER,
      'Cache-Control': 'public, max-age=300, s-maxage=300',
    },
  });
}
