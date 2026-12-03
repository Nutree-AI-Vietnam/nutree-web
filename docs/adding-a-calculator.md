# Adding a calculator

Sitemap, footer, related links, language picker, route ownership, the tools index (`/cong-cu`,
`/en/tools`, `/<lang>/tools`) and the generic tests all read the registry. A new tool is new files
plus two registry lines. Use `calorie-deficit` as the model for every path below.

## Checklist (`<id>` = registry id, e.g. `calorie-deficit`; `<slug>` = English slug)

1. **Registry line** in `src/lib/calculator-tools.ts`: add one line above
   `// --- add new tools above this line ---`:
   `{ id: '<id>', vi: '<vi-slug>', other: '<slug>-calculator', group: 'energy' | 'body' | 'lifestyle' },`
   `group` picks the heading on the index (energy and weight; body measurements; activity, sleep and
   hydration). The `CalculatorTool` type, `CALCULATOR_PATHS`, the sitemap, the footer and the
   picker follow from it.
2. **Content registry** in `src/lib/calculator-content.ts`: one import line above
   `// --- add new tool imports above this line ---` (the card) and one entry above
   `// --- add new tools above this line ---`:
   `'<id>': { card: <ID>_CARD, content: () => import('./<id>-content').then((m) => m.<ID>_CONTENT) },`
   The map is typed against the registry, so forgetting it fails `npm run type-check`.
3. **New files** (none edits a shared file):
   - `src/lib/<id>.ts`: pure logic. Reuse `tdee.ts` / `units.ts`, never copy a formula.
   - `src/lib/calculators/<id>/card.ts`: `CalculatorCard`, the `name` (link label; unique per
     language, and the vi/en `metaTitle` must start with it) and a one-sentence `summary`, x7.
   - `src/lib/calculators/<id>/{vi,en,es,fr,de,ja,zh}.ts`: page copy, same sections as BMI
     (how it works and how to read it, limits, 4–5 FAQ, sources). Add its type to `types.ts` only if
     the form needs fields no existing copy type has.
   - `src/lib/<id>-content.ts`: `<ID>_COPY`, `<ID>_PATH`, `<ID>_LANGUAGE_ALTERNATES`, the sources and
     `<ID>_CONTENT: CalculatorContent` (copy `calorie-deficit-content.ts`).
   - `src/components/tools/<Id>Calculator.tsx` (client) and `<Id>CalculatorPage.tsx`, which wraps it
     in `CalculatorPageShell` (JSON-LD, FAQ, sources, related tools come from the shell).
4. **Three route files**, copied from `calorie-deficit` and renamed: `src/app/(vi-static)/<vi-slug>/page.tsx`,
   `src/app/(en)/en/<slug>-calculator/page.tsx`, `src/app/(intl)/[lang]/<slug>-calculator/page.tsx`.
5. **Tests**: add `tests/<id>.test.ts` (known values, limits, invalid input). These run on every
   tool without edits: `calculator-content.test.ts` (title <= 60 and description <= 160 chars in
   seven languages, unique titles and labels, no price / "free" / "best" / competitor, https sources,
   FAQ 4–5) and `calculator-tools.test.ts` (URLs, hreflang, picker, route locale, index).

## Shared files a new tool touches

| File | How |
| --- | --- |
| `src/lib/calculator-tools.ts` | one appended line (step 1) |
| `src/lib/calculator-content.ts` | one import line and one entry (step 2) |

Nothing else: not `calculator-labels.ts`, the sitemap, `Footer`, `RelatedCalculators`,
`LanguagePicker`, `route-locale.ts`, `intl-languages.ts`, `public/llms.txt` (it links the index) or
any generic test. Parallel branches all append at the same marker lines, so a merge conflict there
is expected: keep every side's line.

## Content rules (site-wide)

No prices; never "free" or a translation; no "best"; no medical promises, diagnosis or treatment
advice; no number without a source link; no other calorie app. Open each source on the day you cite
it. Copy the disclaimer from `limits.text` in `calculators/bmi/en.ts` and add who must ask a
professional: pregnant, under 18, a medical condition, an eating disorder history.
