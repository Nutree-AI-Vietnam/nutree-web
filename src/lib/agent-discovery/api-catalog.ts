import { API_ORIGIN, LLMS_TXT_URL, MCP_SERVER_CARD_URL, MCP_URL } from './constants';

export interface LinkTarget {
  href: string;
  type?: string;
  title?: string;
}

export interface ApiCatalogLinksetEntry {
  anchor: string;
  'service-desc'?: LinkTarget[];
  'service-doc'?: LinkTarget[];
  status?: LinkTarget[];
}

export interface ApiCatalogDocument {
  linkset: ApiCatalogLinksetEntry[];
}

export const API_CATALOG_CONTENT_TYPE =
  'application/linkset+json; profile="https://www.rfc-editor.org/info/rfc9727"';

/**
 * RFC 9727 API Catalog served at `/.well-known/api-catalog`.
 * Advertises both the public Nutree Nutrition Tools MCP server on nutreeai.com
 * and the MealTrack backend API on api.nutreeai.com.
 */
export function buildApiCatalog(): ApiCatalogDocument {
  return {
    linkset: [
      {
        anchor: MCP_URL,
        'service-desc': [
          {
            href: MCP_SERVER_CARD_URL,
            type: 'application/json',
            title: 'Nutree Nutrition Tools MCP Server Card',
          },
        ],
        'service-doc': [
          {
            href: LLMS_TXT_URL,
            type: 'text/plain',
            title: 'Nutree site overview for AI agents (llms.txt)',
          },
        ],
      },
      {
        anchor: API_ORIGIN,
        'service-desc': [
          {
            href: `${API_ORIGIN}/openapi.json`,
            type: 'application/openapi+json',
            title: 'MealTrack API OpenAPI specification',
          },
        ],
        'service-doc': [
          {
            href: `${API_ORIGIN}/docs`,
            type: 'text/html',
            title: 'MealTrack API Swagger documentation',
          },
        ],
        status: [
          {
            href: `${API_ORIGIN}/v1/health`,
            type: 'application/json',
            title: 'MealTrack API health status',
          },
        ],
      },
    ],
  };
}
