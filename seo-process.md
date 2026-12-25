# SEO process

These rules apply to every page created or edited on nutreeai.com, every time, without anyone
having to ask. Where they are stricter than `content/blog/README.md`, these rules win. Business
context (audience, competitors, tone, what we must never claim) is in `site-context.md`; content
strategy, the 6 Content Pillars, weekly pillar rotation and writing-craft standards are in
`content-pillars.md`.

## Rules

1. **Check before creating.** Before creating a page, check Search Console and the sitemap. If a
   page already targets the keyword, optimize that page instead of creating a new one.
2. **One main keyword per page.** The title starts with that keyword, word for word.
3. **At least 5 internal links to every new page.** They come from pages on the same topic, sit
   inside the body text, and use the new page's main keyword as the anchor.
4. **One anchor, one page.** Never use the same anchor for two different pages.
5. **Structured data that fits the page, validated.** Article for articles, FAQPage for FAQ
   content, Person for the author, and Organization site-wide.
6. **Update the sitemap after every new page.**
7. **Never invent a number, a quote, a review or a source.** If a fact is missing, ask.
8. **Never rank Nutree first in a list of tools or providers.**
9. **Every change is a pull request that shows the diff.** Since 2026-12-02 the daily task merges
   its own blog pull requests once the checks in "Automated publishing" below pass; nobody has to
   approve them first. Since 2026-12-14 the site owner (Nutree) delegated nutreeai.com SEO changes
   to the SEO agent, which may merge non-blog SEO PRs itself after CI (build, lint, type-check,
   tests, CodeQL, GitGuardian, Vercel) passes and canonicals/sitemap/robots are verified. Backend,
   payments, auth and infra changes still need the owning engineer.

## Standing rules (owner decisions, Dec 2026)

- **2026-12-22:** Do not add or route nutreeai.com CTAs to quiz.nutreeai.com; use App Store / Google Play store badges with `store_link_click` attribution. Exception: existing homepage hero/bottom quiz CTAs and `/mua-goi` stay as they are.
- **2026-12-22:** Answer-first format for new and refreshed posts and guides: a direct 40-65 word answer under each H2, stable H2 anchor ids.
- **Dec 2026:** Never change the title, H1 or meta title of any sleep-calculator page in any locale without strong evidence (meta description, body, tables, FAQ allowed).
- **Dec 2026:** Keep existing blog H2 strings verbatim when refreshing (rehypeSlug anchors are ranked as fragment URLs in Search Console).
- **Dec 2026:** Bylines stay team-only ("Đội ngũ Nutree" / "The Nutree team" / "El equipo de Nutree"); never add a fake reviewer, expert, doctor or badge. No medical claims.
- **Dec 2026:** No "free" / "gratis" / "miễn phí" in calculator copy.
- **Dec 2026:** Content limits: no scaled AI, glossary, city or programmatic pages; no machine-translated copies; no bought, swapped or requested links; max 10 dish-calorie pages; no English posts about Vietnamese food; no blog explainer that cannibalizes a calculator (e.g. EN TDEE explainer vs `/en/tdee-calculator`, `/es/blog/como-calcular-macros` vs `/es/macro-calculator`).
- **Dec 2026:** Published Nutree data uses anonymous aggregates only, every bucket at least 50 logs and 20 distinct users; never user ids or PII.
- **2026-12-24:** Focus locales: vi (`/`), en, es, plus th, id, ms. Locales km, my, zh, de stay noindex.
- **2026-12-26:** Site owner (Nutree) approved re-indexing Arabic. `/ar` is `index, follow`, listed in the sitemap, and included in hreflang.
- **Dec 2026:** Tests must be CodeQL-safe: parse URLs with `new URL(href, 'https://nutreeai.com').hostname` (never `.includes('quiz.nutreeai.com')`), no regex HTML stripping or manual entity unescaping.
- **Dec 2026:** Keep all 5 font weights preloaded.

## Campaign rules (from Paul Vengeons' guide, adopted 2026-10-18)

Source: "The complete 20-prompt SEO campaign process with Claude Opus 5.5" (X post by @VengeonsP,
2026-10-17). The guide presents these as rules of thumb from one practitioner, not proven laws.

10. **Rank every action by the five levers.** The levers are: search intent, the keyword in the
    title, internal links, site authority, and links to the page. An action that serves none of
    them goes to the bottom of the list.
11. **Match the search intent.** Read the live Google results before writing. The page type
    Google shows for a query is the only page type that can rank for it.
12. **Pick battles our authority can win.** Say so plainly when a keyword is out of reach.
    - Prefer keywords with buying intent ("[competitor] alternative", "[A] vs [B]", "[tool] for
      [audience]") over "what is X".
    - Prefer keywords that fewer than half of the top 10 results have in their title.
13. **Title formula.** The keyword word for word, then a colon, then one promise shaped by the
    intent.
    - Add the current year to rankings, comparisons and "best" pages.
    - Keep the title to about 600px and the description to about 920px.
14. **Protect what already ranks.** Before editing a page, check which queries it already gets
    clicks for. If optimizing it for a new query could cost those clicks, create a new page instead.
15. **Verify the report, not just the work.** After every edit, check the diff removed nothing
    that wasn't asked for. Check every ranking we claim on the live Google results that day.
16. **Pace.** Every language that has a blog (vi, en, ja, es, fr, de, zh) gets new pages, each at
    its own pace, and never two pages in one language on one day. The pace is set by how well Google
    indexes that language's posts, not by how fast we can write: a post that is not indexed brings
    no visit. The "Pace per language" table in `seo-roadmap.md` holds each language's current pace
    and the rule for moving it (Alex, 2026-12-03). The steps are 2, 3, 5 and 7 pages a week; seven
    a week in all seven languages is the ceiling, reached only when indexing supports it.
17. **Rewrite what underperforms.** Alex dropped the 90-day rule on 2026-12-02. A post may be
    improved as soon as Search Console shows it needs it (see "Automated publishing"), but not
    more than once in 14 days, so each change has time to show an effect. Rule 14 still applies.
18. **Links in this order.**
    - Internal links come first.
    - Start homepage links from day one.
    - Add links to a specific page only once it has shown potential, and only as many as the top 3
      results have.
    - Never buy a link to a page less than 90 days old.
    - Never do A-to-B link exchanges.
19. **The first page of a category sets the template.** Later pages in that category copy it.
    Since 2026-12-02 it no longer waits for the team as a draft.
20. **Honest comparisons.** A comparison page says where the rival wins.

## The daily content routine

The Claude Cloud Routine "Daily SEO" (`nutree-seo-daily`) was retired on 2026-12-25; see `docs/seo/daily-job-cloud.md`.

The "Nutree SEO" scheduled task runs every day at 09:00 Vietnam time from the Claude desktop app
(task id `nutree-seo-daily`; it replaced the "Nutree - SEM" cloud routine on 2026-12-02, which had
published nothing since 2026-11-08). It reads this file, `site-context.md`, `seo-roadmap.md` and
`content/blog/README.md` before every run.

- **Health check first.** Every run checks the live site before any content work: the home pages
  and the newest post in each language answer 200, their title, description, canonical and hreflang
  sit inside `<head>`, and the newest posts are in `/sitemap.xml`.
- **Indexing watch.** When five or more posts older than 14 days are still unknown to Google, the
  run still writes (Alex, 2026-12-02), and lists the unindexed URLs in its report so a person can
  submit them by hand in Search Console.
- **Pull requests, merged by the task.** The task never pushes to `main` directly. Every page and
  every edit is a pull request, and since 2026-12-02 the task squash-merges its own blog pull
  requests when the checks in "Automated publishing" pass.
- Content goes out at each language's pace (rule 16 and "Pace per language" in `seo-roadmap.md`).
  For each language that is due that day the routine takes that language's next row of the "Daily
  content queue" in `seo-roadmap.md`, and adds five rows for a language whose rows have run out.
  Each page is its own pull request. On Mondays the routine moves each language's pace up or
  down by the rule in that table and says so in its report.
- For the automated daily blog task, a pull request stays open as a draft, for a person, only when
  QA still fails after three rounds or when it touches anything outside blog content. SEO-agent
  changes follow rule 9.

## Automated publishing (decided by Alex on 2026-12-02)

Since 2026-12-03 the task runs as a cloud routine, so it runs whether or not anyone's computer is on.
Its full brief is `docs/seo/daily-job-cloud.md` and its memory is `seo-run-log.md`; both live in this
repo. The task may append to the run log but never edits its own brief.

Alex asked for the blog to run without his approval: write, check, publish, track, rewrite. Rules 9,
17 and 19 above were changed for that. Rules 7 and 8 and section 7 of `site-context.md` were not:
no invented numbers, quotes, reviews or sources, no prices, no medical promises. The QA step exists
to enforce them without a person reading every post.

The task may squash-merge a pull request it opened only when all of these hold:

1. The diff touches only `content/blog/**`, blog images under `public/`, the queue rows and pace
   table in `seo-roadmap.md`, and the run log `seo-run-log.md`. The automated daily blog task never
   merges a pull request that touches code, configuration, rule files or any other page. SEO-agent
   changes follow rule 9.
2. An independent QA agent passed the post (readability, no machine-writing tells, search basics,
   every number sourced with two sources opened and matched, images, call to action).
3. `npm run type-check`, `npm run lint` and `npm run build` pass, and the pull request's own checks
   on GitHub are green.

Since 2026-12-03 this covers all seven blog languages. Posts in ja, es, fr, de and zh are written
by a machine and go live without a native reader (Alex's decision), so for them the QA agent also
checks the language itself: one language throughout, nothing translated word for word, and the
food names, units and formats that market uses.

After the deploy the task opens the page on the live site and confirms status 200, the title and the
canonical. If the live check fails it opens a revert pull request, merges it and reports.

Each week the task also audits existing posts with Search Console and rewrites those that
underperform: impressions but a position worse than 10, or a click rate well under what the position
should give. At most three rewrites a week, none on a post changed in the last 14 days, and never by
removing a section that already brings clicks (rule 14). A rewrite follows the same QA and merge
path as a new post.

## How each rule works in this repo

1. **Existing pages:** the sitemap is `src/app/sitemap.ts` (live at `/sitemap.xml`). To find
   blog posts that already target a keyword, run `grep -h '^title:' content/blog/*.mdx` (Vietnamese)
   and `grep -h '^title:' content/blog/en/*.mdx` (English). Live Search Console data comes from the
   `search-console` MCP (`sc-domain:nutreeai.com`): use `search_analytics` and `search_insights`
   (striking_distance, low_ctr, movers) before picking or editing a keyword. Ahrefs remains
   unavailable on the current plan.
2. **Title:** `title` in the post frontmatter is the page's H1 and its search title. Rule 2 is
   stricter than the README, which only asks for the keyword "near the start".
3. **Incoming links:** these are edits to existing posts. If one of those posts gets clicks,
   rule 9 applies to it.
4. **Anchor check:** before adding a link, grep `content/blog/` for the anchor text and confirm
   it doesn't already point to a different page.
5. **Structured data:** it is built in `src/lib/structured-data.ts` (Organization, WebSite,
   MobileApplication) and `src/lib/blog-structured-data.ts` (BlogPosting, Blog, BreadcrumbList,
   ItemList; one Blog per language, and `workTranslation`/`translationOfWork` between translated
   posts). Validate with Google's Rich Results Test and the Schema Markup Validator.
6. **Sitemap:** blog posts and categories in both languages are added to the sitemap automatically,
   with `hreflang` alternates for translated pairs. Any other new
   page has to be added to `ROUTES` in `src/app/sitemap.ts` by hand.
7. **Missing facts:** this is the same rule as the README's "Invent nothing" and rule 3 in
   `site-context.md`.
8. **Tool lists:** outside comparison pages, competitors may be named but never linked (rule 8 in
   `site-context.md`). On comparison pages (decided by Alex on 2026-12-03) they are named and compared,
   and their official pages are linked only in the Sources list as `rel="nofollow noopener"`; every
   statement about them needs a source on their own site and the page says where they are stronger
   (rule 20). The rules for that page type are in section 7 of `site-context.md`.
9. **Pages with clicks:** the list of pages that get clicks is in section 6 of `site-context.md`.

10. **Two languages:** the Vietnamese blog is `/blog`, the English one `/en/blog` (see "English posts"
    in `content/blog/README.md`). Each English page is a new page for rules 1–20: its own keyword, its
    own live-results check and the one-page-a-day pace. The English blog is international (global
    foods and nutrition), not Vietnamese-dish translations; `translationOf` / `hreflang` only when
    the same international topic exists in both languages.

## Open questions

- **Named author:** the guide says a real named author beats "the editorial team". The README
  fixes the byline as "Đội ngũ Nutree" (the Nutree team). This is the same question as Person
  markup below.

- **Person for the author:** posts have no author field, and the README fixes the byline as
  "Đội ngũ Nutree". It also forbids saying a doctor or dietitian wrote or reviewed a post. There
  is no real named author to describe, so Person markup can't be added without inventing one.
  Who is the author?
- **At least 5 incoming links:** the blog has 8 posts, so most topics don't yet have 5 pages on
  the same topic. When there are fewer, should the new page wait, or link from as many as exist?
- **FAQPage:** posts have a "Câu hỏi thường gặp" section, but no FAQPage markup is generated yet.
