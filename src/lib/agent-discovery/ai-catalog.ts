import {
  AGENT_SKILLS_INDEX_URL,
  API_ORIGIN,
  MCP_SERVER_CARD_URL,
  SEARCH_FOR_AGENTS_URL,
} from './constants';

export interface AiCatalogHost {
  displayName: string;
  identifier: string;
}

export interface AiCatalogUrlEntry {
  identifier: string;
  displayName: string;
  type: string;
  url: string;
  representativeQueries: string[];
}

export interface AiCatalogDocument {
  specVersion: string;
  host: AiCatalogHost;
  entries: AiCatalogUrlEntry[];
}

/**
 * ARD (Agentic Resource Discovery) capability manifest served at `/.well-known/ai-catalog.json`.
 * Uses `specVersion: "1.0"` (ai-catalog data model), `did:web:nutreeai.com` host identity,
 * `urn:air:nutreeai.com:<namespace>:<name>` identifiers, valid media types, exactly one of
 * `url` or `data` (`url` here), and 2-5 representativeQueries per entry.
 */
export function buildAiCatalog(): AiCatalogDocument {
  return {
    specVersion: '1.0',
    host: {
      displayName: 'Nutree AI Vietnam',
      identifier: 'did:web:nutreeai.com',
    },
    entries: [
      {
        identifier: 'urn:air:nutreeai.com:server:nutrition-tools',
        displayName: 'Nutree Nutrition Tools MCP Server',
        type: 'application/mcp-server-card+json',
        url: MCP_SERVER_CARD_URL,
        representativeQueries: [
          'calculate my daily TDEE, weekly calorie budget, and protein target',
          'compute adult BMI with WHO global and WHO Asian action points',
          'calculate daily protein and macronutrient grams for fat loss or muscle gain',
          'search Nutree nutrition articles and calorie guides',
        ],
      },
      {
        identifier: 'urn:air:nutreeai.com:api:mealtrack',
        displayName: 'Nutree MealTrack Backend API',
        type: 'application/openapi+json',
        url: `${API_ORIGIN}/openapi.json`,
        representativeQueries: [
          'inspect the OpenAPI specification for Nutree MealTrack API',
          'view MealTrack API endpoints for meal logging, hydration, and nutrition progress',
          'check MealTrack backend health and runtime capabilities',
        ],
      },
      {
        identifier: 'urn:air:nutreeai.com:skills:nutree',
        displayName: 'Nutree Agent Skills Index',
        type: 'application/json',
        url: AGENT_SKILLS_INDEX_URL,
        representativeQueries: [
          'discover agent skills published by Nutree for nutrition calculators',
          'get verified Nutree mobile app facts, policies, and health-content guardrails',
          'learn how to query Nutree multilingual nutrition guides as Markdown',
        ],
      },
      {
        identifier: 'urn:air:nutreeai.com:search:site',
        displayName: 'Nutree Search for Agents',
        type: 'text/markdown',
        url: SEARCH_FOR_AGENTS_URL,
        representativeQueries: [
          'how does Nutree weekly calorie budget adjustment work',
          'search Vietnamese or Japanese dish calorie guides on Nutree',
          'find Nutree FAQ answers on account deletion, refunds, or supported languages',
        ],
      },
    ],
  };
}
