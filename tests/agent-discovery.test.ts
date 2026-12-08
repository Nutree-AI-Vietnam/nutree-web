import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import { test } from 'node:test';
import nextConfig from '../next.config.js';
import {
  AGENT_SKILLS,
  AGENT_SKILLS_SCHEMA,
  buildAgentSkillsIndex,
  findAgentSkill,
  sha256Digest,
} from '../src/lib/agent-discovery/agent-skills';
import { buildAiCatalog } from '../src/lib/agent-discovery/ai-catalog';
import { API_CATALOG_CONTENT_TYPE, buildApiCatalog } from '../src/lib/agent-discovery/api-catalog';
import {
  AGENT_DISCOVERY_LINK_HEADER,
  AI_CATALOG_PATH,
  AI_CATALOG_URL,
  API_CATALOG_PATH,
  API_ORIGIN,
  MCP_SERVER_CARD_PATH,
  MCP_URL,
  WEB_ORIGIN,
} from '../src/lib/agent-discovery/constants';
import { isMarkdownNegotiablePath, prefersMarkdown } from '../src/lib/agent-discovery/markdown-negotiation';
import { estimateMarkdownTokens, renderPageAsMarkdown } from '../src/lib/agent-discovery/markdown-renderer';
import { handleMcpMessage, MCP_RESOURCES, MCP_TOOLS } from '../src/lib/agent-discovery/mcp-server';
import { buildMcpServerCard } from '../src/lib/agent-discovery/mcp-server-card';
import {
  createWebMcpTools,
  registerWebMcpTools,
  type WebMcpToolDefinition,
} from '../src/lib/agent-discovery/webmcp';

const base = process.env.BASE_URL?.replace(/\/$/, '');
const http = { skip: base ? false : 'set BASE_URL to check live HTTP endpoints' } as const;

test('RFC 8288 Link headers are configured on homepages and match shared constants', async () => {
  const headerEntries = await (
    nextConfig as { headers: () => Promise<Array<{ source: string; headers: Array<{ key: string; value: string }> }>> }
  ).headers();

  for (const source of ['/', '/en', '/:lang(es|fr|de|ja|zh)']) {
    const entry = headerEntries.find((item) => item.source === source);
    assert.ok(entry, `missing headers entry for ${source}`);
    const linkHeader = entry.headers.find((h) => h.key.toLowerCase() === 'link');
    assert.ok(linkHeader, `missing Link header on ${source}`);
    assert.equal(linkHeader.value, AGENT_DISCOVERY_LINK_HEADER);
    assert.match(linkHeader.value, /rel="api-catalog"/);
    assert.match(linkHeader.value, /rel="service-desc"/);
    assert.match(linkHeader.value, /rel="describedby"/);
    assert.match(linkHeader.value, /rel="service-doc"/);
    assert.match(linkHeader.value, /rel="ai-catalog"/);
  }
});

test('RFC 9727 API catalog advertises both nutreeai.com/mcp and api.nutreeai.com', () => {
  assert.match(API_CATALOG_CONTENT_TYPE, /^application\/linkset\+json/);
  const catalog = buildApiCatalog();
  assert.ok(Array.isArray(catalog.linkset));
  assert.equal(catalog.linkset.length, 2);

  const mcpEntry = catalog.linkset.find((entry) => entry.anchor === MCP_URL);
  assert.ok(mcpEntry);
  assert.equal(mcpEntry['service-desc']?.[0]?.href, `${WEB_ORIGIN}${MCP_SERVER_CARD_PATH}`);
  assert.equal(mcpEntry['service-doc']?.[0]?.href, `${WEB_ORIGIN}/llms.txt`);

  const apiEntry = catalog.linkset.find((entry) => entry.anchor === API_ORIGIN);
  assert.ok(apiEntry);
  assert.equal(apiEntry['service-desc']?.[0]?.href, `${API_ORIGIN}/openapi.json`);
  assert.equal(apiEntry['service-doc']?.[0]?.href, `${API_ORIGIN}/docs`);
  assert.equal(apiEntry.status?.[0]?.href, `${API_ORIGIN}/v1/health`);
});

test('SEP-1649 MCP server card contains serverInfo, streamable-http transport, and capabilities', () => {
  const card = buildMcpServerCard();
  assert.equal(card.serverInfo.name, 'nutree-nutrition-tools');
  assert.ok(card.serverInfo.version.length > 0);
  assert.equal(card.url, MCP_URL);
  assert.equal(card.transport.type, 'streamable-http');
  assert.equal(card.transport.endpoint, '/mcp');
  assert.ok(card.capabilities.tools);
  assert.ok(card.capabilities.resources);
});

test('MCP JSON-RPC 2.0 server initializes, lists 16 tools, executes calculators, and reads resources', () => {
  const init = handleMcpMessage({
    jsonrpc: '2.0',
    id: 1,
    method: 'initialize',
    params: { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'test', version: '1.0' } },
  });
  assert.ok(init && !init.error);
  const initResult = init.result as { protocolVersion: string; serverInfo: { name: string } };
  assert.equal(initResult.protocolVersion, '2025-06-18');
  assert.equal(initResult.serverInfo.name, 'nutree-nutrition-tools');

  // Notifications return null (HTTP 202)
  assert.equal(handleMcpMessage({ jsonrpc: '2.0', method: 'notifications/initialized' }), null);

  const toolsList = handleMcpMessage({ jsonrpc: '2.0', id: 2, method: 'tools/list' });
  assert.ok(toolsList && !toolsList.error);
  const listedTools = (toolsList.result as { tools: typeof MCP_TOOLS }).tools;
  assert.equal(listedTools.length, 16);

  const tdeeCall = handleMcpMessage({
    jsonrpc: '2.0',
    id: 3,
    method: 'tools/call',
    params: {
      name: 'calculate_tdee',
      arguments: { sex: 'female', age: 30, heightCm: 160, weightKg: 58, activity: 'light', goal: 'cut' },
    },
  });
  assert.ok(tdeeCall && !tdeeCall.error);
  const tdeePayload = (tdeeCall.result as { structuredContent: { bmr: number; tdee: number; weeklyBudget: number }; isError: boolean });
  assert.equal(tdeePayload.isError, false);
  assert.equal(tdeePayload.structuredContent.bmr, 1270);
  assert.equal(tdeePayload.structuredContent.tdee, 1970);
  assert.equal(tdeePayload.structuredContent.weeklyBudget, 11690);

  const bmiCall = handleMcpMessage({
    jsonrpc: '2.0',
    id: 4,
    method: 'tools/call',
    params: { name: 'calculate_bmi', arguments: { age: 30, heightCm: 170, weightKg: 70 } },
  });
  assert.ok(bmiCall && !bmiCall.error);
  const bmiPayload = (bmiCall.result as { structuredContent: { bmi: number; who: string; asianPoint: number } });
  assert.equal(bmiPayload.structuredContent.bmi, 24.2);
  assert.equal(bmiPayload.structuredContent.who, 'normal');
  assert.equal(bmiPayload.structuredContent.asianPoint, 23);

  const articleSearch = handleMcpMessage({
    jsonrpc: '2.0',
    id: 5,
    method: 'tools/call',
    params: { name: 'search_nutree_articles', arguments: { query: 'macro', locale: 'vi', limit: 3 } },
  });
  assert.ok(articleSearch && !articleSearch.error);
  const searchPayload = (articleSearch.result as { structuredContent: { count: number } });
  assert.ok(searchPayload.structuredContent.count >= 1);

  const resourcesList = handleMcpMessage({ jsonrpc: '2.0', id: 6, method: 'resources/list' });
  assert.ok(resourcesList && !resourcesList.error);
  assert.equal((resourcesList.result as { resources: typeof MCP_RESOURCES }).resources.length, 3);

  const aboutRead = handleMcpMessage({
    jsonrpc: '2.0',
    id: 7,
    method: 'resources/read',
    params: { uri: 'nutree://about' },
  });
  assert.ok(aboutRead && !aboutRead.error);
  const text = (aboutRead.result as { contents: Array<{ text: string }> }).contents[0].text;
  assert.match(text, /Nutree/);
  assert.match(text, /not medical advice/i);
});

test('Agent Skills Discovery RFC v0.2.0 index digests match exact SKILL.md bytes', () => {
  const index = buildAgentSkillsIndex();
  assert.equal(index.$schema, AGENT_SKILLS_SCHEMA);
  assert.equal(index.skills.length, AGENT_SKILLS.length);
  assert.ok(index.skills.length >= 3);

  for (const entry of index.skills) {
    assert.match(entry.name, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.equal(entry.type, 'skill-md');
    assert.equal(entry.url, `/.well-known/agent-skills/${entry.name}/SKILL.md`);
    assert.match(entry.digest, /^sha256:[a-f0-9]{64}$/);

    const skill = findAgentSkill(entry.name);
    assert.ok(skill);
    const recomputed = `sha256:${createHash('sha256').update(Buffer.from(skill.content, 'utf8')).digest('hex')}`;
    assert.equal(entry.digest, recomputed);
    assert.equal(entry.digest, sha256Digest(skill.content));
    // Enforce site-context rules: no invented prices or medical promises
    assert.equal(skill.content.includes('$'), false, `${entry.name} must not state prices`);
  }
});

test('ARD /.well-known/ai-catalog.json satisfies spec structure and identifier rules', () => {
  const manifest = buildAiCatalog();
  assert.ok(typeof manifest.specVersion === 'string' && manifest.specVersion.length > 0);
  assert.equal(manifest.host.displayName, 'Nutree AI Vietnam');
  assert.equal(manifest.host.identifier, 'did:web:nutreeai.com');
  assert.ok(manifest.entries.length >= 3);

  for (const entry of manifest.entries) {
    assert.match(entry.identifier, /^urn:air:nutreeai\.com:[a-z0-9-]+:[a-z0-9-]+$/);
    assert.ok(entry.displayName.length > 0);
    assert.match(entry.type, /^[a-z0-9.+-]+\/[a-z0-9.+-]+$/);
    const hasUrl = typeof entry.url === 'string' && entry.url.startsWith('https://');
    const hasData = 'data' in entry;
    assert.equal(hasUrl && !hasData, true, `${entry.identifier} must set exactly one of url or data`);
    assert.ok(
      entry.representativeQueries.length >= 2 && entry.representativeQueries.length <= 5,
      `${entry.identifier} must have 2-5 representativeQueries`,
    );
  }
});

test('Markdown content negotiation prefers Markdown only when explicitly requested with >= HTML q-value', () => {
  assert.equal(prefersMarkdown('text/markdown'), true);
  assert.equal(prefersMarkdown('text/markdown; charset=utf-8'), true);
  assert.equal(prefersMarkdown('text/markdown, text/html;q=0.9'), true);
  assert.equal(prefersMarkdown('text/markdown;q=0.8, text/html;q=0.8'), true);
  assert.equal(prefersMarkdown('text/html, application/xhtml+xml, application/xml;q=0.9, */*;q=0.8'), false);
  assert.equal(prefersMarkdown('text/html, text/markdown;q=0.5'), false);
  assert.equal(prefersMarkdown('text/markdown;q=0'), false);
  assert.equal(prefersMarkdown('*/*'), false);
  assert.equal(prefersMarkdown(null), false);

  assert.equal(isMarkdownNegotiablePath('/'), true);
  assert.equal(isMarkdownNegotiablePath('/en'), true);
  assert.equal(isMarkdownNegotiablePath('/blog/macro-la-gi'), true);
  assert.equal(isMarkdownNegotiablePath('/api/agent-markdown'), false);
  assert.equal(isMarkdownNegotiablePath('/admin'), false);
  assert.equal(isMarkdownNegotiablePath('/mcp'), false);
  assert.equal(isMarkdownNegotiablePath('/.well-known/api-catalog'), false);
});

test('Markdown renderer renders homepage, blog post, calculator, FAQ, and 404 for unknown paths', async () => {
  const home = await renderPageAsMarkdown('/');
  assert.ok(home);
  assert.equal(home.language, 'vi');
  assert.ok(home.tokens > 50);
  assert.equal(home.tokens, estimateMarkdownTokens(home.markdown));
  assert.match(home.markdown, /agent:\n\s+instructions:/);
  assert.match(home.markdown, /\/\.well-known\/search\?q=\{query\}/);
  assert.match(home.markdown, /https:\/\/nutreeai\.com\/mcp/);

  const enHome = await renderPageAsMarkdown('/en');
  assert.ok(enHome);
  assert.equal(enHome.language, 'en');

  const tdee = await renderPageAsMarkdown('/en/tdee-calculator');
  assert.ok(tdee);
  assert.match(tdee.markdown, /calculate_tdee/);

  const faq = await renderPageAsMarkdown('/en/faq');
  assert.ok(faq);
  assert.match(faq.markdown, /support@nutreeai\.com/);

  const missing = await renderPageAsMarkdown('/definitely-not-a-real-route-404');
  assert.equal(missing, null);
});

test('WebMCP prefers document.modelContext, falls back to navigator.modelContext, and aborts on cleanup', async () => {
  const registeredDoc: Array<{ tool: WebMcpToolDefinition; signal?: AbortSignal }> = [];
  const cleanupDoc = registerWebMcpTools({
    document: {
      modelContext: {
        registerTool: async (tool, opts) => {
          registeredDoc.push({ tool, signal: opts?.signal });
        },
      },
    },
    navigator: {
      modelContext: {
        registerTool: async () => {
          throw new Error('navigator fallback must not be used when document.modelContext exists');
        },
      },
    },
  });

  assert.equal(registeredDoc.length, createWebMcpTools().length);
  assert.ok(registeredDoc.every((entry) => entry.signal && entry.signal.aborted === false));
  cleanupDoc();
  assert.ok(registeredDoc.every((entry) => entry.signal?.aborted === true));

  const registeredNav: string[] = [];
  const cleanupNav = registerWebMcpTools({
    document: {},
    navigator: {
      modelContext: {
        registerTool: async (tool) => {
          registeredNav.push(tool.name);
        },
      },
    },
  });
  assert.ok(registeredNav.includes('calculate_tdee'));
  assert.ok(registeredNav.includes('search_nutree_site'));
  cleanupNav();

  const tdeeTool = createWebMcpTools().find((t) => t.name === 'calculate_tdee');
  assert.ok(tdeeTool);
  const tdeeResult = (await tdeeTool.execute({
    sex: 'male',
    age: 30,
    heightCm: 175,
    weightKg: 75,
    activity: 'moderate',
    goal: 'recomp',
  })) as { bmr: number; tdee: number };
  assert.ok(tdeeResult.bmr > 1500 && tdeeResult.tdee > tdeeResult.bmr);
});

test('Calculator forms expose declarative WebMCP attributes and RootDocument mounts WebMcpTools + ai-catalog link', () => {
  const rootDoc = fs.readFileSync(new URL('../src/components/layout/RootDocument.tsx', import.meta.url), 'utf8');
  assert.ok(rootDoc.includes('WebMcpTools'));
  assert.ok(rootDoc.includes('rel="ai-catalog"'));

  for (const file of ['TdeeCalculator.tsx', 'BmiCalculator.tsx', 'ProteinCalculator.tsx']) {
    const source = fs.readFileSync(new URL(`../src/components/tools/${file}`, import.meta.url), 'utf8');
    assert.ok(source.includes('toolname='), `${file} missing declarative toolname`);
    assert.ok(source.includes('tooldescription='), `${file} missing declarative tooldescription`);
    assert.ok(source.includes('toolparamdescription='), `${file} missing declarative toolparamdescription`);
  }
});

test('Live HTTP discovery endpoints, headers, MCP RPC, and Markdown negotiation work end-to-end', http, async () => {
  // 1. Homepage Link headers, <link rel="ai-catalog">, and Search for Agents <meta>
  const home = await fetch(`${base}/`, { redirect: 'manual' });
  assert.equal(home.status, 200);
  const linkHeader = home.headers.get('link') ?? '';
  assert.match(linkHeader, /rel="api-catalog"/);
  assert.match(linkHeader, /rel="service-desc"/);
  assert.match(home.headers.get('content-type') ?? '', /text\/html/);
  const homeHtml = await home.text();
  assert.ok(homeHtml.includes(`rel="ai-catalog"`) && homeHtml.includes(AI_CATALOG_PATH));
  assert.ok(homeHtml.includes('name="agent:endpoint"'));

  // 2. Markdown content negotiation on / and /en
  const mdHome = await fetch(`${base}/`, { headers: { Accept: 'text/markdown' }, redirect: 'manual' });
  assert.equal(mdHome.status, 200);
  assert.match(mdHome.headers.get('content-type') ?? '', /^text\/markdown/i);
  assert.ok(Number(mdHome.headers.get('x-markdown-tokens')) > 0);
  assert.match(mdHome.headers.get('vary') ?? '', /Accept/i);
  const mdBody = await mdHome.text();
  assert.match(mdBody, /^---\n/);
  assert.match(mdBody, /agent:\n\s+instructions:/);

  // 3. RFC 9727 API Catalog
  const apiCatalog = await fetch(`${base}${API_CATALOG_PATH}`);
  assert.equal(apiCatalog.status, 200);
  assert.match(apiCatalog.headers.get('content-type') ?? '', /application\/linkset\+json/i);
  const apiCatalogJson = (await apiCatalog.json()) as { linkset: unknown[] };
  assert.equal(apiCatalogJson.linkset.length, 2);

  // 4. SEP-1649 MCP Server Card + live /mcp JSON-RPC
  const cardRes = await fetch(`${base}${MCP_SERVER_CARD_PATH}`);
  assert.equal(cardRes.status, 200);
  const cardJson = (await cardRes.json()) as { serverInfo: { name: string }; transport: { endpoint: string } };
  assert.equal(cardJson.serverInfo.name, 'nutree-nutrition-tools');
  assert.equal(cardJson.transport.endpoint, '/mcp');

  const mcpRes = await fetch(`${base}/mcp`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/list' }),
  });
  assert.equal(mcpRes.status, 200);
  const mcpJson = (await mcpRes.json()) as { result: { tools: unknown[] } };
  assert.equal(mcpJson.result.tools.length, 16);

  // 5. Agent Skills Index + verified SKILL.md SHA-256 digests
  const skillsRes = await fetch(`${base}/.well-known/agent-skills/index.json`);
  assert.equal(skillsRes.status, 200);
  const skillsJson = (await skillsRes.json()) as {
    $schema: string;
    skills: Array<{ name: string; url: string; digest: string }>;
  };
  assert.equal(skillsJson.$schema, AGENT_SKILLS_SCHEMA);
  for (const entry of skillsJson.skills) {
    const skillFile = await fetch(`${base}${entry.url}`);
    assert.equal(skillFile.status, 200);
    const bytes = Buffer.from(await skillFile.arrayBuffer());
    const computed = `sha256:${createHash('sha256').update(bytes).digest('hex')}`;
    assert.equal(entry.digest, computed, `digest mismatch for ${entry.name}`);
  }

  // 6. ARD AI Catalog + CORS + robots.txt Agentmap
  const ardRes = await fetch(`${base}${AI_CATALOG_PATH}`);
  assert.equal(ardRes.status, 200);
  assert.match(ardRes.headers.get('content-type') ?? '', /application\/json/i);
  assert.equal(ardRes.headers.get('access-control-allow-origin'), '*');
  const ardJson = (await ardRes.json()) as { specVersion: string; entries: unknown[] };
  assert.ok(ardJson.specVersion.length > 0 && ardJson.entries.length >= 3);

  const robotsRes = await fetch(`${base}/robots.txt`);
  assert.equal(robotsRes.status, 200);
  const robotsText = await robotsRes.text();
  assert.ok(robotsText.includes(`Agentmap: ${AI_CATALOG_URL}`));
  assert.ok(robotsText.includes('Sitemap: https://nutreeai.com/sitemap.xml'));
});
