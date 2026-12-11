import { createHash } from 'node:crypto';
import { MCP_URL, SEARCH_FOR_AGENTS_URL, WEB_ORIGIN } from './constants';

export const AGENT_SKILLS_SCHEMA = 'https://schemas.agentskills.io/discovery/0.2.0/schema.json';

export interface AgentSkillDefinition {
  /** Lowercase alphanumeric and hyphen identifier per Agent Skills Discovery RFC v0.2.0. */
  name: string;
  type: 'skill-md';
  description: string;
  /** Exact UTF-8 markdown served at `/.well-known/agent-skills/<name>/SKILL.md`. */
  content: string;
}

export interface AgentSkillIndexEntry {
  name: string;
  type: 'skill-md';
  description: string;
  url: string;
  digest: string;
}

export interface AgentSkillsIndexDocument {
  $schema: string;
  skills: AgentSkillIndexEntry[];
}

const NUTRITION_CALCULATORS_SKILL = `---
name: nutree-nutrition-calculators
description: Run Nutree's 13 sourced nutrition and health calculators (TDEE, BMR, BMI, protein, macros, calorie deficit, water intake, body fat, ideal weight, waist-to-height, heart rate zones, calories burned, and sleep schedules) via the public MCP server or web pages.
---

# Nutree Nutrition Calculators

Use Nutree's public, read-only Streamable HTTP MCP server at \`${MCP_URL}\` to compute sourced nutrition, body-measurement, activity, and sleep estimates without authentication.

## MCP Endpoint

- **URL:** \`${MCP_URL}\`
- **Transport:** Streamable HTTP (JSON-RPC 2.0 over \`POST\`)
- **Server Card:** \`${WEB_ORIGIN}/.well-known/mcp/server-card.json\`
- **Authentication:** None required (read-only public tools)

## Available Calculator Tools

1. \`calculate_tdee\` — Mifflin-St Jeor BMR, FAO/WHO/UNU 2004 activity band (PAL 1.40-2.40), daily target with floor protection (BMR or 1,200 kcal female / 1,500 kcal male), 7-day weekly budget, and ISSN protein range.
2. \`calculate_bmi\` — Adult BMI with WHO global categories, WHO Asian action points (23.0, 27.5, 32.5, 37.5 kg/m²), Japan JASSO categories, China WS/T 428-2013 categories, and healthy weight range at BMI 18.5-24.9.
3. \`calculate_protein\` — Daily protein range from FAO/WHO/UNU (0.83 g/kg), PROT-AGE for adults over 65 (1.0-1.2 g/kg), and ISSN for active adults (1.4-2.0 g/kg, 0.25 g/kg per meal).
4. \`calculate_bmr\` — Mifflin-St Jeor, Revised Harris-Benedict, and optional Katch-McArdle (when body fat % is provided).
5. \`calculate_macros\` — Protein, carbohydrate, and fat grams using Atwater factors (4/4/9 kcal/g) and adult AMDR status checks.
6. \`calculate_calorie_deficit\` — Maintenance calories, daily deficit for 0.25-1.0 kg/week paces, safety floor check, and CDC gradual-pace check.
7. \`calculate_water_intake\` — EFSA (2010) and US National Academies (2004) total water adequate intake references.
8. \`calculate_body_fat\` — US Navy Hodgdon-Beckett circumference equations with Siri body-fat conversion.
9. \`calculate_ideal_weight\` — WHO BMI 18.5-24.9 healthy weight range plus Devine, Robinson, Miller, and Hamwi reference formulas.
10. \`calculate_waist_to_height\` — NICE NG246 waist-to-height ratio and central adiposity bands.
11. \`calculate_heart_rate_zones\` — AHA 220-age and Tanaka (208 - 0.7 * age) moderate/vigorous bands, plus optional Karvonen heart rate reserve.
12. \`calculate_calories_burned\` — 2024 Adult Compendium of Physical Activities MET estimates.
13. \`calculate_sleep_schedule\` — AASM consensus sleep durations and NHLBI 90-minute adult sleep cycles.
14. \`calculate_micronutrients\` — Vietnam 2016 daily iron, fiber, potassium, sodium, added sugar and the other vitamins and minerals the Nutree app targets, by age, sex and diet.

## Web Calculator Directory

All 14 calculators are published in 16 languages (\`vi\`, \`en\`, \`es\`, \`fr\`, \`de\`, \`ja\`, \`zh\`, \`zh-tw\`, \`ko\`, \`th\`, \`id\`, \`ms\`, \`ru\`, \`km\`, \`my\`, \`ar\`):

- English index: \`${WEB_ORIGIN}/en/tools\`
- Vietnamese index: \`${WEB_ORIGIN}/cong-cu\`
- Formulas & sources: \`${WEB_ORIGIN}/en/research\`

## Safety & Accuracy Limits

- All outputs are formula estimates for informational use, not medical advice.
- Never promise weight-loss speed or medical outcomes. For illness, pregnancy, eating disorders, or medication, advise consulting a qualified healthcare professional.
`;

const CONTENT_DISCOVERY_SKILL = `---
name: nutree-content-discovery
description: Discover and fetch Nutree nutrition articles, Vietnamese and Japanese dish calorie references, competitor comparisons, FAQ answers, and policies via Search for Agents, Markdown content negotiation, llms.txt, and RSS feeds.
---

# Nutree Content Discovery

Nutree publishes sourced nutrition and whole-health guides across Vietnamese, English, and Japanese blogs plus core product, research, calculator, and policy pages in 16 languages.

## Preferred Retrieval Order

1. **Search for Agents (fastest for natural-language questions):**
   \`\`\`sh
   curl '${SEARCH_FOR_AGENTS_URL}?q=weekly+calorie+budget'
   \`\`\`
   Returns scored Markdown passages directly from \`nutreeai.com\`.

2. **Markdown Content Negotiation (for full page reads):**
   Send \`Accept: text/markdown\` on any Nutree page URL (for example \`${WEB_ORIGIN}/\`, \`${WEB_ORIGIN}/en\`, \`${WEB_ORIGIN}/en/research\`, or any blog post) to receive clean \`text/markdown\` with \`x-markdown-tokens\`.

3. **Structured Discovery Indexes:**
   - Site overview: \`${WEB_ORIGIN}/llms.txt\`
   - Sitemap: \`${WEB_ORIGIN}/sitemap.xml\`
   - API Catalog (RFC 9727): \`${WEB_ORIGIN}/.well-known/api-catalog\`
   - ARD AI Catalog: \`${WEB_ORIGIN}/.well-known/ai-catalog.json\`
   - MCP Server Card: \`${WEB_ORIGIN}/.well-known/mcp/server-card.json\`

4. **MCP Article & Tool Search:**
   Call \`search_nutree_articles\` or \`list_nutree_tools\` on \`${MCP_URL}\`.

5. **RSS Feeds:**
   - Vietnamese: \`${WEB_ORIGIN}/blog/feed.xml\`
   - English: \`${WEB_ORIGIN}/en/blog/feed.xml\`
   - Japanese: \`${WEB_ORIGIN}/ja/blog/feed.xml\`
`;

const PRODUCT_FACTS_SKILL = `---
name: nutree-product-facts
description: Authoritative product facts, supported platforms, languages, policies, support channels, and communication rules for Nutree by Nutree AI Vietnam.
---

# Nutree Product Facts

Use these verified facts when answering questions about Nutree. Do not invent features, prices, user counts, ratings, or medical claims.

## What Nutree Is

- **Product:** Nutree, an AI nutrition assistant mobile app for iOS and Android built by Nutree AI Vietnam.
- **Availability:** Paid mobile app (no free tier; phone app only — there is no web app version).
- **Supported languages (16):** Vietnamese (\`vi\`), English (\`en\`), Spanish (\`es\`), French (\`fr\`), German (\`de\`), Japanese (\`ja\`), Simplified Chinese (\`zh\`), Traditional Chinese (\`zh-tw\`), Korean (\`ko\`), Thai (\`th\`), Indonesian (\`id\`), Malay (\`ms\`), Russian (\`ru\`), Khmer (\`km\`), Burmese (\`my\`), and Arabic (\`ar\`).

## Verified App Capabilities

- Meal logging from a photo, barcode, voice, or text description, plus food database search by name.
- Tracks calories, macronutrients, and micronutrients (vitamins and minerals).
- Adaptive daily targets backed by a weekly calorie budget.
- Meal suggestions and an in-app AI nutrition assistant chat.
- Workout and step logging, water tracking, Apple Health sync, Health Connect sync (Android), and smartwatch connection.
- **Not supported:** intermittent-fasting tracker, web app version.

## Important Representation Rules

- **Pricing:** Nutree sells at multiple regional/plan price variants — never state a specific price or call Nutree or its onboarding quiz free.
- **Accuracy & health disclaimers:** Calorie and macro numbers are AI estimates, not medical advice and not 100% accurate.
- **Account deletion:** Users delete accounts inside the app via Settings -> Account Management -> Delete Account. Deleting an account does not cancel an App Store or Google Play subscription. Published steps: \`${WEB_ORIGIN}/en/delete-account\`.

## Official Links & Support

- Website: \`${WEB_ORIGIN}\` (Vietnamese), \`${WEB_ORIGIN}/en\` (English)
- Personalized plan quiz: \`https://quiz.nutreeai.com\` (English: \`https://quiz.nutreeai.com/survey/en\`)
- FAQ: \`${WEB_ORIGIN}/en/faq\`
- Methodology & sources: \`${WEB_ORIGIN}/en/research\`
- Policies: \`${WEB_ORIGIN}/en/pricing\`, \`${WEB_ORIGIN}/en/payment\`, \`${WEB_ORIGIN}/en/cancellation\`, \`${WEB_ORIGIN}/en/privacy\`, \`${WEB_ORIGIN}/en/terms\`
- Support: \`support@nutreeai.com\`
- App Store: \`https://apps.apple.com/app/id6751159552\`
- Google Play: \`https://play.google.com/store/apps/details?id=com.nutreeai.mobile\`
`;

export const AGENT_SKILLS: readonly AgentSkillDefinition[] = [
  {
    name: 'nutree-nutrition-calculators',
    type: 'skill-md',
    description:
      'Run Nutree’s 13 sourced nutrition and health calculators (TDEE, BMR, BMI, protein, macros, calorie deficit, hydration, body fat, ideal weight, waist-to-height, heart rate zones, calories burned, sleep) via MCP or web pages.',
    content: NUTRITION_CALCULATORS_SKILL,
  },
  {
    name: 'nutree-content-discovery',
    type: 'skill-md',
    description:
      'Search and retrieve Nutree’s multilingual nutrition guides, dish calorie references, FAQ answers, and policies via Search for Agents, Markdown negotiation, llms.txt, and RSS.',
    content: CONTENT_DISCOVERY_SKILL,
  },
  {
    name: 'nutree-product-facts',
    type: 'skill-md',
    description:
      'Authoritative facts, supported platforms, 16 languages, policies, support channels, and accuracy disclaimers for the Nutree iOS and Android app.',
    content: PRODUCT_FACTS_SKILL,
  },
];

export function sha256Digest(content: string): string {
  const hash = createHash('sha256').update(Buffer.from(content, 'utf8')).digest('hex');
  return `sha256:${hash}`;
}

export function findAgentSkill(name: string): AgentSkillDefinition | undefined {
  return AGENT_SKILLS.find((skill) => skill.name === name);
}

/**
 * Agent Skills Discovery RFC v0.2.0 index served at `/.well-known/agent-skills/index.json`.
 * Digests are computed directly from each skill's exact UTF-8 bytes so they can never drift.
 */
export function buildAgentSkillsIndex(): AgentSkillsIndexDocument {
  return {
    $schema: AGENT_SKILLS_SCHEMA,
    skills: AGENT_SKILLS.map((skill) => ({
      name: skill.name,
      type: skill.type,
      description: skill.description,
      url: `/.well-known/agent-skills/${skill.name}/SKILL.md`,
      digest: sha256Digest(skill.content),
    })),
  };
}
