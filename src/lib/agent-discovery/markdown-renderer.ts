import { getAllPosts, type BlogPost } from '@/lib/blog';
import { BLOG_LOCALES, isBlogLocale, type BlogLocale } from '@/lib/blog-locales';
import { CALCULATOR_CONTENT, calculatorName, calculatorSummary } from '@/lib/calculator-content';
import {
  CALCULATOR_REGISTRY,
  calculatorFromPath,
  calculatorPath,
  toolsIndexFromPath,
  toolsIndexPath,
  type CalculatorTool,
} from '@/lib/calculator-tools';
import { compareIndexPath, comparePath, competitorsIn, hasComparePage, COMPARE_LANGUAGES, COMPARE_REGISTRY, type CompareLanguage } from '@/lib/compare/registry';
import { SITE_CONFIG } from '@/lib/constants';
import { deleteAccountContent } from '@/lib/delete-account-content';
import { INTL_HOME_METADATA, INTL_LANGUAGES, isIntlLanguage, type HomeLanguage } from '@/lib/intl-languages';
import { privacyContent } from '@/lib/legal-content';
import { SITE_DESCRIPTION, SITE_DESCRIPTION_EN, SITE_TITLE, SITE_TITLE_EN } from '@/lib/seo';
import { termsContent } from '@/lib/terms-content';
import { translations } from '@/lib/translations';
import {
  AGENT_SKILLS_INDEX_URL,
  AI_CATALOG_URL,
  API_CATALOG_URL,
  MCP_SERVER_CARD_URL,
  MCP_URL,
  SEARCH_FOR_AGENTS_META,
  SEARCH_FOR_AGENTS_URL,
  WEB_ORIGIN,
} from './constants';

const TOOL_TO_MCP_NAME: Record<CalculatorTool, string> = {
  tdee: 'calculate_tdee',
  bmi: 'calculate_bmi',
  protein: 'calculate_protein',
  'calorie-deficit': 'calculate_calorie_deficit',
  macro: 'calculate_macros',
  bmr: 'calculate_bmr',
  'water-intake': 'calculate_water_intake',
  'body-fat': 'calculate_body_fat',
  'ideal-weight': 'calculate_ideal_weight',
  'waist-to-height': 'calculate_waist_to_height',
  'heart-rate-zones': 'calculate_heart_rate_zones',
  'calories-burned': 'calculate_calories_burned',
  sleep: 'calculate_sleep_schedule',
  micronutrients: 'calculate_micronutrients',
};

export interface RenderedMarkdownPage {
  markdown: string;
  tokens: number;
  language: string;
}

/** Rough LLM token estimate (~4 UTF-8 bytes per token) for `x-markdown-tokens`. */
export function estimateMarkdownTokens(markdown: string): number {
  return Math.max(1, Math.ceil(Buffer.byteLength(markdown, 'utf8') / 4));
}

function escapeYaml(value: string): string {
  return JSON.stringify(value);
}

function withFrontMatter(meta: { title: string; url: string; language: string; description?: string }, body: string): RenderedMarkdownPage {
  const lines = [
    '---',
    `title: ${escapeYaml(meta.title)}`,
    `url: ${escapeYaml(meta.url)}`,
    `language: ${escapeYaml(meta.language)}`,
    ...(meta.description ? [`description: ${escapeYaml(meta.description)}`] : []),
    'agent:',
    `  instructions: ${escapeYaml(SEARCH_FOR_AGENTS_META.instructions)}`,
    `  endpoint: ${escapeYaml(SEARCH_FOR_AGENTS_META.endpoint)}`,
    `  method: ${escapeYaml(SEARCH_FOR_AGENTS_META.method)}`,
    '---',
    '',
    body.trim(),
    '',
  ];
  const markdown = lines.join('\n');
  return {
    markdown,
    tokens: estimateMarkdownTokens(markdown),
    language: meta.language,
  };
}

function stripMdxComponents(mdx: string): string {
  return mdx
    .replace(/<AppCta\b[^>]*\/?>/gi, '')
    .replace(/<Callout\b[^>]*title="([^"]*)"[^>]*>([\s\S]*?)<\/Callout>/gi, (_, title: string, inner: string) => {
      const cleaned = inner.trim().replace(/\n/g, '\n> ');
      return `> **${title}**\n> ${cleaned}`;
    })
    .replace(/<Callout\b[^>]*>([\s\S]*?)<\/Callout>/gi, (_, inner: string) => {
      const cleaned = inner.trim().replace(/\n/g, '\n> ');
      return `> ${cleaned}`;
    })
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function renderHomeMarkdown(language: HomeLanguage): RenderedMarkdownPage {
  const isVi = language === 'vi';
  const path = isVi ? '/' : `/${language}`;
  const url = `${WEB_ORIGIN}${path}`;
  const title = isVi ? SITE_TITLE : language === 'en' ? SITE_TITLE_EN : INTL_HOME_METADATA[language].title;
  const description = isVi
    ? SITE_DESCRIPTION
    : language === 'en'
      ? SITE_DESCRIPTION_EN
      : INTL_HOME_METADATA[language].description;

  const toolsPath = toolsIndexPath(language);
  const blogPath = isBlogLocale(language) && getAllPosts(language).length > 0 ? BLOG_LOCALES[language].path : '/en/blog';
  const faqPath = isVi ? '/faq' : `/${language}/faq`;
  const researchPath = isVi ? '/research' : `/${language}/research`;
  const whyPath = isVi ? '/why' : `/${language}/why`;
  const contactPath = isVi ? '/contact' : `/${language}/contact`;

  const body = [
    `# ${title}`,
    '',
    `> ${description}`,
    '',
    'Calorie and macro figures in Nutree are AI estimates for informational use, not medical advice.',
    '',
    '## About Nutree',
    '',
    '- **Product:** Nutree, an AI nutrition assistant mobile app for iOS and Android by Nutree AI Vietnam (paid app, phone only, no web app version).',
    '- **Meal logging:** Photo, barcode, voice, text description, or food database search.',
    '- **Tracking:** Calories, macros, micronutrients (vitamins and minerals), workouts, steps, water, Apple Health, Health Connect, and smartwatch sync.',
    '- **Adaptive targets:** Adjusts daily calorie targets from a 7-day weekly calorie budget, with meal suggestions and an AI assistant chat.',
    '- **Languages:** Vietnamese, English, Spanish, French, German, Japanese, Simplified Chinese, Traditional Chinese, Korean, Thai, Indonesian, Malay, Russian, Khmer, Burmese, and Arabic.',
    '',
    '## Key Pages',
    '',
    `- [All Health & Nutrition Calculators](${WEB_ORIGIN}${toolsPath})`,
    `- [Science & Formulas](${WEB_ORIGIN}${researchPath})`,
    `- [Why Nutree](${WEB_ORIGIN}${whyPath})`,
    `- [FAQ](${WEB_ORIGIN}${faqPath})`,
    `- [Blog](${WEB_ORIGIN}${blogPath})`,
    `- [Contact](${WEB_ORIGIN}${contactPath}) (${SITE_CONFIG.supportEmail})`,
    `- [App Store](${SITE_CONFIG.stores.appStore}) | [Google Play](${SITE_CONFIG.stores.googlePlay})`,
    '',
    '## Agent Discovery & Tools',
    '',
    `- **MCP Server:** \`${MCP_URL}\` ([Server Card](${MCP_SERVER_CARD_URL}))`,
    `- **API Catalog (RFC 9727):** ${API_CATALOG_URL}`,
    `- **Agent Skills Index:** ${AGENT_SKILLS_INDEX_URL}`,
    `- **ARD AI Catalog:** ${AI_CATALOG_URL}`,
    `- **Search for Agents:** \`${SEARCH_FOR_AGENTS_URL}?q=<query>\``,
    `- **Site overview:** ${WEB_ORIGIN}/llms.txt`,
  ].join('\n');

  return withFrontMatter({ title, url, language, description }, body);
}

function renderBlogPostMarkdown(post: BlogPost): RenderedMarkdownPage {
  const url = `${WEB_ORIGIN}${post.url}`;
  const body = [
    `# ${post.title}`,
    '',
    `> ${post.description}`,
    '',
    `- **Published:** ${post.date}`,
    `- **Updated:** ${post.updated}`,
    `- **Category:** ${post.category}`,
    ...(post.tags.length > 0 ? [`- **Tags:** ${post.tags.join(', ')}`] : []),
    `- **Canonical URL:** ${url}`,
    '',
    stripMdxComponents(post.body),
  ].join('\n');

  return withFrontMatter(
    { title: post.title, url, language: post.locale, description: post.description },
    body,
  );
}

function renderBlogIndexMarkdown(locale: BlogLocale): RenderedMarkdownPage {
  const posts = getAllPosts(locale);
  const path = BLOG_LOCALES[locale].path;
  const url = `${WEB_ORIGIN}${path}`;
  const title = `Nutree Blog (${locale.toUpperCase()})`;
  const list = posts
    .slice(0, 40)
    .map((post) => `- [${post.title}](${WEB_ORIGIN}${post.url}) (${post.updated}): ${post.description}`)
    .join('\n');

  const body = [
    `# ${title}`,
    '',
    posts.length > 0 ? list : 'No published articles in this language yet.',
    '',
    `- RSS feed: ${WEB_ORIGIN}${path}/feed.xml`,
  ].join('\n');

  return withFrontMatter({ title, url, language: locale }, body);
}

function renderToolsIndexMarkdown(language: HomeLanguage): RenderedMarkdownPage {
  const url = `${WEB_ORIGIN}${toolsIndexPath(language)}`;
  const title = language === 'vi' ? 'Công cụ tính sức khỏe & dinh dưỡng | Nutree' : 'Health & Nutrition Calculators | Nutree';
  const rows = CALCULATOR_REGISTRY.map((entry) => {
    const name = calculatorName(entry.id, language);
    const summary = calculatorSummary(entry.id, language);
    const toolUrl = `${WEB_ORIGIN}${calculatorPath(entry.id, language)}`;
    return `- [${name}](${toolUrl}) (MCP tool: \`${TOOL_TO_MCP_NAME[entry.id]}\`): ${summary}`;
  }).join('\n');

  const body = [
    `# ${title}`,
    '',
    'All 14 calculators run on sourced scientific formulas and are also available via the public MCP endpoint at ' +
      `\`${MCP_URL}\`. Results are estimates, not medical advice.`,
    '',
    rows,
  ].join('\n');

  return withFrontMatter({ title, url, language }, body);
}

async function renderCalculatorMarkdown(tool: CalculatorTool, language: HomeLanguage): Promise<RenderedMarkdownPage> {
  const url = `${WEB_ORIGIN}${calculatorPath(tool, language)}`;
  const name = calculatorName(tool, language);
  const summary = calculatorSummary(tool, language);
  const content = await CALCULATOR_CONTENT[tool].content();
  const sources = content
    .sources(language)
    .map((source) => `- [${source.label}](${source.href})`)
    .join('\n');

  const body = [
    `# ${name}`,
    '',
    `> ${summary}`,
    '',
    '## Programmatic Access',
    '',
    `- **MCP Server:** \`${MCP_URL}\``,
    `- **MCP Tool:** \`${TOOL_TO_MCP_NAME[tool]}\``,
    `- **Web Calculator:** ${url}`,
    '',
    'Outputs are formula estimates for informational use, not medical advice.',
    ...(sources ? ['', '## Scientific Sources', '', sources] : []),
  ].join('\n');

  return withFrontMatter({ title: `${name} | Nutree`, url, language, description: summary }, body);
}

function renderFaqMarkdown(locale: 'vi' | 'en'): RenderedMarkdownPage {
  const faq = translations[locale].faq;
  const url = `${WEB_ORIGIN}${locale === 'vi' ? '/faq' : '/en/faq'}`;
  const sections = faq.sections
    .map((section) => {
      const qa = section.items.map((item) => `### ${item.question}\n\n${item.answer}`).join('\n\n');
      return `## ${section.title}\n\n${qa}`;
    })
    .join('\n\n');

  const body = [`# ${faq.pageTitle}`, '', faq.pageDescription, '', sections].join('\n');
  return withFrontMatter(
    { title: `${faq.pageTitle} | Nutree`, url, language: locale, description: faq.pageDescription },
    body,
  );
}

function renderPolicySummaryMarkdown(pathname: string, language: HomeLanguage): RenderedMarkdownPage | null {
  const url = `${WEB_ORIGIN}${pathname}`;
  const segment = pathname.replace(/^\/(?:en|es|fr|de|ja|zh)(?=\/|$)/, '') || '/';

  if (segment === '/privacy') {
    const doc = language === 'vi' ? privacyContent.vi : privacyContent.en;
    const sections = doc.sections
      .map((section) => `## ${section.title}\n\n${(section.body ?? []).join('\n\n')}`)
      .join('\n\n');
    return withFrontMatter({ title: `${doc.title} | Nutree`, url, language }, `# ${doc.title}\n\n${sections}`);
  }

  if (segment === '/terms') {
    const doc = language === 'vi' ? termsContent.vi : termsContent.en;
    const sections = doc.sections
      .map((section) => `## ${section.title}\n\n${(section.body ?? []).join('\n\n')}`)
      .join('\n\n');
    return withFrontMatter({ title: `${doc.title} | Nutree`, url, language }, `# ${doc.title}\n\n${sections}`);
  }

  if (segment === '/delete-account') {
    const doc = language === 'vi' ? deleteAccountContent.vi : deleteAccountContent.en;
    const body = [
      `# ${doc.title}`,
      '',
      doc.description,
      '',
      doc.limitation,
      '',
      `## ${doc.stepsTitle}`,
      '',
      doc.steps,
      '',
      `Support: ${deleteAccountContent.supportEmail}`,
    ].join('\n');
    return withFrontMatter({ title: `${doc.title} | Nutree`, url, language }, body);
  }

  const staticSummaries: Record<string, { title: string; summary: string }> = {
    '/research': {
      title: 'Nutree Science & Sources',
      summary:
        'Scientific equations and nutrition references behind Nutree targets: Mifflin-St Jeor BMR, FAO/WHO/UNU 2004 activity bands, weekly calorie budgets, WHO BMI categories and Asian action points, and ISSN/PROT-AGE protein references.',
    },
    '/why': {
      title: 'Why Nutree',
      summary:
        'How Nutree differs from a manual calorie counter: photo/voice/barcode meal logging, adaptive daily targets from a weekly calorie budget, and meal suggestions on iOS and Android.',
    },
    '/contact': {
      title: 'Contact Nutree',
      summary: `Reach Nutree AI Vietnam support at ${SITE_CONFIG.supportEmail} or via Facebook Messenger (${SITE_CONFIG.social.facebookMessenger}).`,
    },
    '/pricing': {
      title: 'Nutree Pricing Policy',
      summary:
        'Nutree is a paid mobile app sold at regional and plan variants through App Store, Google Play, Paddle web checkout, and VietQR. See the web page for current policy terms.',
    },
    '/payment': {
      title: 'Nutree Payment Policy',
      summary: 'Payment methods, billing channels, and receipt policies for Nutree subscriptions and plans.',
    },
    '/cancellation': {
      title: 'Nutree Cancellation & Refund Policy',
      summary:
        'How to cancel App Store, Google Play, or Paddle subscriptions. Nutree supports a refund within 14 days of purchase for VietQR and web purchases, Google Play, and the App Store. For App Store purchases, Apple decides the refund under its own process.',
    },
    '/complaints': {
      title: 'Nutree Complaints & Dispute Resolution Policy',
      summary: `Process for submitting service complaints and inquiries to Nutree AI Vietnam (${SITE_CONFIG.supportEmail}).`,
    },
    '/usage': {
      title: 'Nutree Usage Policy',
      summary: 'Acceptable use guidelines and informational-estimate disclaimers for the Nutree mobile app and website.',
    },
    '/mua-goi': {
      title: 'Purchase Nutree',
      summary: `Start your personalized Nutree plan at ${SITE_CONFIG.quizUrl} or download Nutree on iOS and Android.`,
    },
  };

  const match = staticSummaries[segment];
  if (!match) return null;

  const body = [
    `# ${match.title}`,
    '',
    match.summary,
    '',
    `- Full page: ${url}`,
    `- Search for Agents: \`${SEARCH_FOR_AGENTS_URL}?q=${encodeURIComponent(match.title)}\``,
  ].join('\n');

  return withFrontMatter({ title: `${match.title} | Nutree`, url, language, description: match.summary }, body);
}

function renderCompareMarkdown(pathname: string): RenderedMarkdownPage | null {
  const clean = pathname.length > 1 ? pathname.replace(/\/$/, '') : pathname;
  const languages: readonly CompareLanguage[] = COMPARE_LANGUAGES;

  for (const lang of languages) {
    if (clean === compareIndexPath(lang)) {
      const items = competitorsIn(lang)
        .map((id) => `- [${id}](${WEB_ORIGIN}${comparePath(id, lang)})`)
        .join('\n');
      return withFrontMatter(
        { title: 'Nutree App Comparisons', url: `${WEB_ORIGIN}${clean}`, language: lang },
        `# Nutree App Comparisons\n\nSourced comparisons between Nutree and other nutrition tracking apps:\n\n${items}`,
      );
    }

    for (const entry of COMPARE_REGISTRY) {
      if (hasComparePage(entry.id, lang) && clean === comparePath(entry.id, lang)) {
        const url = `${WEB_ORIGIN}${clean}`;
        return withFrontMatter(
          { title: `Nutree vs ${entry.id} | Nutree`, url, language: lang },
          [
            `# Nutree compared with ${entry.id}`,
            '',
            `Read the full sourced comparison at ${url} or query \`${SEARCH_FOR_AGENTS_URL}?q=${encodeURIComponent(entry.slug)}\`.`,
          ].join('\n'),
        );
      }
    }
  }
  return null;
}

/**
 * Render a known `nutreeai.com` pathname as clean Markdown for `Accept: text/markdown` clients.
 * Returns `null` for unknown routes so the route handler answers with HTTP 404.
 */
export async function renderPageAsMarkdown(rawPathname: string): Promise<RenderedMarkdownPage | null> {
  const normalized = rawPathname.split('?')[0].split('#')[0];
  const pathname = normalized.length > 1 ? normalized.replace(/\/$/, '') : normalized || '/';

  // 1. Homepages in every language
  if (pathname === '/') return renderHomeMarkdown('vi');
  if (pathname === '/en') return renderHomeMarkdown('en');
  const singleSegment = pathname.slice(1);
  if (!singleSegment.includes('/') && isIntlLanguage(singleSegment)) {
    return renderHomeMarkdown(singleSegment);
  }

  // 2. Tools index & individual calculators in every language
  const toolsLang = toolsIndexFromPath(pathname);
  if (toolsLang) return renderToolsIndexMarkdown(toolsLang);

  const calc = calculatorFromPath(pathname);
  if (calc) return renderCalculatorMarkdown(calc.tool, calc.language);

  // 3. Blogs (Vietnamese `/blog`, English `/en/blog`, and `/<lang>/blog`)
  if (pathname === '/blog') return renderBlogIndexMarkdown('vi');
  if (pathname.startsWith('/blog/')) {
    const slug = pathname.slice('/blog/'.length);
    if (!slug.includes('/')) {
      const post = getAllPosts('vi').find((item) => item.slug === slug);
      if (post) return renderBlogPostMarkdown(post);
    }
  }
  const intlBlogMatch = /^\/(en|es|fr|de|ja|zh)\/blog(?:\/([^/]+))?$/.exec(pathname);
  if (intlBlogMatch) {
    const locale = intlBlogMatch[1] as BlogLocale;
    const slug = intlBlogMatch[2];
    if (!slug) return renderBlogIndexMarkdown(locale);
    const post = getAllPosts(locale).find((item) => item.slug === slug);
    if (post) return renderBlogPostMarkdown(post);
  }

  // 4. FAQ
  if (pathname === '/faq') return renderFaqMarkdown('vi');
  if (pathname === '/en/faq' || /^\/(es|fr|de|ja|zh)\/faq$/.test(pathname)) return renderFaqMarkdown('en');

  // 5. Comparisons
  const compare = renderCompareMarkdown(pathname);
  if (compare) return compare;

  // 6. Policies, research, why, contact, delete-account, purchase
  const langMatch = /^\/(en|es|fr|de|ja|zh)(\/|$)/.exec(pathname);
  const language: HomeLanguage = langMatch ? (langMatch[1] as HomeLanguage) : 'vi';
  return renderPolicySummaryMarkdown(pathname, language);
}
