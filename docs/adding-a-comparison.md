# Adding a comparison ("<app> alternative")

Sitemap, hreflang, language picker, footer, tools index link, route ownership, the index
(`/so-sanh`, `/en/compare`, `/<lang>/compare`) and the generic tests all read the registry. A new
competitor is new files plus two small edits. Use `myfitnesspal` as the model. Rules for this page
type: `site-context.md` section 7 ("Competitors") and `seo-process.md` rules 8 and 20.

## Checklist (`<id>` = e.g. `cronometer`, slug `<id>-alternative`)

1. **Registry line** in `src/lib/compare/registry.ts`, above `// --- add new competitors above this line ---`:
   `{ id: '<id>', slug: '<id>-alternative', languages: ['vi', 'en', ...] },` (only languages you write;
   a regional app may have one). hreflang, sitemap and the index follow; other languages 404.
2. **Content map** in `src/lib/compare/content.ts`: one import line (the card) above
   `// --- add new competitor card imports above this line ---` and one entry above
   `// --- add new competitors above this line ---`:
   `'<id>': { card: <ID>_CARD, content: () => import('./competitors/<id>/content').then((m) => m.<ID>_CONTENT) },`
   The map is typed against the registry, so forgetting it fails `npm run type-check`.
3. **New files** in `src/lib/compare/competitors/<id>/` (none edits a shared file): `facts.ts`
   (`CompetitorFacts`: sources with `checked` dates, one fact per table row), `card.ts` (name = the
   search term, e.g. "Cronometer alternative", plus one sentence, per language), `<lang>.ts` for each
   declared language (`ComparePageCopy`, written natively, see `myfitnesspal/en.ts`) and `content.ts`.

## Research rules (short)

- Open every source on the day you cite it; `checked` is that day. Sources: the competitor's own
  site, help centre, App Store and Google Play listings. Never review sites, Reddit or "best apps"
  lists. If a page blocks you, use the store listings; if a fact cannot be confirmed, leave it out
  (`unknown` shows "not stated") and say so in your report.
- No prices or currency amounts for anyone, no ratings, downloads, user counts or rankings, no
  "best". "Free" only inside `competitorPlan` and `competitorPlanCell`, as the competitor's own page says it.
- Say where the competitor is stronger (at least two sourced points). No denigrating adjectives, no
  claims about accuracy, bugs or business. Nutree is never declared the winner.
- Nutree facts come only from `nutree-facts.ts`; do not add one without the repo text that states it.
- Title starts with the search term (card name), at most 60 characters; description at most 160.
  Find the natural phrase for "alternative to X" in each language; do not translate word for word.

## Shared files a new competitor touches

| File | How |
| --- | --- |
| `src/lib/compare/registry.ts` | one appended line (step 1) |
| `src/lib/compare/content.ts` | one import line and one entry (step 2) |

Nothing else: not the sitemap, footer, tools index, picker, `intl-languages.ts`, route files or any
generic test (`tests/compare-content.test.ts`, `tests/compare-pages.test.ts` cover every competitor).
Parallel branches all append at the same marker lines, so a merge conflict there is expected: keep
every side's line. Run `npm run type-check`, `npm test` and `npm run build` before committing.
