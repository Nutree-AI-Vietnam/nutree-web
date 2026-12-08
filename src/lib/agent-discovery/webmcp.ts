import { calculateBmi } from '@/lib/bmi';
import {
  CALCULATOR_LANGUAGES,
  CALCULATOR_REGISTRY,
  calculatorPath,
  toolsIndexPath,
  type CalculatorLanguage,
  type CalculatorTool,
} from '@/lib/calculator-tools';
import { calculateMacros, isMacroGoal } from '@/lib/macro';
import { calculateMicronutrients, type IronDiet } from '@/lib/micronutrients';
import { calculateProtein, type ProteinProfile } from '@/lib/protein';
import { calculateTdee, type ActivityLevel, type Goal, type Sex } from '@/lib/tdee';
import { SEARCH_FOR_AGENTS_PATH, WEB_ORIGIN } from './constants';

const ESTIMATE_NOTE = 'Formula estimate for informational use, not medical advice.';

export interface WebMcpToolDefinition {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  annotations?: {
    readOnlyHint?: boolean;
  };
  execute: (input: Record<string, unknown>, context?: { signal?: AbortSignal }) => Promise<unknown>;
}

export interface WebMcpModelContext {
  registerTool: (tool: WebMcpToolDefinition, options?: { signal?: AbortSignal }) => Promise<unknown> | void;
}

export interface WebMcpHostEnvironment {
  document?: { modelContext?: WebMcpModelContext };
  navigator?: { modelContext?: WebMcpModelContext };
  navigate?: (path: string) => void;
  fetcher?: typeof fetch;
}

function isCalculatorLanguage(value: unknown): value is CalculatorLanguage {
  return typeof value === 'string' && CALCULATOR_LANGUAGES.some((lang) => lang === value);
}

function isCalculatorTool(value: unknown): value is CalculatorTool {
  return typeof value === 'string' && CALCULATOR_REGISTRY.some((entry) => entry.id === value);
}

const DESTINATION_PATHS: Record<string, (language: CalculatorLanguage) => string> = {
  home: (lang) => (lang === 'vi' ? '/' : `/${lang}`),
  tools: (lang) => toolsIndexPath(lang),
  blog: (lang) => (lang === 'vi' ? '/blog' : lang === 'ja' ? '/ja/blog' : '/en/blog'),
  research: (lang) => (lang === 'vi' ? '/research' : `/${lang}/research`),
  faq: (lang) => (lang === 'vi' ? '/faq' : `/${lang}/faq`),
  why: (lang) => (lang === 'vi' ? '/why' : `/${lang}/why`),
  contact: (lang) => (lang === 'vi' ? '/contact' : `/${lang}/contact`),
  privacy: (lang) => (lang === 'vi' ? '/privacy' : `/${lang}/privacy`),
  terms: (lang) => (lang === 'vi' ? '/terms' : `/${lang}/terms`),
  'delete-account': (lang) => (lang === 'vi' ? '/delete-account' : `/${lang}/delete-account`),
};

export function createWebMcpTools(options: {
  navigate?: (path: string) => void;
  fetcher?: typeof fetch;
} = {}): WebMcpToolDefinition[] {
  const navigate =
    options.navigate ??
    ((targetPath: string) => {
      if (typeof window !== 'undefined') {
        window.location.assign(targetPath);
      }
    });
  const fetcher = options.fetcher ?? (typeof fetch === 'function' ? fetch.bind(globalThis) : undefined);

  return [
    {
      name: 'calculate_tdee',
      description:
        'Calculate adult BMR (Mifflin-St Jeor), TDEE band (FAO/WHO/UNU 2004), daily calorie target, weekly calorie budget, and active protein range.',
      inputSchema: {
        type: 'object',
        properties: {
          sex: { type: 'string', enum: ['female', 'male'], description: 'Biological sex for BMR and calorie floor.' },
          age: { type: 'number', minimum: 18, maximum: 80, description: 'Age in years (18-80).' },
          heightCm: { type: 'number', minimum: 130, maximum: 220, description: 'Height in cm (130-220).' },
          weightKg: { type: 'number', minimum: 35, maximum: 250, description: 'Weight in kg (35-250).' },
          activity: { type: 'string', enum: ['light', 'moderate', 'vigorous'], description: 'FAO/WHO/UNU activity band.' },
          goal: { type: 'string', enum: ['cut', 'recomp', 'bulk'], description: 'Calorie goal adjustment.' },
        },
        required: ['sex', 'age', 'heightCm', 'weightKg', 'activity', 'goal'],
      },
      annotations: { readOnlyHint: true },
      execute: async (input) => {
        const result = calculateTdee({
          sex: (input.sex === 'male' ? 'male' : 'female') as Sex,
          age: Number(input.age),
          heightCm: Number(input.heightCm),
          weightKg: Number(input.weightKg),
          activity: (['light', 'moderate', 'vigorous'].includes(String(input.activity))
            ? input.activity
            : 'light') as ActivityLevel,
          goal: (['cut', 'recomp', 'bulk'].includes(String(input.goal)) ? input.goal : 'recomp') as Goal,
        });
        if (!result) return { error: 'Inputs outside adult limits (age 18-80, height 130-220 cm, weight 35-250 kg).' };
        return { ...result, disclaimer: ESTIMATE_NOTE, url: `${WEB_ORIGIN}/en/tdee-calculator` };
      },
    },
    {
      name: 'calculate_bmi',
      description:
        'Calculate adult BMI with WHO global category, WHO Asian action points, Japan JASSO category, China WS/T 428-2013 category, and healthy weight range.',
      inputSchema: {
        type: 'object',
        properties: {
          age: { type: 'number', minimum: 18, maximum: 100, description: 'Adult age in years (18-100).' },
          heightCm: { type: 'number', minimum: 120, maximum: 230, description: 'Height in cm (120-230).' },
          weightKg: { type: 'number', minimum: 30, maximum: 300, description: 'Weight in kg (30-300).' },
        },
        required: ['age', 'heightCm', 'weightKg'],
      },
      annotations: { readOnlyHint: true },
      execute: async (input) => {
        const result = calculateBmi({
          age: Number(input.age),
          heightCm: Number(input.heightCm),
          weightKg: Number(input.weightKg),
        });
        if (!result) return { error: 'Inputs outside adult limits (age 18-100, height 120-230 cm, weight 30-300 kg).' };
        return { ...result, disclaimer: ESTIMATE_NOTE, url: `${WEB_ORIGIN}/en/bmi-calculator` };
      },
    },
    {
      name: 'calculate_protein',
      description:
        'Calculate adult daily protein target in grams using FAO/WHO/UNU (general), PROT-AGE (older 65+), or ISSN (active training) references.',
      inputSchema: {
        type: 'object',
        properties: {
          weightKg: { type: 'number', minimum: 35, maximum: 250, description: 'Body weight in kg (35-250).' },
          profile: { type: 'string', enum: ['general', 'older', 'active'], description: 'Reference population.' },
        },
        required: ['weightKg', 'profile'],
      },
      annotations: { readOnlyHint: true },
      execute: async (input) => {
        const profile = (['general', 'older', 'active'].includes(String(input.profile))
          ? input.profile
          : 'general') as ProteinProfile;
        const result = calculateProtein({ weightKg: Number(input.weightKg), profile });
        if (!result) return { error: 'Weight outside adult limits (35-250 kg).' };
        return { ...result, disclaimer: ESTIMATE_NOTE, url: `${WEB_ORIGIN}/en/protein-calculator` };
      },
    },
    {
      name: 'calculate_macros',
      description: 'Split daily calories into protein, carbs, and fat grams with adult AMDR checks.',
      inputSchema: {
        type: 'object',
        properties: {
          calories: { type: 'number', minimum: 1000, maximum: 6000, description: 'Daily calorie target in kcal.' },
          weightKg: { type: 'number', minimum: 35, maximum: 250, description: 'Body weight in kg.' },
          goal: { type: 'string', enum: ['maintain', 'lose', 'build'], description: 'Nutrition goal.' },
        },
        required: ['calories', 'weightKg', 'goal'],
      },
      annotations: { readOnlyHint: true },
      execute: async (input) => {
        const goal = typeof input.goal === 'string' && isMacroGoal(input.goal) ? input.goal : 'maintain';
        const result = calculateMacros({
          calories: Number(input.calories),
          weightKg: Number(input.weightKg),
          goal,
        });
        if (!result) return { error: 'Inputs outside limits (calories 1000-6000 kcal, weight 35-250 kg).' };
        return { ...result, disclaimer: ESTIMATE_NOTE, url: `${WEB_ORIGIN}/en/macro-calculator` };
      },
    },
    {
      name: 'calculate_micronutrients',
      description:
        'Look up daily iron, fiber, potassium, sodium and added-sugar targets, plus other vitamins and minerals, from Vietnam 2016 recommended intakes by age, sex and diet.',
      inputSchema: {
        type: 'object',
        properties: {
          sex: { type: 'string', enum: ['female', 'male'], description: 'Sex.' },
          age: { type: 'integer', minimum: 12, maximum: 120, description: 'Age in whole years (12-120).' },
          diet: { type: 'string', enum: ['mixed', 'plant'], description: 'mixed = 15% iron absorption; plant = 10%.' },
        },
        required: ['sex', 'age', 'diet'],
      },
      annotations: { readOnlyHint: true },
      execute: async (input) => {
        const sex = input.sex === 'female' || input.sex === 'male' ? input.sex : null;
        const diet: IronDiet | null = input.diet === 'mixed' || input.diet === 'plant' ? input.diet : null;
        if (!sex || !diet) return { error: 'sex must be female or male, and diet must be mixed or plant.' };
        const result = calculateMicronutrients({ sex, age: Number(input.age), diet });
        if (!result) return { error: 'Age must be a whole number from 12 to 120.' };
        return { nutrients: result, disclaimer: ESTIMATE_NOTE, url: `${WEB_ORIGIN}/en/micronutrient-calculator` };
      },
    },
    {
      name: 'list_health_calculators',
      description: 'List all 14 public Nutree nutrition and health calculators and their localized URLs.',
      inputSchema: {
        type: 'object',
        properties: {
          language: {
            type: 'string',
            enum: [...CALCULATOR_LANGUAGES],
            description: 'Target language code (vi, en, es, fr, de, ja, zh). Defaults to en.',
          },
        },
      },
      annotations: { readOnlyHint: true },
      execute: async (input) => {
        const language: CalculatorLanguage = isCalculatorLanguage(input.language) ? input.language : 'en';
        return {
          language,
          indexUrl: `${WEB_ORIGIN}${toolsIndexPath(language)}`,
          calculators: CALCULATOR_REGISTRY.map((entry) => ({
            id: entry.id,
            group: entry.group,
            path: calculatorPath(entry.id, language),
            url: `${WEB_ORIGIN}${calculatorPath(entry.id, language)}`,
          })),
        };
      },
    },
    {
      name: 'search_nutree_site',
      description: 'Search Nutree nutrition articles, calorie guides, FAQ answers, and policies via Search for Agents.',
      inputSchema: {
        type: 'object',
        properties: {
          query: { type: 'string', minLength: 1, maxLength: 500, description: 'Keywords or natural-language question.' },
        },
        required: ['query'],
      },
      annotations: { readOnlyHint: true },
      execute: async (input, context) => {
        const query = typeof input.query === 'string' ? input.query.trim() : '';
        if (!query) return { error: 'query must be a non-empty string.' };
        if (!fetcher) return { error: 'fetch is unavailable in this environment.' };

        const response = await fetcher(`${SEARCH_FOR_AGENTS_PATH}?q=${encodeURIComponent(query)}`, {
          headers: { Accept: 'text/markdown' },
          signal: context?.signal,
        });
        const markdown = await response.text();
        return { status: response.status, query, markdown };
      },
    },
    {
      name: 'navigate_nutree_page',
      description:
        'Navigate the browser to a Nutree page (home, tools, blog, research, faq, why, contact, privacy, terms, delete-account, or any calculator id).',
      inputSchema: {
        type: 'object',
        properties: {
          destination: {
            type: 'string',
            description: 'Page key (home, tools, blog, research, faq, why, contact, privacy, terms, delete-account) or calculator id (e.g. tdee, bmi, protein).',
          },
          language: {
            type: 'string',
            enum: [...CALCULATOR_LANGUAGES],
            description: 'Language code (vi, en, es, fr, de, ja, zh). Defaults to en.',
          },
        },
        required: ['destination'],
      },
      execute: async (input) => {
        const language: CalculatorLanguage = isCalculatorLanguage(input.language) ? input.language : 'en';
        const destination = String(input.destination ?? '').trim().toLowerCase();
        let targetPath: string | null = null;

        if (destination in DESTINATION_PATHS) {
          targetPath = DESTINATION_PATHS[destination](language);
        } else if (isCalculatorTool(destination)) {
          targetPath = calculatorPath(destination, language);
        }

        if (!targetPath) {
          return { error: `Unknown destination "${destination}".` };
        }
        navigate(targetPath);
        return { navigatedTo: targetPath, url: `${WEB_ORIGIN}${targetPath}` };
      },
    },
  ];
}

/**
 * Feature-detect `document.modelContext` first, then fall back to older Chrome builds'
 * `navigator.modelContext`, register all Nutree WebMCP tools with an AbortController signal,
 * and return a cleanup function that aborts the registrations.
 */
export function registerWebMcpTools(env: WebMcpHostEnvironment = {}): () => void {
  const doc = env.document ?? (typeof document !== 'undefined' ? (document as Document & { modelContext?: WebMcpModelContext }) : undefined);
  const nav = env.navigator ?? (typeof navigator !== 'undefined' ? (navigator as Navigator & { modelContext?: WebMcpModelContext }) : undefined);
  const modelContext = doc?.modelContext ?? nav?.modelContext;

  if (!modelContext || typeof modelContext.registerTool !== 'function') {
    return () => {};
  }

  const controller = new AbortController();
  const tools = createWebMcpTools({ navigate: env.navigate, fetcher: env.fetcher });

  for (const tool of tools) {
    try {
      Promise.resolve(modelContext.registerTool(tool, { signal: controller.signal })).catch(() => {
        // Ignore registration rejections in partial or older WebMCP implementations.
      });
    } catch {
      // Ignore synchronous registration errors in experimental browser builds.
    }
  }

  return () => {
    controller.abort();
  };
}
