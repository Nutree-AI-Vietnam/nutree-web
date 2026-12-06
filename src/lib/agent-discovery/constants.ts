import { SITE_CONFIG } from '@/lib/constants';

export const WEB_ORIGIN = SITE_CONFIG.url;
export const API_ORIGIN = 'https://api.nutreeai.com';

export const MCP_PATH = '/mcp';
export const MCP_URL = `${WEB_ORIGIN}${MCP_PATH}`;

export const API_CATALOG_PATH = '/.well-known/api-catalog';
export const API_CATALOG_URL = `${WEB_ORIGIN}${API_CATALOG_PATH}`;

export const MCP_SERVER_CARD_PATH = '/.well-known/mcp/server-card.json';
export const MCP_SERVER_CARD_URL = `${WEB_ORIGIN}${MCP_SERVER_CARD_PATH}`;

export const AGENT_SKILLS_INDEX_PATH = '/.well-known/agent-skills/index.json';
export const AGENT_SKILLS_INDEX_URL = `${WEB_ORIGIN}${AGENT_SKILLS_INDEX_PATH}`;

export const AI_CATALOG_PATH = '/.well-known/ai-catalog.json';
export const AI_CATALOG_URL = `${WEB_ORIGIN}${AI_CATALOG_PATH}`;

export const SEARCH_FOR_AGENTS_PATH = '/.well-known/search';
export const SEARCH_FOR_AGENTS_URL = `${WEB_ORIGIN}${SEARCH_FOR_AGENTS_PATH}`;

export const LLMS_TXT_PATH = '/llms.txt';
export const LLMS_TXT_URL = `${WEB_ORIGIN}${LLMS_TXT_PATH}`;

/**
 * RFC 8288 Link header entries advertised on Nutree homepages and Markdown responses.
 * Uses registered IANA link relation types (`api-catalog`, `service-desc`, `describedby`,
 * `service-doc`) plus `ai-catalog` from ARD §6.1.
 */
export const AGENT_DISCOVERY_LINKS = [
  `<${API_CATALOG_PATH}>; rel="api-catalog"; type="application/linkset+json"`,
  `<${MCP_SERVER_CARD_PATH}>; rel="service-desc"; type="application/json"`,
  `<${AGENT_SKILLS_INDEX_PATH}>; rel="describedby"; type="application/json"`,
  `<${LLMS_TXT_PATH}>; rel="service-doc"; type="text/plain"`,
  `<${AI_CATALOG_PATH}>; rel="ai-catalog"; type="application/json"`,
] as const;

export const AGENT_DISCOVERY_LINK_HEADER = AGENT_DISCOVERY_LINKS.join(', ');

export const SEARCH_FOR_AGENTS_META = {
  instructions:
    'Use this search API to find relevant Nutree nutrition guides, calculators, FAQ answers, and policies with keywords or natural-language queries instead of crawling individual pages. Results are returned in Markdown.',
  endpoint: `${SEARCH_FOR_AGENTS_URL}?q={query}`,
  method: 'GET',
} as const;

export const PUBLIC_CORS_HEADERS: Record<string, string> = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, HEAD, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Accept',
};
