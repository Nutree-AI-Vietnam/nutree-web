import fs from 'node:fs';
import path from 'node:path';
import { getAllPosts } from '@/lib/blog';
import { BLOG_LOCALE_LIST, isBlogLocale, type BlogLocale } from '@/lib/blog-locales';
import { calculateBmi } from '@/lib/bmi';
import { calculateBmr } from '@/lib/bmr';
import { calculateBodyFat } from '@/lib/body-fat';
import {
  CALCULATOR_LANGUAGES,
  CALCULATOR_REGISTRY,
  calculatorPath,
  toolsIndexPath,
  type CalculatorLanguage,
} from '@/lib/calculator-tools';
import { calculateCalorieDeficit, isPace, PACES } from '@/lib/calorie-deficit';
import { ACTIVITIES, calculateCaloriesBurned, isActivity } from '@/lib/calories-burned';
import { calculateHeartRateZones } from '@/lib/heart-rate-zones';
import { calculateIdealWeight } from '@/lib/ideal-weight';
import { calculateMacros, isMacroGoal } from '@/lib/macro';
import { calculateMicronutrients, type IronDiet } from '@/lib/micronutrients';
import { calculateProtein, type ProteinProfile } from '@/lib/protein';
import { AGE_GROUPS, calculateSleepTimes, formatClock, isAgeGroup, type SleepMode } from '@/lib/sleep';
import { calculateTdee, type ActivityLevel, type Goal, type Sex } from '@/lib/tdee';
import { calculateWaistToHeight } from '@/lib/waist-to-height';
import { calculateWater, isWaterGroup, WATER_GROUPS } from '@/lib/water-intake';
import { WEB_ORIGIN } from './constants';
import { MCP_PROTOCOL_VERSION, MCP_SERVER_INFO } from './mcp-server-card';

const SUPPORTED_PROTOCOL_VERSIONS = new Set(['2025-06-18', '2025-03-26', '2024-11-05']);
const HEALTH_DISCLAIMER =
  'Informational estimate based on published scientific formulas, not medical advice. Consult a qualified healthcare professional for medical conditions, pregnancy, eating disorders, or medication.';

export interface JsonRpcRequest {
  jsonrpc: '2.0';
  id?: string | number | null;
  method: string;
  params?: Record<string, unknown>;
}

export interface JsonRpcResponse {
  jsonrpc: '2.0';
  id: string | number | null;
  result?: unknown;
  error?: {
    code: number;
    message: string;
    data?: unknown;
  };
}

export interface McpToolDescriptor {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  annotations?: {
    readOnlyHint?: boolean;
    idempotentHint?: boolean;
    openWorldHint?: boolean;
  };
}

export interface McpResourceDescriptor {
  uri: string;
  name: string;
  description: string;
  mimeType: string;
}

const READ_ONLY_ANNOTATIONS = {
  readOnlyHint: true,
  idempotentHint: true,
  openWorldHint: false,
} as const;

export const MCP_TOOLS: readonly McpToolDescriptor[] = [
  {
    name: 'calculate_tdee',
    description:
      'Estimate adult BMR (Mifflin-St Jeor), TDEE band (FAO/WHO/UNU 2004 PAL), daily calorie target with safety floor, 7-day weekly calorie budget, and active protein range (ISSN).',
    inputSchema: {
      type: 'object',
      properties: {
        sex: { type: 'string', enum: ['female', 'male'], description: 'Biological sex for Mifflin-St Jeor and minimum floor.' },
        age: { type: 'number', minimum: 18, maximum: 80, description: 'Age in years (18-80).' },
        heightCm: { type: 'number', minimum: 130, maximum: 220, description: 'Height in centimetres (130-220).' },
        weightKg: { type: 'number', minimum: 35, maximum: 250, description: 'Weight in kilograms (35-250).' },
        activity: { type: 'string', enum: ['light', 'moderate', 'vigorous'], description: 'FAO/WHO/UNU lifestyle activity band.' },
        goal: { type: 'string', enum: ['cut', 'recomp', 'bulk'], description: 'Goal adjustment: cut (-300 kcal), recomp (0), bulk (+300 kcal).' },
      },
      required: ['sex', 'age', 'heightCm', 'weightKg', 'activity', 'goal'],
      additionalProperties: false,
    },
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: 'calculate_bmi',
    description:
      'Compute adult Body Mass Index (kg/m²) with WHO global categories, WHO Asian action points (23/27.5/32.5/37.5), Japan JASSO category, China WS/T 428-2013 category, and healthy weight range.',
    inputSchema: {
      type: 'object',
      properties: {
        age: { type: 'number', minimum: 18, maximum: 100, description: 'Adult age in years (18-100).' },
        heightCm: { type: 'number', minimum: 120, maximum: 230, description: 'Height in centimetres (120-230).' },
        weightKg: { type: 'number', minimum: 30, maximum: 300, description: 'Weight in kilograms (30-300).' },
      },
      required: ['age', 'heightCm', 'weightKg'],
      additionalProperties: false,
    },
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: 'calculate_protein',
    description:
      'Estimate daily adult protein intake in grams from body weight using FAO/WHO/UNU (general), PROT-AGE (older, 65+), or ISSN (active training, including per-meal dose).',
    inputSchema: {
      type: 'object',
      properties: {
        weightKg: { type: 'number', minimum: 35, maximum: 250, description: 'Body weight in kilograms (35-250).' },
        profile: {
          type: 'string',
          enum: ['general', 'older', 'active'],
          description: 'Reference group: general adults (0.83 g/kg), adults over 65 (1.0-1.2 g/kg), or active training (1.4-2.0 g/kg).',
        },
      },
      required: ['weightKg', 'profile'],
      additionalProperties: false,
    },
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: 'calculate_bmr',
    description:
      'Estimate adult Basal Metabolic Rate using Mifflin-St Jeor, Revised Harris-Benedict, and optionally Katch-McArdle when body fat percentage is supplied.',
    inputSchema: {
      type: 'object',
      properties: {
        sex: { type: 'string', enum: ['female', 'male'] },
        age: { type: 'number', minimum: 18, maximum: 80 },
        heightCm: { type: 'number', minimum: 130, maximum: 220 },
        weightKg: { type: 'number', minimum: 35, maximum: 250 },
        bodyFatPercent: { type: 'number', minimum: 3, maximum: 60, description: 'Optional body fat percentage (3-60) for Katch-McArdle.' },
      },
      required: ['sex', 'age', 'heightCm', 'weightKg'],
      additionalProperties: false,
    },
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: 'calculate_macros',
    description:
      'Split a daily calorie target into protein, carbohydrate, and fat grams using Atwater factors (4/4/9 kcal/g) and evaluate adult AMDR ranges.',
    inputSchema: {
      type: 'object',
      properties: {
        calories: { type: 'number', minimum: 1000, maximum: 6000, description: 'Daily energy intake in kcal (1000-6000).' },
        weightKg: { type: 'number', minimum: 35, maximum: 250, description: 'Body weight in kilograms (35-250).' },
        goal: { type: 'string', enum: ['maintain', 'lose', 'build'], description: 'Macro goal: maintain, lose fat, or build muscle.' },
      },
      required: ['calories', 'weightKg', 'goal'],
      additionalProperties: false,
    },
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: 'calculate_calorie_deficit',
    description:
      'Estimate maintenance calories and daily calorie deficit for a target weight-loss pace (0.25, 0.5, 0.75, or 1 kg/week) with minimum floor and CDC gradual-pace checks.',
    inputSchema: {
      type: 'object',
      properties: {
        sex: { type: 'string', enum: ['female', 'male'] },
        age: { type: 'number', minimum: 18, maximum: 80 },
        heightCm: { type: 'number', minimum: 130, maximum: 220 },
        weightKg: { type: 'number', minimum: 35, maximum: 250 },
        activity: { type: 'string', enum: ['light', 'moderate', 'vigorous'] },
        pace: { type: 'number', enum: [...PACES], description: 'Target pace in kg per week (0.25, 0.5, 0.75, or 1).' },
      },
      required: ['sex', 'age', 'heightCm', 'weightKg', 'activity', 'pace'],
      additionalProperties: false,
    },
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: 'calculate_water_intake',
    description:
      'Return EFSA (2010) and US National Academies (2004) adequate total daily water intake references (beverages + food moisture).',
    inputSchema: {
      type: 'object',
      properties: {
        group: {
          type: 'string',
          enum: [...WATER_GROUPS],
          description: 'Adult reference group: woman, man, pregnant, or breastfeeding.',
        },
      },
      required: ['group'],
      additionalProperties: false,
    },
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: 'calculate_body_fat',
    description:
      'Estimate body fat percentage using the US Navy Hodgdon-Beckett circumference equations and Siri conversion, with optional fat and lean mass split.',
    inputSchema: {
      type: 'object',
      properties: {
        sex: { type: 'string', enum: ['female', 'male'] },
        heightCm: { type: 'number', minimum: 120, maximum: 230 },
        neckCm: { type: 'number', minimum: 20, maximum: 70 },
        waistCm: { type: 'number', minimum: 40, maximum: 250 },
        hipCm: { type: 'number', minimum: 50, maximum: 250, description: 'Required when sex is female.' },
        weightKg: { type: 'number', minimum: 30, maximum: 300, description: 'Optional body weight to compute fat and lean mass.' },
      },
      required: ['sex', 'heightCm', 'neckCm', 'waistCm'],
      additionalProperties: false,
    },
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: 'calculate_ideal_weight',
    description:
      'Compute the WHO BMI 18.5-24.9 healthy weight range, WHO Asian BMI 23.0 weight point, and Devine/Robinson/Miller/Hamwi reference formulas.',
    inputSchema: {
      type: 'object',
      properties: {
        sex: { type: 'string', enum: ['female', 'male'] },
        heightCm: { type: 'number', minimum: 120, maximum: 230 },
      },
      required: ['sex', 'heightCm'],
      additionalProperties: false,
    },
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: 'calculate_waist_to_height',
    description:
      'Compute waist-to-height ratio and NICE NG246 central adiposity band (healthy < 0.5, increased 0.5-0.59, high >= 0.6).',
    inputSchema: {
      type: 'object',
      properties: {
        waistCm: { type: 'number', minimum: 40, maximum: 250 },
        heightCm: { type: 'number', minimum: 120, maximum: 230 },
      },
      required: ['waistCm', 'heightCm'],
      additionalProperties: false,
    },
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: 'calculate_heart_rate_zones',
    description:
      'Estimate maximum heart rate (AHA 220-age and Tanaka 208-0.7*age), moderate (50-70%) and vigorous (70-85%) zones, plus optional Karvonen heart rate reserve ranges.',
    inputSchema: {
      type: 'object',
      properties: {
        age: { type: 'integer', minimum: 18, maximum: 80 },
        resting: { type: 'integer', minimum: 30, maximum: 120, description: 'Optional resting heart rate in bpm for Karvonen reserve zones.' },
      },
      required: ['age'],
      additionalProperties: false,
    },
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: 'calculate_calories_burned',
    description:
      'Estimate gross calories burned during physical activities using MET codes from the 2024 Adult Compendium of Physical Activities.',
    inputSchema: {
      type: 'object',
      properties: {
        weightKg: { type: 'number', minimum: 35, maximum: 250 },
        activity: { type: 'string', enum: ACTIVITIES.map((a) => a.id), description: 'Activity identifier from the 2024 Compendium.' },
        minutes: { type: 'number', minimum: 1, maximum: 600 },
      },
      required: ['weightKg', 'activity', 'minutes'],
      additionalProperties: false,
    },
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: 'calculate_sleep_schedule',
    description:
      'Compute recommended bedtimes or wake-up times from AASM sleep-duration consensus and NHLBI 90-minute adult sleep cycles.',
    inputSchema: {
      type: 'object',
      properties: {
        ageGroup: { type: 'string', enum: [...AGE_GROUPS], description: 'Age group: child (6-12), teen (13-18), or adult (18+).' },
        mode: { type: 'string', enum: ['wake', 'bed'], description: "'wake' computes bedtimes for a target wake time; 'bed' computes wake times from a bedtime." },
        clock: { type: 'string', pattern: '^([01]\\d|2[0-3]):[0-5]\\d$', description: '24-hour clock time in HH:MM format (e.g. 07:00).' },
        latencyMinutes: { type: 'integer', minimum: 0, maximum: 120, default: 15, description: 'Minutes to fall asleep (0-120).' },
      },
      required: ['ageGroup', 'mode', 'clock'],
      additionalProperties: false,
    },
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: 'calculate_micronutrients',
    description:
      'Look up daily iron, fiber, potassium, sodium and added-sugar targets, plus other vitamins and minerals, from Vietnam 2016 recommended intakes by age, sex and diet. Home-card amounts are rounded to whole numbers.',
    inputSchema: {
      type: 'object',
      properties: {
        sex: { type: 'string', enum: ['female', 'male'], description: 'Sex. Only male uses the male column; any other value is rejected.' },
        age: { type: 'integer', minimum: 12, maximum: 120, description: 'Age in whole years, from 12 to 120.' },
        diet: {
          type: 'string',
          enum: ['mixed', 'plant'],
          description: "mixed uses the 15% iron absorption column. plant (vegetarian or vegan) uses the 10% column.",
        },
      },
      required: ['sex', 'age', 'diet'],
      additionalProperties: false,
    },
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: 'list_nutree_tools',
    description: 'List all 14 public Nutree nutrition and health calculators with canonical URLs in any supported language.',
    inputSchema: {
      type: 'object',
      properties: {
        language: {
          type: 'string',
          enum: [...CALCULATOR_LANGUAGES],
          default: 'en',
          description: 'Language code (vi, en, es, fr, de, ja, zh).',
        },
      },
      additionalProperties: false,
    },
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: 'search_nutree_articles',
    description:
      'Search Nutree’s published nutrition, food-calorie, and whole-health blog articles by keyword and optional language.',
    inputSchema: {
      type: 'object',
      properties: {
        query: { type: 'string', minLength: 1, maxLength: 200, description: 'Search keywords (e.g. "pho", "TDEE", "protein", "onigiri").' },
        locale: { type: 'string', enum: [...BLOG_LOCALE_LIST], description: 'Optional blog locale filter (vi, en, es, fr, de, ja, zh).' },
        limit: { type: 'integer', minimum: 1, maximum: 20, default: 5, description: 'Maximum number of matching articles to return.' },
      },
      required: ['query'],
      additionalProperties: false,
    },
    annotations: READ_ONLY_ANNOTATIONS,
  },
];

export const MCP_RESOURCES: readonly McpResourceDescriptor[] = [
  {
    uri: 'nutree://llms.txt',
    name: 'Nutree llms.txt',
    description: 'Canonical Nutree overview, product links, calculators, blogs, policies, and contact links.',
    mimeType: 'text/markdown',
  },
  {
    uri: 'nutree://tools',
    name: 'Nutree Calculators Directory',
    description: 'JSON directory of all 14 Nutree nutrition and health calculators across 15 languages.',
    mimeType: 'application/json',
  },
  {
    uri: 'nutree://about',
    name: 'Nutree Verified Product Facts',
    description: 'Authoritative facts, supported platforms, 15 languages, and accuracy disclaimers for Nutree.',
    mimeType: 'text/markdown',
  },
];

function toolSuccess(payload: Record<string, unknown>) {
  return {
    content: [{ type: 'text', text: JSON.stringify(payload, null, 2) }],
    structuredContent: payload,
    isError: false,
  };
}

function toolError(message: string) {
  return {
    content: [{ type: 'text', text: message }],
    isError: true,
  };
}

function asNumber(value: unknown): number {
  return typeof value === 'number' && Number.isFinite(value) ? value : Number.NaN;
}

function asSex(value: unknown): Sex | null {
  return value === 'male' || value === 'female' ? value : null;
}

function asActivity(value: unknown): ActivityLevel | null {
  return value === 'light' || value === 'moderate' || value === 'vigorous' ? value : null;
}

function asGoal(value: unknown): Goal | null {
  return value === 'cut' || value === 'recomp' || value === 'bulk' ? value : null;
}

function asProteinProfile(value: unknown): ProteinProfile | null {
  return value === 'general' || value === 'older' || value === 'active' ? value : null;
}

function isCalculatorLanguage(value: unknown): value is CalculatorLanguage {
  return typeof value === 'string' && CALCULATOR_LANGUAGES.some((lang) => lang === value);
}

export function executeMcpTool(name: string, args: Record<string, unknown> = {}) {
  switch (name) {
    case 'calculate_tdee': {
      const sex = asSex(args.sex);
      const activity = asActivity(args.activity);
      const goal = asGoal(args.goal);
      if (!sex || !activity || !goal) return toolError('Invalid sex, activity, or goal.');
      const result = calculateTdee({
        sex,
        age: asNumber(args.age),
        heightCm: asNumber(args.heightCm),
        weightKg: asNumber(args.weightKg),
        activity,
        goal,
      });
      if (!result) return toolError('Inputs are outside adult limits (age 18-80, height 130-220 cm, weight 35-250 kg).');
      return toolSuccess({
        ...result,
        url: `${WEB_ORIGIN}/en/tdee-calculator`,
        sources: ['Mifflin et al. 1990 (BMR)', 'FAO/WHO/UNU 2004 (PAL)', 'ISSN Position Stand Jäger et al. 2017 (protein)'],
        disclaimer: HEALTH_DISCLAIMER,
      });
    }

    case 'calculate_bmi': {
      const result = calculateBmi({
        age: asNumber(args.age),
        heightCm: asNumber(args.heightCm),
        weightKg: asNumber(args.weightKg),
      });
      if (!result) return toolError('Inputs are outside adult limits (age 18-100, height 120-230 cm, weight 30-300 kg).');
      return toolSuccess({
        ...result,
        url: `${WEB_ORIGIN}/en/bmi-calculator`,
        sources: ['WHO TRS 894 (2000)', 'WHO Expert Consultation 2004 (Asian action points)', 'JASSO (Japan)', 'China WS/T 428-2013'],
        disclaimer: HEALTH_DISCLAIMER,
      });
    }

    case 'calculate_protein': {
      const profile = asProteinProfile(args.profile);
      if (!profile) return toolError('Invalid profile (expected general, older, or active).');
      const result = calculateProtein({ weightKg: asNumber(args.weightKg), profile });
      if (!result) return toolError('Weight is outside adult limits (35-250 kg).');
      return toolSuccess({
        ...result,
        url: `${WEB_ORIGIN}/en/protein-calculator`,
        sources: ['FAO/WHO/UNU TRS 935 (2007)', 'PROT-AGE Bauer et al. 2013', 'ISSN Position Stand Jäger et al. 2017'],
        disclaimer: HEALTH_DISCLAIMER,
      });
    }

    case 'calculate_bmr': {
      const sex = asSex(args.sex);
      if (!sex) return toolError('Invalid sex (expected female or male).');
      const bodyFatPercent =
        args.bodyFatPercent === undefined || args.bodyFatPercent === null ? null : asNumber(args.bodyFatPercent);
      const result = calculateBmr({
        sex,
        age: asNumber(args.age),
        heightCm: asNumber(args.heightCm),
        weightKg: asNumber(args.weightKg),
        bodyFatPercent,
      });
      if (!result) return toolError('Inputs are outside adult limits (age 18-80, height 130-220 cm, weight 35-250 kg).');
      return toolSuccess({
        ...result,
        url: `${WEB_ORIGIN}/en/bmr-calculator`,
        sources: ['Mifflin et al. 1990', 'Roza & Shizgal 1984 (Revised Harris-Benedict)', 'Katch-McArdle'],
        disclaimer: HEALTH_DISCLAIMER,
      });
    }

    case 'calculate_macros': {
      const goal = typeof args.goal === 'string' && isMacroGoal(args.goal) ? args.goal : null;
      if (!goal) return toolError('Invalid goal (expected maintain, lose, or build).');
      const result = calculateMacros({
        calories: asNumber(args.calories),
        weightKg: asNumber(args.weightKg),
        goal,
      });
      if (!result) return toolError('Inputs are outside limits (calories 1000-6000 kcal, weight 35-250 kg).');
      return toolSuccess({
        ...result,
        url: `${WEB_ORIGIN}/en/macro-calculator`,
        sources: ['FAO 2003 Atwater factors', 'National Academies DRI 2005 (AMDR)', 'WHO TRS 935', 'ISSN 2017'],
        disclaimer: HEALTH_DISCLAIMER,
      });
    }

    case 'calculate_calorie_deficit': {
      const sex = asSex(args.sex);
      const activity = asActivity(args.activity);
      const paceNum = asNumber(args.pace);
      if (!sex || !activity || !isPace(paceNum)) {
        return toolError('Invalid sex, activity, or pace (pace must be 0.25, 0.5, 0.75, or 1).');
      }
      const result = calculateCalorieDeficit({
        sex,
        age: asNumber(args.age),
        heightCm: asNumber(args.heightCm),
        weightKg: asNumber(args.weightKg),
        activity,
        pace: paceNum,
      });
      if (!result) return toolError('Inputs are outside adult limits.');
      return toolSuccess({
        ...result,
        url: `${WEB_ORIGIN}/en/calorie-deficit-calculator`,
        sources: ['Mifflin et al. 1990', 'FAO/WHO/UNU 2004', 'Hall et al. 2011 (Lancet)', 'CDC gradual pace guidance'],
        disclaimer: HEALTH_DISCLAIMER,
      });
    }

    case 'calculate_water_intake': {
      if (typeof args.group !== 'string' || !isWaterGroup(args.group)) {
        return toolError('Invalid group (expected woman, man, pregnant, or breastfeeding).');
      }
      const result = calculateWater(args.group);
      if (!result) return toolError('Unable to compute water reference for group.');
      return toolSuccess({
        ...result,
        url: `${WEB_ORIGIN}/en/water-intake-calculator`,
        sources: ['EFSA Journal 8(3):1459 (2010)', 'US National Academies (2004)'],
        disclaimer: HEALTH_DISCLAIMER,
      });
    }

    case 'calculate_body_fat': {
      const sex = asSex(args.sex);
      if (!sex) return toolError('Invalid sex (expected female or male).');
      const result = calculateBodyFat({
        sex,
        heightCm: asNumber(args.heightCm),
        neckCm: asNumber(args.neckCm),
        waistCm: asNumber(args.waistCm),
        hipCm: args.hipCm === undefined ? undefined : asNumber(args.hipCm),
        weightKg: args.weightKg === undefined ? undefined : asNumber(args.weightKg),
      });
      if (!result.ok) {
        return toolError(`Unable to calculate body fat (${result.reason}). Check measurements and ensure waist exceeds neck.`);
      }
      return toolSuccess({
        ...result,
        url: `${WEB_ORIGIN}/en/body-fat-calculator`,
        sources: ['Hodgdon & Beckett 1984 (US Navy)', 'Siri equation', 'Foulis et al. 2023'],
        disclaimer: HEALTH_DISCLAIMER,
      });
    }

    case 'calculate_ideal_weight': {
      const sex = asSex(args.sex);
      if (!sex) return toolError('Invalid sex (expected female or male).');
      const result = calculateIdealWeight({ sex, heightCm: asNumber(args.heightCm) });
      if (!result) return toolError('Height is outside limits (120-230 cm).');
      return toolSuccess({
        ...result,
        url: `${WEB_ORIGIN}/en/ideal-weight-calculator`,
        sources: ['WHO TRS 894 (BMI 18.5-24.9)', 'WHO 2004 (BMI 23.0 Asian action point)', 'Peterson et al. 2016'],
        disclaimer: HEALTH_DISCLAIMER,
      });
    }

    case 'calculate_waist_to_height': {
      const result = calculateWaistToHeight({
        waistCm: asNumber(args.waistCm),
        heightCm: asNumber(args.heightCm),
      });
      if (!result) return toolError('Measurements are outside limits (waist 40-250 cm, height 120-230 cm).');
      return toolSuccess({
        ...result,
        url: `${WEB_ORIGIN}/en/waist-to-height-ratio-calculator`,
        sources: ['NICE guideline NG246 (2025/2026)'],
        disclaimer: HEALTH_DISCLAIMER,
      });
    }

    case 'calculate_heart_rate_zones': {
      const result = calculateHeartRateZones({
        age: asNumber(args.age),
        resting: args.resting === undefined ? undefined : asNumber(args.resting),
      });
      if (!result) return toolError('Age must be a whole number from 18 to 80.');
      return toolSuccess({
        ...result,
        url: `${WEB_ORIGIN}/en/heart-rate-zone-calculator`,
        sources: ['American Heart Association (220-age)', 'Tanaka et al. 2001', 'Karvonen heart rate reserve'],
        disclaimer: HEALTH_DISCLAIMER,
      });
    }

    case 'calculate_calories_burned': {
      if (typeof args.activity !== 'string' || !isActivity(args.activity)) {
        return toolError(`Invalid activity. Allowed values: ${ACTIVITIES.map((a) => a.id).join(', ')}`);
      }
      const result = calculateCaloriesBurned({
        weightKg: asNumber(args.weightKg),
        activity: args.activity,
        minutes: asNumber(args.minutes),
      });
      if (!result) return toolError('Inputs are outside limits (weight 35-250 kg, minutes 1-600).');
      return toolSuccess({
        ...result,
        activity: args.activity,
        url: `${WEB_ORIGIN}/en/calories-burned-calculator`,
        sources: ['Herrmann et al. 2024 (Adult Compendium of Physical Activities)'],
        disclaimer: HEALTH_DISCLAIMER,
      });
    }

    case 'calculate_sleep_schedule': {
      if (typeof args.ageGroup !== 'string' || !isAgeGroup(args.ageGroup)) {
        return toolError('Invalid ageGroup (expected child, teen, or adult).');
      }
      const mode: SleepMode | null = args.mode === 'wake' || args.mode === 'bed' ? args.mode : null;
      if (!mode || typeof args.clock !== 'string') {
        return toolError('Invalid mode (expected wake or bed) or clock (expected HH:MM).');
      }
      const latencyMinutes = args.latencyMinutes === undefined ? 15 : asNumber(args.latencyMinutes);
      const result = calculateSleepTimes({ ageGroup: args.ageGroup, mode, clock: args.clock, latencyMinutes });
      if (!result) return toolError('Invalid clock (24-hour HH:MM) or latencyMinutes (integer 0-120).');
      return toolSuccess({
        mode,
        clock: args.clock,
        latencyMinutes,
        durations: result.durations.map((d) => ({
          hours: d.hours,
          time24h: formatClock(d.time, false),
          time12h: formatClock(d.time, true),
        })),
        cycles: result.cycles.map((c) => ({
          cycles: c.cycles,
          sleepMinutes: c.sleepMinutes,
          time24h: formatClock(c.time, false),
          time12h: formatClock(c.time, true),
        })),
        url: `${WEB_ORIGIN}/en/sleep-calculator`,
        sources: ['Watson et al. 2015 (AASM adult consensus)', 'Paruthi et al. 2016 (AASM pediatric)', 'NHLBI sleep cycles'],
        disclaimer: HEALTH_DISCLAIMER,
      });
    }

    case 'calculate_micronutrients': {
      const sex = args.sex === 'female' || args.sex === 'male' ? args.sex : null;
      const diet: IronDiet | null = args.diet === 'mixed' || args.diet === 'plant' ? args.diet : null;
      if (!sex || !diet) return toolError('Invalid sex (expected female or male) or diet (expected mixed or plant).');
      const result = calculateMicronutrients({ sex, age: asNumber(args.age), diet });
      if (!result) return toolError('Age must be a whole number from 12 to 120.');
      return toolSuccess({
        nutrients: result,
        url: `${WEB_ORIGIN}/en/micronutrient-calculator`,
        sources: ['Bộ Y tế – Viện Dinh dưỡng 2016 (QĐ 2615/QĐ-BYT), tables 15, 19, 20, section 4.3 and appendix 7'],
        disclaimer: HEALTH_DISCLAIMER,
      });
    }

    case 'list_nutree_tools': {
      const language: CalculatorLanguage = isCalculatorLanguage(args.language) ? args.language : 'en';
      return toolSuccess({
        language,
        indexUrl: `${WEB_ORIGIN}${toolsIndexPath(language)}`,
        tools: CALCULATOR_REGISTRY.map((entry) => ({
          id: entry.id,
          group: entry.group,
          url: `${WEB_ORIGIN}${calculatorPath(entry.id, language)}`,
        })),
      });
    }

    case 'search_nutree_articles': {
      const rawQuery = typeof args.query === 'string' ? args.query.trim() : '';
      if (!rawQuery) return toolError('Parameter "query" must be a non-empty string.');
      const terms = rawQuery
        .toLowerCase()
        .split(/\s+/)
        .filter((term) => term.length > 0);
      const locales: readonly BlogLocale[] =
        typeof args.locale === 'string' && isBlogLocale(args.locale) ? [args.locale] : BLOG_LOCALE_LIST;
      const requestedLimit = typeof args.limit === 'number' && Number.isInteger(args.limit) ? args.limit : 5;
      const limit = Math.min(Math.max(requestedLimit, 1), 20);

      const matches = locales
        .flatMap((locale) => getAllPosts(locale))
        .map((post) => {
          const haystack = `${post.title} ${post.description} ${post.tags.join(' ')} ${post.slug}`.toLowerCase();
          const score = terms.reduce((acc, term) => acc + (haystack.includes(term) ? 1 : 0), 0);
          return { post, score };
        })
        .filter((item) => item.score > 0)
        .sort((a, b) => b.score - a.score || b.post.updated.localeCompare(a.post.updated))
        .slice(0, limit)
        .map(({ post }) => ({
          locale: post.locale,
          slug: post.slug,
          title: post.title,
          description: post.description,
          category: post.category,
          published: post.date,
          updated: post.updated,
          url: `${WEB_ORIGIN}${post.url}`,
        }));

      return toolSuccess({
        query: rawQuery,
        count: matches.length,
        articles: matches,
        searchForAgentsUrl: `${WEB_ORIGIN}/.well-known/search?q=${encodeURIComponent(rawQuery)}`,
      });
    }

    default:
      return null;
  }
}

function readResource(uri: string): { uri: string; mimeType: string; text: string } | null {
  if (uri === 'nutree://llms.txt') {
    const filePath = path.join(process.cwd(), 'public', 'llms.txt');
    const text = fs.existsSync(filePath)
      ? fs.readFileSync(filePath, 'utf8')
      : `# Nutree\n\nVisit ${WEB_ORIGIN} for Nutree's AI nutrition assistant and health calculators.`;
    return { uri, mimeType: 'text/markdown', text };
  }

  if (uri === 'nutree://tools') {
    const data = {
      index: Object.fromEntries(CALCULATOR_LANGUAGES.map((lang) => [lang, `${WEB_ORIGIN}${toolsIndexPath(lang)}`])),
      tools: CALCULATOR_REGISTRY.map((entry) => ({
        id: entry.id,
        group: entry.group,
        urls: Object.fromEntries(
          CALCULATOR_LANGUAGES.map((lang) => [lang, `${WEB_ORIGIN}${calculatorPath(entry.id, lang)}`]),
        ),
      })),
    };
    return { uri, mimeType: 'application/json', text: JSON.stringify(data, null, 2) };
  }

  if (uri === 'nutree://about') {
    const text = [
      '# Nutree',
      '',
      'Nutree is a paid AI nutrition assistant mobile app for iOS and Android built by Nutree AI Vietnam.',
      '',
      '- **Features:** Photo, barcode, voice, and text meal logging; food database search; calories, macros, and micronutrients; adaptive daily targets from a weekly calorie budget; meal suggestions; AI coach chat; workouts, steps, water tracking; Apple Health, Health Connect, and smartwatch sync.',
      '- **Languages:** Vietnamese, English, Spanish, French, German, Japanese, and Simplified Chinese.',
      '- **Limits:** Mobile app only (no web app, no intermittent-fasting tracker). Calorie and macro estimates are AI estimates, not medical advice.',
      `- **Website:** ${WEB_ORIGIN} (Vietnamese) and ${WEB_ORIGIN}/en (English)`,
      '- **Support:** support@nutreeai.com',
    ].join('\n');
    return { uri, mimeType: 'text/markdown', text };
  }

  return null;
}

function rpcError(id: string | number | null, code: number, message: string): JsonRpcResponse {
  return { jsonrpc: '2.0', id, error: { code, message } };
}

/**
 * Handle a single JSON-RPC 2.0 MCP message. Returns `null` for notifications (no response body).
 */
export function handleMcpMessage(message: unknown): JsonRpcResponse | null {
  if (!message || typeof message !== 'object' || Array.isArray(message)) {
    return rpcError(null, -32600, 'Invalid Request');
  }
  const req = message as Partial<JsonRpcRequest>;
  const id = req.id === undefined ? undefined : req.id;

  if (req.jsonrpc !== '2.0' || typeof req.method !== 'string') {
    return rpcError(id ?? null, -32600, 'Invalid JSON-RPC 2.0 request');
  }

  // Notifications carry no `id` and expect HTTP 202 with no response payload.
  if (id === undefined && req.method.startsWith('notifications/')) {
    return null;
  }

  const responseId = id ?? null;
  const params = req.params && typeof req.params === 'object' ? (req.params as Record<string, unknown>) : {};

  switch (req.method) {
    case 'initialize': {
      const requestedVersion = typeof params.protocolVersion === 'string' ? params.protocolVersion : '';
      const protocolVersion = SUPPORTED_PROTOCOL_VERSIONS.has(requestedVersion)
        ? requestedVersion
        : MCP_PROTOCOL_VERSION;
      return {
        jsonrpc: '2.0',
        id: responseId,
        result: {
          protocolVersion,
          capabilities: {
            tools: { listChanged: false },
            resources: { subscribe: false, listChanged: false },
          },
          serverInfo: { ...MCP_SERVER_INFO },
          instructions:
            'Use Nutree tools to compute sourced adult nutrition, body-measurement, activity, and sleep estimates or search published Nutree articles. All outputs are estimates, not medical advice.',
        },
      };
    }

    case 'ping':
      return { jsonrpc: '2.0', id: responseId, result: {} };

    case 'tools/list':
      return { jsonrpc: '2.0', id: responseId, result: { tools: MCP_TOOLS } };

    case 'tools/call': {
      const toolName = typeof params.name === 'string' ? params.name : '';
      const toolArgs =
        params.arguments && typeof params.arguments === 'object' && !Array.isArray(params.arguments)
          ? (params.arguments as Record<string, unknown>)
          : {};
      if (!toolName) return rpcError(responseId, -32602, 'Missing tool name');
      const result = executeMcpTool(toolName, toolArgs);
      if (result === null) return rpcError(responseId, -32602, `Unknown tool: ${toolName}`);
      return { jsonrpc: '2.0', id: responseId, result };
    }

    case 'resources/list':
      return { jsonrpc: '2.0', id: responseId, result: { resources: MCP_RESOURCES } };

    case 'resources/read': {
      const uri = typeof params.uri === 'string' ? params.uri : '';
      if (!uri) return rpcError(responseId, -32602, 'Missing resource uri');
      const resource = readResource(uri);
      if (!resource) return rpcError(responseId, -32002, `Resource not found: ${uri}`);
      return { jsonrpc: '2.0', id: responseId, result: { contents: [resource] } };
    }

    default:
      return rpcError(responseId, -32601, `Method not found: ${req.method}`);
  }
}
