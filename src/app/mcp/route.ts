import { NextResponse } from 'next/server';
import { handleMcpMessage, type JsonRpcResponse } from '@/lib/agent-discovery/mcp-server';

const MCP_CORS_HEADERS: Record<string, string> = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Accept, MCP-Protocol-Version, Mcp-Session-Id',
};

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error: invalid JSON' } },
      { status: 400, headers: MCP_CORS_HEADERS },
    );
  }

  if (Array.isArray(payload)) {
    if (payload.length === 0) {
      return NextResponse.json(
        { jsonrpc: '2.0', id: null, error: { code: -32600, message: 'Invalid Request: empty batch' } },
        { status: 400, headers: MCP_CORS_HEADERS },
      );
    }
    const responses = payload
      .map((item) => handleMcpMessage(item))
      .filter((response): response is JsonRpcResponse => response !== null);
    if (responses.length === 0) {
      return new NextResponse(null, { status: 202, headers: MCP_CORS_HEADERS });
    }
    return NextResponse.json(responses, { status: 200, headers: MCP_CORS_HEADERS });
  }

  const response = handleMcpMessage(payload);
  if (response === null) {
    return new NextResponse(null, { status: 202, headers: MCP_CORS_HEADERS });
  }

  return NextResponse.json(response, { status: 200, headers: MCP_CORS_HEADERS });
}

/**
 * Stateless Streamable HTTP MCP servers that do not expose a server-initiated SSE stream
 * return 405 Method Not Allowed on GET per the MCP Streamable HTTP specification.
 */
export function GET() {
  return new NextResponse('Method Not Allowed: use POST with JSON-RPC 2.0 for MCP requests.', {
    status: 405,
    headers: {
      Allow: 'POST, OPTIONS',
      ...MCP_CORS_HEADERS,
    },
  });
}

export function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: MCP_CORS_HEADERS });
}
