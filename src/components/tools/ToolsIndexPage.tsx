import Link from 'next/link';
import { JsonLd } from '@/components/seo/JsonLd';
import { CALORIE_SCANNER_HUB, CALORIE_SCANNER_PATH, isScannerLocale } from '@/lib/calorie-scanner-content';
import { calculatorName, calculatorSummary } from '@/lib/calculator-content';
import { toolsIndexStructuredData } from '@/lib/calculator-structured-data';
import { calculatorGroup, CALCULATOR_GROUPS, CALCULATOR_PATHS, CALCULATOR_TOOLS } from '@/lib/calculator-tools';
import { COMPARE_LINK_LABEL, COMPARE_TOOLS_PROMPT } from '@/lib/compare/link-labels';
import { compareIndexAvailable, compareIndexPath } from '@/lib/compare/registry';
import type { HomeLanguage } from '@/lib/intl-languages';
import { MEAL_PLAN_PATH } from '@/lib/meal-plan';
import { MEAL_PLAN_COPY, MEAL_PLAN_NAME } from '@/lib/meal-plan-content';
import { VN_CALORIE_TABLE_COPY, VN_CALORIE_TABLE_PATH } from '@/lib/vn-calorie-table';
import { TOOLS_INDEX_COPY } from '@/lib/tools-index-content';
import {
  EMBED_LANDING_TOOLS_HUB_LINK,
  EMBED_LANDING_TOOLS_HUB_PROMPT,
  embedLandingPath,
} from '@/lib/embed-landing-content';

/**
 * The tools index in one language: every calculator in the registry as a card (its name and
 * one-sentence description, from the tool's own content), under the three group headings. A group
 * with no tool is left out. It grows by itself as tools are added to the registry.
 */
export function ToolsIndexPage({ language }: { language: HomeLanguage }) {
  const copy = TOOLS_INDEX_COPY[language];
  const groups = CALCULATOR_GROUPS.map((group) => ({
    group,
    tools: CALCULATOR_TOOLS.filter((tool) => calculatorGroup(tool) === group),
  })).filter(({ tools }) => tools.length > 0);
  const scanner = isScannerLocale(language) ? language : undefined;
  const ordered = groups.flatMap(({ tools }) => tools);
  const toolItems = ordered.map((tool) => ({ name: calculatorName(tool, language), path: CALCULATOR_PATHS[tool][language] }));
  const energyCount = groups.find((group) => group.group === 'energy')?.tools.length ?? 0;
  const listed =
    language === 'vi'
      ? [
          ...toolItems.slice(0, energyCount),
          { name: MEAL_PLAN_NAME, path: MEAL_PLAN_PATH },
          ...toolItems.slice(energyCount),
        ]
      : toolItems;

  return (
    <div className="bg-[#EEF4F0]">
      <JsonLd
        data={toolsIndexStructuredData({
          language,
          name: copy.h1,
          description: copy.metaDescription,
          items: [
            ...(scanner ? [{ name: CALORIE_SCANNER_HUB[scanner].name, path: CALORIE_SCANNER_PATH[scanner] }] : []),
            ...listed,
          ],
        })}
      />
      <div className="container mx-auto px-4 pb-20 pt-28 sm:px-6 md:pt-32 lg:px-10 xl:px-16">
        <header className="max-w-2xl">
          <h1 className="font-display text-4xl font-extrabold tracking-[-0.03em] text-primary-forest md:text-5xl">
            {copy.h1}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-muted">{copy.intro}</p>
          {language === 'vi' ? (
            <p className="mt-4 text-base leading-relaxed text-muted">
              Khi đã có mức calo trong ngày, xem{' '}
              <Link
                href="/blog/mon-viet-duoc-log-nhieu-nhat"
                className="font-semibold text-primary-forest underline decoration-primary-teal/60 underline-offset-2 hover:text-foreground"
              >
                món Việt được log nhiều nhất
              </Link>{' '}
              để đối chiếu khẩu phần thường gặp.
            </p>
          ) : null}
        </header>

        {groups.map(({ group, tools }) => (
          <section key={group} className="mt-12">
            <h2 className="font-display text-2xl font-bold text-foreground">{copy.groups[group]}</h2>
            <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {group === 'energy' && scanner && (
                <li>
                  <Link
                    href={CALORIE_SCANNER_PATH[scanner]}
                    className="block h-full rounded-3xl bg-white p-6 ring-1 ring-primary-forest/10 transition-shadow hover:ring-primary-forest/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-teal"
                  >
                    <h3 className="font-display text-lg font-bold text-primary-forest">
                      {CALORIE_SCANNER_HUB[scanner].name}
                    </h3>
                    <p className="mt-2 text-base leading-relaxed text-muted">{CALORIE_SCANNER_HUB[scanner].summary}</p>
                  </Link>
                </li>
              )}
              {tools.map((tool) => (
                <li key={tool}>
                  <Link
                    href={CALCULATOR_PATHS[tool][language]}
                    className="block h-full rounded-3xl bg-white p-6 ring-1 ring-primary-forest/10 transition-shadow hover:ring-primary-forest/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-teal"
                  >
                    <h3 className="font-display text-lg font-bold text-primary-forest">{calculatorName(tool, language)}</h3>
                    <p className="mt-2 text-base leading-relaxed text-muted">{calculatorSummary(tool, language)}</p>
                  </Link>
                </li>
              ))}
              {group === 'energy' && language === 'vi' ? (
                <>
                  <li>
                    <Link
                      href={MEAL_PLAN_PATH}
                      className="block h-full rounded-3xl bg-white p-6 ring-1 ring-primary-forest/10 transition-shadow hover:ring-primary-forest/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-teal"
                    >
                      <h3 className="font-display text-lg font-bold text-primary-forest">{MEAL_PLAN_NAME}</h3>
                      <p className="mt-2 text-base leading-relaxed text-muted">{MEAL_PLAN_COPY.intro}</p>
                    </Link>
                  </li>
                  <li>
                    <Link
                      href={VN_CALORIE_TABLE_PATH}
                      className="block h-full rounded-3xl bg-white p-6 ring-1 ring-primary-forest/10 transition-shadow hover:ring-primary-forest/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-teal"
                    >
                      <h3 className="font-display text-lg font-bold text-primary-forest">{VN_CALORIE_TABLE_COPY.h1}</h3>
                      <p className="mt-2 text-base leading-relaxed text-muted">{VN_CALORIE_TABLE_COPY.metaDescription}</p>
                    </Link>
                  </li>
                </>
              ) : null}
            </ul>
          </section>
        ))}

        {compareIndexAvailable(language) && (
          <p className="mt-12 max-w-2xl text-base leading-relaxed text-muted">
            {COMPARE_TOOLS_PROMPT[language]}{' '}
            <Link
              href={compareIndexPath(language)}
              className="font-semibold text-primary-forest underline decoration-primary-teal/60 underline-offset-2 hover:text-foreground"
            >
              {COMPARE_LINK_LABEL[language]}
            </Link>
          </p>
        )}

        <p className="mt-12 max-w-2xl text-base leading-relaxed text-muted">
          {EMBED_LANDING_TOOLS_HUB_PROMPT[language]}{' '}
          <Link
            href={embedLandingPath(language)}
            className="font-semibold text-primary-forest underline decoration-primary-teal/60 underline-offset-2 hover:text-foreground"
          >
            {EMBED_LANDING_TOOLS_HUB_LINK[language]}
          </Link>
        </p>

        <p className="mt-12 max-w-2xl text-sm leading-relaxed text-muted">{copy.note}</p>
      </div>
    </div>
  );
}
