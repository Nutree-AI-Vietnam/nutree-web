import { LLMS_TXT_URL, MCP_PATH, MCP_URL, WEB_ORIGIN } from './constants';

export const MCP_PROTOCOL_VERSION = '2025-06-18';
export const MCP_SERVER_INFO = {
  name: 'nutree-nutrition-tools',
  title: 'Nutree Nutrition Tools MCP Server',
  version: '1.0.0',
} as const;

export interface McpServerCard {
  $schema: string;
  version: string;
  protocolVersion: string;
  serverInfo: {
    name: string;
    title: string;
    version: string;
  };
  description: string;
  url: string;
  documentationUrl: string;
  transport: {
    type: 'streamable-http';
    endpoint: string;
  };
  authentication: {
    required: false;
  };
  capabilities: {
    tools: {
      listChanged: false;
    };
    resources: {
      subscribe: false;
      listChanged: false;
    };
  };
}

/**
 * SEP-1649 / PR #2127 MCP Server Card served at `/.well-known/mcp/server-card.json`.
 * Points to the live, stateless, read-only Streamable HTTP MCP endpoint at `/mcp`.
 */
export function buildMcpServerCard(): McpServerCard {
  return {
    $schema: 'https://static.modelcontextprotocol.io/schemas/mcp-server-card/v1.json',
    version: '1.0',
    protocolVersion: MCP_PROTOCOL_VERSION,
    serverInfo: { ...MCP_SERVER_INFO },
    description:
      'Public read-only MCP server for Nutree nutrition and health calculators (TDEE, BMR, BMI with WHO global/Asian, Japan JASSO, and China criteria, daily protein, macros, calorie deficit, hydration, body fat, healthy weight range, waist-to-height ratio, heart rate zones, calories burned, and sleep schedules) plus multilingual nutrition article and calculator discovery. Outputs are formula estimates, not medical advice.',
    url: MCP_URL,
    documentationUrl: `${WEB_ORIGIN}/en/research`,
    transport: {
      type: 'streamable-http',
      endpoint: MCP_PATH,
    },
    authentication: {
      required: false,
    },
    capabilities: {
      tools: {
        listChanged: false,
      },
      resources: {
        subscribe: false,
        listChanged: false,
      },
    },
  };
}

export const MCP_CARD_DOCS_URL = LLMS_TXT_URL;
