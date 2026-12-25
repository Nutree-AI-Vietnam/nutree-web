# Site context

Filled in with the team on 2026-10-18. Every answer came from the team or from a named source.
Anything still open is marked _Missing_ or "not yet defined".

## 1. Site and CMS

- **URL:** https://nutreeai.com
- **CMS:** None. Content is MDX files in this repo (`content/blog/<slug>.mdx`), published at
  `/blog/<slug>` by the Next.js 15 (App Router) site.

## 2. What we sell, to whom, at what price

- **Product:** Nutree, a paid mobile app. There is no free tier.
- **For whom:** People everywhere who care about health and wellness.
- **Content scope (Alex, 2026-12-03):** whole health, not only eating: nutrition, weight, movement and
  exercise, sleep, stress, hydration and daily habits. Health content rules in section 7 apply to all of
  it, and an article says the app does something only when it really does.
- **Price:** We sell at several price variants. Never state a specific price in content.

### App features confirmed by Alex on 2026-12-03

Asked directly for the comparison pages. Content may state these; `src/lib/compare/nutree-facts.ts`
cites this list.

- **The app has:** logging a meal by voice; searching the food database by name; vitamins and
  minerals (micronutrients) as well as calories and macros; logging workouts and steps; water
  tracking; Apple Health sync; Health Connect sync on Android; smartwatch connection; an AI assistant
  you can chat with.
- **The app does not have:** an intermittent-fasting tracker; a web version (it is a phone app only).

## 3. Who buys

- **Buyer situations (all count):**
  - Someone trying to lose weight
  - A gym-goer tracking protein
  - Someone managing a health condition
  - A busy office worker
- **Words buyers use (per the team):** "scan calo", "keep track", "gym", "hydration", "meal planner"
- **What people actually search (Google Search Console, top queries, last 3 months, read on
  2026-10-18):**

  | Query | Clicks | Impressions |
  |-------|-------:|------------:|
  | nutreeai | 460 | 586 |
  | nutree | 297 | 656 |
  | nutree ai | 285 | 362 |
  | nutreeai com | 151 | 166 |
  | nutree app | 90 | 182 |
  | nutreai | 24 | 29 |
  | nutreeai.com | 21 | 25 |
  | nutree apk | 12 | 27 |
  | app nutree | 10 | 31 |
  | nutree ai vietnam | 3 | 7 |

  Every top query is a search for the brand name. People who find us on Google already know the
  name. None of the buyer words above, and no generic phrase such as "calorie counter" or "app
  đếm calo", reaches the top 10 yet.
- **Target language:** Vietnamese first. Since 2026-10-25 (the team's request) there is also an English
  blog at `/en/blog`, separate from the Vietnamese one so each language ranks on its own.
- **Home pages in five more languages (from 2026-12-02, Alex's request):** `/es`, `/fr`, `/de`, `/ja`
  and `/zh` translate the home page only, in the app's other five languages. Their links (blog, FAQ,
  policies, quiz) lead to the English pages. Text is in `src/lib/translations-intl.ts`; it carries the
  same claims as English and no more. Japanese has a blog (`/ja/blog`, from 2026-12-02), and
  the header, footer and home page of `/ja` link to it instead of the English blog. Spanish, French, German and
  Chinese blogs (`/es/blog`, `/fr/blog`, `/de/blog`, `/zh/blog`) are set up the same way but have no posts yet: they
  are noindex, out of the sitemap and not linked until the first post is published, then switch on by themselves.
  Write those posts natively for searchers in that language (national food-composition sources, links as
  `/<code>/blog/<slug>`); see `content/blog/README.md`.
- **Eight more site languages (from 2026-12-06, Alex's request):** `/zh-tw` (Traditional Chinese, Taiwan),
  `/ko`, `/th`, `/id`, `/ms`, `/ru`, `/km` and `/my` bring the site to every language of the mobile app.
  Each has the home page, every calculator, the tools index, the policies, FAQ, Why Nutree, Science &
  Sources, Contact and delete-account, translated from English by a machine with no native review (same
  claims, no more). They have no blog and no comparison pages: their blog links go to the English blog.
  How a language is wired: `docs/adding-a-language.md`.
- **English blog focus (from 2026-11-08):** international English searchers — global foods, nutrition
  basics, weight loss, meal plans and calorie-tracking apps. Do not add new English posts about
  Vietnamese dishes; those stay on the Vietnamese blog. Existing `/en/blog/pho-calories` and
  `/en/blog/banh-mi-calories` are legacy.
- **Content production:** the daily "Nutree SEO" scheduled task (see `seo-process.md`) writes at most one SEO
  article per run and opens it as a pull request. Vietnamese mix stays food-calories heavy;
  English mix is international topics only (no món Việt). The Claude Cloud Routine "Daily SEO" (`nutree-seo-daily`) was retired on 2026-12-25; see `docs/seo/daily-job-cloud.md`.

## 4. Main competitors

- **MacroFactor**: a macro tracker by Stronger By Science.
  [App Store](https://apps.apple.com/us/app/-/id1553503471)
- **MyFitnessPal**: https://www.myfitnesspal.com
- **Dietfit**: Dietfit AI: Calorie Tracker by c0x12c Inc. It estimates calories from meal photos
  and runs on a subscription. [App Store](https://apps.apple.com/app/id6747063701)

## 5. Current authority

From the free Ahrefs Website Authority Checker for `nutreeai.com`, read on 2026-10-18:

| Metric | Value |
|--------|-------|
| Domain Rating | **0** |
| Referring domains ("Linking websites") | **861** (35% dofollow) |
| Backlinks | **913** (35% dofollow) |

Note: a DR of 0 alongside 861 referring domains usually means almost none of the linking sites
carry authority of their own. Review the "Top 100 backlinks" list in Ahrefs before relying on
these links.

## 6. Pages that make money today

- **Money page (per the team):** https://quiz.nutreeai.com. The quiz builds a personalized plan
  and leads to the purchase. The site sends people there from the home hero, the final CTA and
  the CTA in every blog post (`SITE_CONFIG.quizUrl` in `src/lib/constants.ts`).
- **Top pages by clicks.** Source: Google Search Console, Performance, last 3 months, read on
  2026-10-18 from screenshots. Search Console lists 13 pages in total; the top 10 are below.

  | # | Page | Clicks | Impressions |
  |---|------|-------:|------------:|
  | 1 | https://nutreeai.com/ | 1,749 | 3,720 |
  | 2 | https://nutreeai.com/pricing | 30 | 1,270 |
  | 3 | https://nutreeai.com/faq | 28 | 1,310 |
  | 4 | https://nutreeai.com/cancellation | 10 | 761 |
  | 5 | https://nutreeai.com/complaints | 10 | 705 |
  | 6 | https://nutreeai.com/payment | 7 | 674 |
  | 7 | https://nutreeai.com/terms | 5 | 935 |
  | 8 | https://quiz.nutreeai.com/ | 3 | 129 |
  | 9 | https://nutreeai.com/research | 2 | 403 |
  | 10 | https://nutreeai.com/blog/macro-la-gi | 0 | 48 |

- **What the data shows:**
  - The home page gets nearly all organic clicks.
  - The quiz, which is the page that makes money, gets only 3 clicks from search. Its traffic
    arrives through links from the main site, not from Google.
  - Rows 2 to 7 are policy pages. `/pricing` is a pricing *policy* page with no specific prices,
    which fits rule 1 in section 7.
  - The only blog post in the top 10 is `/blog/macro-la-gi`, with 0 clicks and 48 impressions.

## 7. What we must never do

The team confirmed these apply everywhere. Rules 2 to 8 match the health content rules in
`content/blog/README.md`.

1. Never state a price. We sell at several price variants.
2. Never make medical promises: no "chữa khỏi" (cures), "đảm bảo" (guaranteed), or "lose X kg in
   Y days". For illness, pregnancy, eating disorders or medication, tell readers to ask a doctor.
3. Never invent statistics, studies, quotes, experts, testimonials, user counts or rankings. Never
   say a doctor or dietitian wrote or reviewed content.
4. Never give a number without a source.
5. Never recommend extreme diets, skipping meals, diet pills or supplements, or fasting for
   at-risk people.
6. Never claim Nutree is free, 100% accurate or a medical tool. Never cite user numbers, ratings
   or store rankings.
7. Never call the quiz free or say how long it takes.
8. Never link to other calorie-counting apps, except on comparison pages, where the competitor's official
   pages may be linked as `rel="nofollow noopener"` sources and nowhere else (see "Competitors" below).

**Decisions by Alex on 2026-12-02 (they narrow rules 3 and 6 for the home page only):**

- The four home page testimonials are real. Keep them, with the disclaimer above them.
- The home page may show the store rating, and its structured data may carry it, as long as the
  number is read from the store listings and dated (`STORE_RATING` in `src/lib/constants.ts`:
  4.7 on the App Store in Vietnam from 4,629 ratings, 4.7 on Google Play, read 2026-12-02).
- "Tải miễn phí" (free to download) stays in the home description. The stores list the app as a
  free download with plans sold inside it. Rule 6 still forbids saying Nutree itself is free.
- Blog posts keep rules 3 and 6 unchanged: no ratings, user numbers or store rankings there.

**Tone of voice:** friendly.

**Competitors (decided by Alex on 2026-12-03):** comparison pages ("<app> alternative", under `/so-sanh`,
`/en/compare` and `/<lang>/compare`; see `docs/adding-a-comparison.md`) may name competitors, compare
Nutree with them, and cite their official pages as `nofollow` sources. Everywhere else, including blog
posts, rule 8 applies as written: name them if needed, never link to them. Rules 3 and 4 still apply,
so every statement about a competitor needs a source on that competitor's own official website, help
centre or store listing (never review sites, forums or "best apps" lists). On compare pages only:

- Competitor links appear only in the Sources list, with `rel="nofollow noopener"`.
- Say where the competitor is stronger. No denigrating adjectives, no claims about a rival's accuracy,
  bugs or business, nothing that cannot be pointed to on its own page.
- The word "free" and its translations may describe a competitor's plan as that competitor's own page
  describes it. Never describe Nutree, its quiz or its download as free. Still no prices for anyone
  (competitors included), no "best", no ratings, rankings, user counts or testimonials.
- Nutree is never declared the winner; the page helps the reader choose. Nutree facts come only from
  what this repo states; what it does not state is shown as "not stated".

Competitor list (the pages to build, one per app):

- Global: MyFitnessPal (done), Cal AI, Lose It!, Cronometer, MacroFactor, Yazio, Lifesum, Foodvisor.
- Regional: あすけん and カロミル for Japanese; Fitia for Spanish; 薄荷健康 for Chinese.
