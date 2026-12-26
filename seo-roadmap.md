# SEO roadmap

Where nutreeai.com stands on each part of the campaign process in `seo-process.md` (rules 10 to 20,
from Paul Vengeons' 20-prompt guide). Last updated 2026-12-26. Every number here comes from
`site-context.md` or the repo. Anything that needs data we don't have yet is marked **Needs data**.

## 1M Impressions/Day pSEO Scale Roadmap (Active Executive Plan)

> **Handoff note for all future agents (Antigravity, Claude, Codex, John - SEO):**
> This is the founder-approved 3-stage scaling schedule from `~11.6k imp/day` (baseline 2026-12-26) toward `1,000,000 imp/day`.
> **Hard guardrails:** zero AI tokens on user-facing web tools, primary-source verified nutrition numbers only (USDA FoodData Central, Viện Dinh dưỡng Quốc gia, MEXT, KFCT, or Nutree 340k+ anonymized aggregates), App Store / Google Play CTAs only (no `quiz.nutreeai.com`), and NEVER generate thin AI-filler paragraphs (avoid Google Scaled Content Abuse).

| Stage | Target Date | Scope & Concrete Deliverables | Go/No-Go Gate Before Next Stage | Status |
|---|---|---|---|---|
| **Chặng 1 (Stage 1)** | **2026-12-26** | **Food Calorie Database pSEO v1** (`src/lib/food-db/`): 5 interactive hubs + 165 verified foods (**VI** `/calo` 50 · **EN** `/en/calories` 40 · **JA** `/ja/calories` 25 · **KO** `/ko/calories` 25 · **ES** `/es/calories` 25 = **170 new static pages**, site total **923 pages**). Interactive gram/serving calculator, MET burn time, `NutritionInformation` + `FAQPage` JSON-LD, Footer/Sitemap/llms.txt wired. | Wait 30 days & verify **>80% indexation** of `/calo/*` and `/*/calories/*` in GSC with zero manual actions or quality drop. | **DONE** (`09e2dca`) |
| **Chặng 2 (Stage 2)** | **2027-01-26** | **Scale Food DB to 1,500–5,000 pages + Expand Global Calculators:**<br>1. Expand `src/lib/food-db/data-{vi,en,ja,ko,es}.ts` (or structured JSON import from USDA FoodData Central / MEXT / KFCT / Viện Dinh dưỡng) to **300–1,000 verified foods per locale**.<br>2. Add `id`, `ru`, `th`, `fr` food hubs if Stage 1 indexation & CTR are healthy.<br>3. Add **5 high-volume global calculators × 12+ indexed locales** (`steps-to-calories`, `intermittent-fasting-16-8`, `walking-calories`, `running-pace`, `caffeine-half-life`).<br>4. Push **PR & Embed Backlinks** (`/embed` + Q1 Seasonal Eating Report) to lift Domain Authority (DR). | Verify GSC impressions reach `50k–150k/day`, Stage 2 indexation >80%, and Core Web Vitals remain green. | **SCHEDULED (2027-01-26)** |
| **Chặng 3 (Stage 3)** | **2027-02-26** | **Scale Food DB to 15,000–30,000+ pages (Global FatSecret-grade):**<br>1. Automate verified USDA/MEXT/KFCT/VDD food catalog ingestion into partitioned static/ISR food pages (avoid Next.js static build timeout by switching `/calo/[slug]` and `/[lang]/calories/[slug]` to **ISR / on-demand `generateStaticParams` for top 500 + `dynamicParams = true` + `revalidate = 604800`** once total foods > 3,000).<br>2. Add **Food-vs-Food Comparison pSEO** (e.g., `/calo/so-sanh/com-trang-vs-khoai-lang`, `/en/calories/compare/white-rice-vs-brown-rice`) for top-searched pairs.<br>3. Double down on **PR Data Reports & Widget Backlinks** to push DR 50–60+ so Top 7 pages move into Top 1–3. | Target trajectory: `300k → 1,000,000+ impressions/day`. | **SCHEDULED (2027-02-26)** |

### Quick Agent Checklist When Executing Stage 2 (2027-01-26) or Stage 3 (2027-02-26)
1. Run `node scripts/seo-report.mjs --days 28 --ga4 540566618` first and record impressions, clicks, CTR, and `/calo` + `/*/calories` performance.
2. Verify `sitemap-lastmod.ts` & `sitemap-lastmod-map.ts` stay updated (`tests/seo-indexing.test.ts` must pass 10/10).
3. Respect `NOINDEX_LOCALES` (`km`, `my`, `zh`, `de`) — never put noindex locales in `sitemap.ts`.
4. After `npm run type-check && npm run lint && npm run build`, submit `sitemap.xml` via GSC API and ping IndexNow.

## Site audit (2026-12-02)

Read from the live site, the repo and Search Console (28 days to 2026-11-30) on 2026-12-02.

| # | Finding | Evidence | Status |
|---|---------|----------|--------|
| 1 | On every Vietnamese page the title, description, canonical, hreflang, robots and Open Graph tags were in `<body>`, not `<head>`. English pages were correct. | Raw HTML of `/`, `/blog`, `/faq`, a post. Search Console URL inspection showed no user-declared canonical for `/` and `/mua-goi`, and one for `/en`. Cause: `(vi)/layout.tsx` reads the request, so Next streams the metadata. | Fixed by `htmlLimitedBots` in `next.config.js` (pull request of 2026-12-02). Re-inspect `/` after deploy. |
| 2 | No post published after 2026-10-30 has a single impression, and the two inspected are "URL is unknown to Google". | 10 posts: `xoi`, `bun-dau-mam-tom`, `mi-quang`, `banh-bao`, `cha-gio`, `com-chien`, `ca-phe-sua-da`, `trung-vit-lon`, `banh-canh`, and `/en/blog/banh-mi-calories`. Inspected: `xoi`, `trung-vit-lon`. The sitemap lists them and was last read on 2026-12-01. | Open. Cause not known. Submit them by hand in Search Console; the daily task holds new pages while this backlog stands. |
| 3 | Blog impressions grew from about 40 a day to about 900 a day, but clicks did not. | 28 days: 17,241 impressions in Vietnam, 332 clicks, most of them brand searches on `/`. Dish posts sit at positions 5 to 8 with a CTR of 0.0 to 0.5%. `/en/blog/pho-calories`: 3,102 impressions, position 8.2, 1 click. | Open. These posts are inside their 90 days (rule 17). |
| 4 | The live `robots.txt` blocks the fetchers AI assistants use to read a page for a user: `ChatGPT-User`, `Claude-User`, `Perplexity-User`, plus `GPTBot`, `ClaudeBot`, `Google-Extended`. | Cloudflare's managed block is placed ahead of the rules from `src/app/robots.ts`. | Open. This works against Part 4 (GEO). It is a Cloudflare dashboard setting, not code. |
| 5 | Cloudflare answers non-browser requests with a 403 challenge page, including `/sitemap.xml`. | `curl` with a browser or Googlebot user agent, 2026-12-02. Googlebot itself gets through (last crawl of `/` on 2026-12-01). | Open. Check Security events in Cloudflare for Bing, Cốc Cốc and link-preview bots. |
| 6 | The home page shows four testimonials with weight results ("Giảm 7kg trong 3 tháng") and "chính xác nhất", a 4.7 rating with "5000+ đánh giá", and a description ending "Tải miễn phí". | Rules 3 and 6 in section 7 of `site-context.md` forbid invented testimonials, accuracy claims, ratings and calling Nutree free. | Open. The team has to confirm each one is real and wanted. |
| 7 | `/faq` and the posts' FAQ sections have no FAQPage data. `quiz.preview.nutreeai.com` shows in search results. | Raw HTML; Search Console pages report. | Open. |

Speed is fine: Lighthouse mobile 97 to 98 on `/`, `/en` and a post. Real-user LCP on `/` is 2.7 s
(Google's "good" line is 2.5 s).

## Part 0: setup

| Step | Status |
|------|--------|
| Context file (prompt 1) | Done: `site-context.md` |
| Rules file (prompt 2) | Done: `seo-process.md` |
| Connected data source | **Live.** Search Console MCP (`search-console` → `sc-domain:nutreeai.com`) since 2026-11-08. Ahrefs connector still returns "Insufficient plan". |
| Two-minute test (top 5 pages from the data source match Search Console) | **Runnable.** Compare `search_analytics` (dimension `page`, last 28 days) with section 6 of `site-context.md` and refresh that section when the top pages shift. |

## Part 1: pick the battles

- **Authority check (prompt 3):**
  - Ahrefs reports DR 0 with 861 referring domains.
  - The guide's line is about 50 referring domains, but a DR of 0 means those domains pass almost
    nothing.
  - Working assumption: treat the site as having **no authority**, so no competitive keyword is
    in reach yet.
- **Current search demand:**
  - Every top query in Search Console is the brand name ("nutreeai", "nutree", "nutree ai", ...).
  - We have no non-brand clicks yet.
- **Search Console trend.** Source: the team's daily export of site-wide clicks, impressions, CTR
  and position, 2026-07-17 to 2026-10-16.

  | Period | Days | Clicks | Clicks/day | Impressions | CTR |
  |--------|-----:|-------:|-----------:|------------:|----:|
  | Jul 17 – Aug 7 | 22 | 152 | 6.9 | 484 | 31.4% |
  | **Aug 8 – Aug 28 (spike)** | 21 | **1,260** | **60.0** | 2,244 | 56.1% |
  | Aug 29 – Oct 6 | 39 | 278 | 7.1 | 915 | 30.4% |
  | Oct 7 – Oct 8 (small spike) | 2 | 50 | 25.0 | 132 | 37.9% |
  | Oct 9 – Oct 16 | 8 | 63 | 7.9 | 323 | 19.5% |
  | **Total** | 92 | **1,803** | 19.6 | 4,098 | 44.0% |

  - **70% of all clicks (1,260 of 1,803) came in three weeks, Aug 8–28.** The peak was 248
    clicks on Aug 9.
    - The average position was about 1.4 and the CTR over 50%, which looks like people
      searching the brand name.
    - **The cause is unknown.** The team wasn't sure when asked on 2026-10-18. Don't attribute
      the spike to anything without a source.
  - **Outside the spikes, the site gets about 7 clicks a day.** That was true before the spike
    and is true again after it.
  - **Since the blog started (Oct 12):** impressions are up a little (about 40 a day against
    about 23 a day in September), but CTR fell to about 18–20%.
    - The new impressions aren't turning into clicks yet.
    - It's too early to judge, because of the 90-day rule (rule 17).
  - **This export has no per-page or per-query positions**, so the quick wins (prompt 6) still
    need the Pages and Queries export with the Position column.
- **Content so far:** 8 blog posts in 7 days (2026-10-12 to 2026-10-18).
  - 4 are "what is X / how to calculate" posts: macro, TDEE, thâm hụt calo, protein.
  - 2 are Vietnamese food calories: phở bò, bánh mì thịt.
  - 1 is a list: món ăn sáng giàu protein.
  - 1 is an app explainer: app tính calo bằng hình ảnh.
- **Keyword categories (prompt 4):** **Needs data.** These candidate categories fit the guide's
  patterns but have **not** been checked for volume, results page type or competition:
  - "[competitor] alternative", e.g. app thay thế MyFitnessPal
  - "[A] vs [B]", e.g. MacroFactor vs MyFitnessPal
  - "[app] for [audience]", e.g. app đếm calo cho người tập gym
  - "[Vietnamese dish] bao nhiêu calo" (already started)
- **Title test (prompt 5):** **Needs data.** For each candidate keyword, check whether fewer than
  half of today's top 10 Google results have it in their title. This needs a live results-page
  check.
- **Quick wins (prompt 6):** **Needs data.** Pull a Search Console export with the **position**
  column (Pages and Queries, last 3 months). Then list page and query pairs at positions 5 to 20
  that have real impressions.

## Part 2: build the page

- Pick one category and one keyword from Part 1, then build the first page by hand with the team
  (rule 19).
- That page becomes the template for its category.

## Part 3: links

- **Internal:** add at least 5 contextual links to every page that matters (rule 3).
- **Homepage authority:** start free homepage links now, in parallel with the strategy work. Use
  real sites our buyers read, with no exchanges and no paid links (rule 18).
- **Backlink audit:** review "Top 100 backlinks" in Ahrefs to find out why 861 referring domains
  add up to DR 0.

## Part 4: GEO (being quoted by AI assistants)

- **Evaluation queries (prompt 16):** **Not started.** List 5 to 10 real questions buyers ask AI
  assistants, for example "best calorie app for …". The team should write these from what buyers
  actually ask.
- **Bing Webmaster Tools:** set it up and open the AI Performance report. The guide calls it the
  only free source of the searches AI assistants actually make.
- **Third-party lists:** get Nutree into other people's lists, reviews and threads. Never rank
  Nutree first on our own site (rule 8).

## Bilingual blog (added 2026-10-25)

The team asked for a Vietnamese and an English blog, kept apart so each language ranks on its own,
following vinamilk.com.vn/blogs.

- **Done:**
  - `/en/blog` is a separate English blog with its own categories (`/en/blog/topic/...`), feed
    (`/en/blog/feed.xml`) and sitemap entries. `/blog` and every Vietnamese URL are unchanged.
  - Translated posts are paired by `translationOf`. The pair gets `hreflang` (vi, en, x-default → vi),
    a link to the other language under the title, and `workTranslation`/`translationOfWork` data.
  - English pages carry `og:locale en_US`, `inLanguage en`, English breadcrumbs and an English header
    and footer. The EN/VI switch on a blog page opens the translation, or the other blog's home when
    there is none.
  - Legacy English dish posts (kept live, no more like these): `/en/blog/pho-calories`,
    `/en/blog/banh-mi-calories` (published 2026-11-08 before the international pivot).
- **Strategy change (2026-11-08):** the English blog is international, not a mirror of món Việt.
  New EN pages cover global foods, nutrition basics, weight loss, meal plans and AI calorie tracking.
  Vietnamese dish calories stay on `/blog` only.
- **Not possible yet:** the root `<html lang>` stays `vi` in the server HTML on English pages, since
  the whole site shares one root layout. The content wrapper carries `lang="en"`, and the browser
  switches the root to `en` after load. Google says it detects a page's language from its content
  and ignores `lang`, so this does not affect ranking. Changing it means splitting the app into two
  root layouts, a larger change.
- **Next:**
  1. Draft the first international English page in an approved topic area (nutrition-basics,
     weight-loss-muscle-gain, meal-plans or ai-calorie-tracking) as a pull request (rule 19). Once
     the team approves that template, later EN pages in that category may publish to main.
  2. Give each English post links from other English posts (rule 3) as the English blog grows.
  3. Add Search Console filters for `/en/` to track the English blog separately.
  4. Do not queue English translations of bánh mì, cơm tấm, bún bò Huế, bún chả or any other
     Vietnamese dish.

## Japanese blog (added 2026-12-02)

`/ja/blog` is a third blog, written in Japanese for Japanese searchers (`content/blog/ja/`, see "Japanese
posts" in `content/blog/README.md`). The first three posts were opened as one draft pull request, a
one-off exception to the one-page-a-day pace (rule 16) because Alex asked for the blog and its first
three posts together. After approval, new Japanese pages follow the daily pace. A native reader has to
check the Japanese before the pull request is marked ready: it was written by a machine.

Keyword research (web search from the US on 2026-12-02; the tool shows page-one titles, not volumes, and no
Japanese Search Console data exists for the site yet):

| Keyword | Who is on page one | Verdict |
|---|---|---|
| ラーメン カロリー | Food brands, health-company columns, dietitian-supervised articles | Out of reach; skipped |
| 味噌汁 カロリー 具材別 | Recipe sites and media (Oggi, Benesse, price-comparison sites) | Crowded; skipped |
| おにぎり カロリー | Convenience-store comparison pages, small food and diet blogs, a calorie database page | Picked: an article format a small site can match, and the numbers can come from the MEXT table |
| PFCバランス, PFCバランス 計算 | Gyms, supplement and meal-kit companies, clinics | The head term is out of reach; picked the long tail "PFCバランス 1食" |
| 写真 カロリー計算 アプリ | App Store listings and "best apps" lists | Out of reach, and a list would break rule 8; picked the question "写真でカロリー計算" (accuracy) |

Each post links to the other two and to the TDEE calculator. Rule 3 asks for five incoming links; three
pages cannot give each other five, so each page has two links from the other posts plus links from `/ja`
(latest posts) and `/ja/blog`. Add more Japanese pages before judging.

## Lessons from vinamilk.com.vn/blogs (studied 2026-10-25)

What their blog does, and what we take from it. We learn from their structure and do not copy their
text: copying would be someone else's work, and Google filters duplicate pages.

| They do | We do |
| --- | --- |
| Separate trees per language (`/blogs`, `/en/blogs`), localized category and article slugs, `hreflang` only between real translations | Same since 2026-10-25 |
| English edition is smaller: only some articles are translated | EN is its own international blog, not a dish-by-dish translation of VI |
| Titles are a question plus a promise: "Sữa A2 là gì? Lợi ích…", "Bé bị tiêu chảy nên ăn gì và hạn chế ăn gì…", "TOP 10+ …" | Already our pattern; add the "[situation] nên ăn gì" form (see below) |
| Numbered outline: `1.`, `2.`, `3.` H2s and `3.1`, `3.2` H3s in list articles | Use numbered H3s in list posts, e.g. "món ăn sáng giàu protein" |
| In-body links with descriptive anchors to related posts and to product pages | We link related posts; also link the quiz from the body where the topic fits |
| Category pages act as topic hubs | Same (`/blog/chu-de/...`) |
| Expert author box with Person markup (a real, named doctor) | Open question: no real named author yet; never invent one |
| Article + BreadcrumbList data, `wordCount`, meta keyword | We now also send `wordCount` and `thumbnailUrl` |
| Weak spots: listing descriptions repeat the label, articles use `og:type website`, many posts have no sources or FAQ | We already do better on all three |

**Topic ideas from their pattern** (need a volume and live-results check before use, rule 11):
"giảm cân nên ăn gì", "tập gym nên ăn gì", "ăn kiêng nên ăn gì buổi tối", "TOP món ăn ít calo".
Medical-condition topics ("tiểu đường nên ăn gì") need extra care under the health content rules.
A recipe category like their "Công thức món ngon" (low-calorie recipes with calories per serving)
would be a new category, so its first page goes to the team first (rule 19).

## SEM (paid search)

Before 2026-10-25 nothing in the site code supported paid search: the site had the TikTok pixel and
PostHog, but no Google Ads tag and no UTM handling, and ad click IDs were lost on the way to the
quiz, where people actually buy.

- **Done (2026-10-25, `src/components/providers/AdAttribution.tsx`):**
  - **Attribution reaches the quiz.** UTM tags and ad click IDs (`gclid`, `gbraid`, `wbraid`,
    `fbclid`, `ttclid`, `msclkid`) from the landing URL are kept for the session and added to every
    link to quiz.nutreeai.com, even after the visitor browses other pages first. Paid clicks can now
    be matched to quiz purchases, as long as the quiz records these parameters with the purchase
    (check with the quiz team).
  - **Quiz clicks are measured.** Each click through to the quiz is sent to PostHog as
    `quiz_cta_click`, with the page it came from and the campaign tags. This shows which blog posts and
    campaigns send people to the money page.
  - **Google Ads is ready to switch on.** Set `NEXT_PUBLIC_GOOGLE_ADS_ID` (the `AW-...` ID) and the
    Google tag loads, linked across to the quiz domain. Set `NEXT_PUBLIC_GOOGLE_ADS_QUIZ_LABEL` too and
    each quiz click counts as a conversion. With neither set, nothing loads.
- **Needs the team:**
  1. A Google Ads account: put its ID and conversion label in the deploy environment.
  2. Make the purchase on quiz.nutreeai.com the main conversion (a Google tag on the quiz's thank-you
     page, same `AW-` ID). The quiz-click conversion is a secondary signal.
- **Campaign plan:**
  1. **Brand campaign first:** every top organic query is the brand name (section 3 of
     `site-context.md`), so a small brand campaign protects those searches from competitors' ads.
     Landing page: the home page or the quiz.
  2. **Non-brand ad groups mirror the blog categories**, each landing on the matching post or category
     page with the quiz CTA: "[món] bao nhiêu calo" → the dish post; "app đếm calo" →
     `/blog/app-tinh-calo-bang-hinh-anh`; English "pho calories" → `/en/blog/pho-calories`. Check
     volumes and costs in Keyword Planner first; this file has no numbers for them yet.
  3. **Tag every ad URL** with `utm_source`, `utm_medium=cpc` and `utm_campaign`, so PostHog's
     `quiz_cta_click` events can be split by campaign.
  4. **Ad copy follows section 7 of `site-context.md`:** no price, no "free", no medical promises, no
     user counts.
  5. **Paid data feeds SEO:** paid search terms that convert are the best candidates for new blog
     posts.

## Part 5: keep the machine honest

- **Pace:** at most one page a day. The team chose this on 2026-10-18 (rule 16). The guide's
  suggestion for a site with little authority is about one a week.
  - The daily routine follows the "Daily content queue" below; see "The daily content routine" in
    `seo-process.md`.
  - At the 90-day reviews, check whether daily publishing got pages indexed. If most of them
    weren't indexed, slow down.
- **Categories with an approved first page** (the routine may publish more pages in these):
  - Vietnamese dish calories (VI only). Template: `content/blog/pho-bo-bao-nhieu-calo.mdx`.
- **English international categories waiting for a first page** (since 2026-12-02 the first page is published like any other, rule 19):
  - `nutrition-basics` (e.g. how many calories should I eat, what is TDEE)
  - `weight-loss-muscle-gain` (e.g. calorie deficit for weight loss)
  - `meal-plans` (e.g. high protein breakfast ideas)
  - `ai-calorie-tracking` (e.g. AI calorie tracker from photos)
  - Do not open new posts under `vietnamese-food-calories` in English.
- **New Vietnamese categories waiting for a first page** (the routine drafts these as a pull
  request and, since 2026-12-02, publishes them like any other page, rule 19):
  - "[competitor] alternative"
  - "[A] vs [B]"
  - "[app] for [audience]"
  - "Thực phẩm giàu [X]" (a food list, Vinamilk's "thuc-pham-giau-X" pattern)
  - "[Situation] nên ăn gì" (Vinamilk's "nên ăn gì" pattern)

## Content research: beyond dish calories (2026-12-02)

Alex asked why every post is about calories and which keywords actually work. Two sources, both
read on 2026-12-02. Neither gives search volumes; none are quoted here.

**Our own Search Console (90 days to 2026-11-30):**

- The 20 dish posts drew about 21,000 impressions and 32 clicks. Every one sits at position 5 to 8
  with a CTR of 0.0 to 0.5%. Being shown is not the problem; being clicked is.
- The pages with the best CTR are the ones about the app, not about a dish:
  `/blog/chu-de/ung-dung-ai` 1.6%, `/blog/app-tinh-calo-bang-hinh-anh` 2.1%.
- Outside "calo" and the brand name there are almost no queries, because there is almost no other
  content. The few that appear point at three angles the dish posts only touch:
  "ăn bún thịt nướng có mập không" (12 impressions, position 9.7), "ăn gỏi cuốn có giảm cân không"
  (11, position 10.2); English "beef pho macros" and variants; and trust questions asked next to the
  brand ("có uy tín không", "app này an toàn không", "giá đăng kí", "mã giảm giá").

**Live Google results for 13 topic groups** (web search, composition of page one only; the tool
could not show AI overviews, snippets or autocomplete, and searches from the US):

| Language | Topic | Who is on page one | Verdict |
|---|---|---|---|
| EN | "calorie banking", "weekly calorie budget" | Small app and fitness blogs, a Cronometer forum thread; no major health site | Best fit: it is the feature Nutree is built on |
| EN | "what to do after overeating one day" | Small blogs plus Cleveland Clinic and Healthline | Long tail only |
| EN | "[app] alternative", "[A] vs [B]" | Almost only other apps' own blogs | Open, but about 20 apps compete |
| EN | "how accurate are AI calorie apps" | Only app vendors' blogs | Open to a real test of our own |
| EN | Vietnamese dish calories | Nutrition databases and trackers | Same format that gets no clicks in Vietnamese |
| VI | "app đếm calo", "app tính calo tốt nhất" | Retailers' list articles (Hoàng Hà, FPT Shop, Coolmate) and store listings | Open; none says which app handles Vietnamese dishes |
| VI | "tính TDEE", "tính macro" | Small tool sites (tdee.vn, thehinh.com) beside Decathlon, VnExpress | Open to a real calculator, not an article |
| VI | "body recomposition là gì" | English pages only in the results seen | Looks thin in Vietnamese; check by hand |
| VI | "skinny fat là gì" | Long Châu, AIA, gym brands | Crowded; long tail only |
| VI | "thực đơn tăng cơ giảm mỡ" | Long Châu, Hoàn Mỹ plus small gym sites | Mixed |
| VI | "thực đơn giảm cân 7 ngày", "tập gym nên ăn gì" | Pharmacity, Long Châu, Hello Bacsi | Out of reach (rule 12) |
| VI | "100g ức gà bao nhiêu protein" | FPT Shop, Long Châu, Medlatec | A number answered on the results page; weak link to the app |
| VI | Brand foods ("trà sữa Phúc Long bao nhiêu calo") | Aggregators and the brands | Avoid |

**What changes:** dish-calorie posts drop to at most one page in four. The queue below leads with
the feature (weekly budget), the app comparisons and the "có béo không" angle. A TDEE and macro
calculator is a tool page, not a post, and is tracked separately.

**Rules that still bind these pages:** a comparison says where the rival wins (rule 20), never ranks
Nutree first (rule 8), names competitors without linking to them, and every claim about another app
has a source. An accuracy page reports only numbers from a test we ran. The first page of each new
category is a draft pull request (rule 19).

## Daily content queue (from 2026-10-26)

The Claude Cloud Routine "Daily SEO" (`nutree-seo-daily`) was retired on 2026-12-25; see `docs/seo/daily-job-cloud.md`.

Content goes out in every language that has a blog (VI, EN, JA, ES, FR, DE, ZH), each at the pace in
"Pace per language" below (Alex, 2026-12-03; before that it was one page a day in total). For each
language that is due, the daily "Nutree SEO" scheduled task takes the first row marked "Next" in that
language, then marks it "PR #<number> <date>" in the same pull request. Never two pages in one language
on one day (rule 16).
When a language has no "Next" row, the task adds five rows for it from that language's own searches:
long-tail keywords a small site can win, not translations of rows in another language. The "draft PR"
notes in the Type column are history: since 2026-12-02 a first page of a category no longer waits as
a draft (rule 19). ES, FR, DE and ZH have no rows yet; their blogs went in on 2026-12-03 and stay
hidden from the sitemap and navigation until each has its first post.

### What to write: research first, seven pillars (Alex, 2026-12-03)

Nutree is about whole health, not only food, and the blog had drifted into one page type ("<food>
calories"). From 2026-12-03 every page starts from keyword research done that day, and each language
rotates through seven pillars: food and calories; nutrition basics; weight and body composition; meal
planning; exercise and movement; sleep, stress and daily habits; apps and AI tracking. Never two posts
in a row in one pillar or with one title pattern, and food-calorie posts are at most one in four. The
method and the rules are in "Step 3b" of `docs/seo/daily-job-cloud.md`. Rows in the queue below are leads
from earlier research, not orders. Two blog categories were added for the new pillars in every language:
`van-dong` / `fitness` and `song-khoe` / `healthy-living`.

### Pace per language

Starting point on 2026-12-03: Google had indexed 42 of the site's pages and left 34 out, 21 of them blog
posts marked "Discovered – currently not indexed", at one new page a day. Writing faster than Google
indexes only lengthens that queue, so each language starts low and earns a faster pace.

| Lang | Pages a week | Set on | Why |
| --- | --- | --- | --- |
| VI | 7 | 2026-12-03 | Already gets clicks; about ten posts were still unindexed, so watch for a step down |
| EN | 3 | 2026-12-03 | Impressions but almost no clicks |
| JA | 3 | 2026-12-03 | Three posts, early impressions |
| ES | 1 | 2026-12-08 | Hold at 1/week while DR < 10 to focus crawl budget on VI, EN and JA |
| FR | 1 | 2026-12-08 | Hold at 1/week while DR < 10 to focus crawl budget on VI, EN and JA |
| DE | 1 | 2026-12-08 | Hold at 1/week while DR < 10 to focus crawl budget on VI, EN and JA |
| ZH | 1 | 2026-12-08 | Hold at 1/week while DR < 10 to focus crawl budget on VI, EN and JA |

The steps are 1, 2, 3, 5 and 7 pages a week. A language is due on a given day when it has published fewer
pages in the last 7 days than its number here and none in the last `floor(7 / number)` days minus one
(so 1 a week waits 6 clear days, 2 a week at least two clear days, 3 a week at least one).

Each Monday, for each language, from Search Console and the run log:

- **Indexed share:** of that language's posts between 14 and 45 days old, the share Search Console
  reports as indexed. Needs at least four such posts; with fewer, keep the pace.
- **Step up one** when the indexed share is 80% or more, and the indexed posts together had at least
  one impression in the last 28 days. A language that is indexed but never shown has a keyword
  problem, not a volume problem: fix the queue instead.
- **Step down one** when the indexed share is under 60%. At 2 a week with a share under 40%, pause
  the language and say so at the top of the report.
- Otherwise keep the pace. Never move more than one step in a week.

When the pace moves, change the row (number, date, the share that caused it) in the same pull request
as that day's post.

| # | Lang | Page | Type | Status |
| --- | --- | --- | --- | --- |
| 1 | EN | `banh-mi-calories` (legacy dish translation; last EN dish post) | Legacy | Done 2026-11-08 |
| 2 | VI | `banh-canh-bao-nhieu-calo` ("bánh canh bao nhiêu calo") | Approved | Done 2026-11-08 |
| 3 | EN | "calorie banking" / "weekly calorie budget" (explains the feature Nutree is built on) | New EN category `weekly-budget`: draft PR | PR #90 2026-12-02 (`/en/blog/calorie-banking`, category `weight-loss-muscle-gain`) |
| 4 | VI | "app đếm calo" comparison: which apps recognise Vietnamese dishes, with a first-hand dish test | New category "[app] for [audience]": draft PR | Next (needs a first-hand dish test in the app; the daily job skips it until a person runs that test) |
| 5 | EN | "went over calories one day" / "overate yesterday what to do" (the weekly budget as the answer) | `weekly-budget`, after row 3 is approved | Next |
| 6 | VI | "ăn [món] có béo không" for a dish that has no post yet (see research notes) | Approved (dish template, new angle) | PR #95 2026-12-03 (`/blog/an-bun-ca-co-beo-khong`, keyword "ăn bún cá có béo không") |
| 7 | EN | "Cal AI alternative" or "MyFitnessPal alternative for Asian food" | New EN category "[competitor] alternative": draft PR | Next |
| 8 | VI | "body recomposition là gì" / "ăn bao nhiêu calo để recomp" | New category: draft PR | PR #129 2026-12-08 |
| 9 | EN | "how accurate are AI calorie apps": our own test on named dishes, numbers from the test only | New EN category `ai-calorie-tracking`: draft PR | Next |
| 39 | EN | "does lack of sleep make you hungry" `does-lack-of-sleep-make-you-hungry`: pillar 6 (healthy living), first EN post there; page one mixes Cleveland Clinic and Sleep Foundation with SBS, Yahoo, NPR and CSPI, few titles carry the exact phrase | `healthy-living` | PR #110 2026-12-04 |
| 40 | EN | "why am I so hungry when I wake up" `why-am-i-so-hungry-when-i-wake-up`: Google suggests it; page one not yet read | `healthy-living` or `nutrition-basics` | Next (research 2026-12-04) |
| 41 | EN | "how to stop late night snacking": Harvard, Vanderbilt, eatright.org and Consumer Reports on page one, out of reach (rule 12) unless a narrower angle turns up | `meal-plans` | Hold (research 2026-12-04) |
| 55 | EN | "how long does meal prep last in the fridge" `how-long-does-meal-prep-last-in-the-fridge`: pillar 4, first EN post in meal-plans; page one mostly small and meal-service blogs plus eatright.org, about 6 of 14 titles carry the phrase | `meal-plans` | PR #117 2026-12-06 |
| 56 | EN | "how to meal prep when you hate cooking" `how-to-meal-prep-when-you-hate-cooking`: small blogs and local news rank; component-prep angle | `meal-plans` | Next (research 2026-12-06) |
| 57 | EN | "how to eat more fiber without bloating" `how-to-eat-more-fiber-without-bloating`: Google suggests it; page one not yet read | `nutrition-basics` | PR #128 2026-12-08 |
| 58 | EN | "meal plan for one person" `meal-plan-for-one-person`: Google suggests grocery-list and budget variants; page one not yet read (no prices in the post) | `meal-plans` | Next (research 2026-12-06) |
| 10 | VI | "thực đơn tăng cơ giảm mỡ" with gram weights and a calorie total per day | New category `thuc-don`: draft PR | Next |
| 11 | VI | Next "[món] bao nhiêu calo" dish (at most one in every four pages from now on) | Approved | PR #140 2026-12-10 (`/blog/bun-cha-ca-bao-nhieu-calo`); stays Next for later dishes |
| 12 | JA | `onigiri-calorie` ("おにぎり カロリー") | New JA blog, category `food-calories`: draft PR | Draft PR https://github.com/Nutree-AI-Vietnam/nutree-web/pull/87 (2026-12-02) |
| 13 | JA | `pfc-balance-1shoku` ("PFCバランス 1食") | New JA blog, category `nutrition-basics`: draft PR | Draft PR https://github.com/Nutree-AI-Vietnam/nutree-web/pull/87 (2026-12-02) |
| 14 | JA | `photo-calorie-keisan` ("写真でカロリー計算") | New JA blog, category `ai-calorie-tracking`: draft PR | Draft PR https://github.com/Nutree-AI-Vietnam/nutree-web/pull/87 (2026-12-02) |
| 15 | ES | "cuántas calorías tiene una taza de arroz cocido" `cuantas-calorias-tiene-una-taza-de-arroz-cocido`: about 2 of 9 page-one titles carry the phrase, app blogs and small sites rank | `food-calories` | PR #94 2026-12-03 (`/es/blog/cuantas-calorias-tiene-una-taza-de-arroz-cocido`) |
| 16 | ES | "cuántas calorías tiene una arepa" `cuantas-calorias-tiene-una-arepa`: 1 of 9 titles has the phrase, small app blogs rank; source the Colombian food table (ICBF, TCAC) | `food-calories` | Next |
| 17 | ES | "cuánto aceite absorben los alimentos fritos" `cuanto-aceite-absorben-los-alimentos-fritos`: 2 of 9 titles, small sites and a PDF rank; ties to logging fried food | `nutrition-basics` | PR #114 2026-12-06 (`/es/blog/cuanto-aceite-absorben-las-papas-fritas`; Google suggest completes the phrase only as "cuánto aceite absorben las papas fritas", so that is the keyword) |
| 18 | ES | "cuántas calorías tiene una tortilla de maíz" `cuantas-calorias-tiene-una-tortilla-de-maiz`: about 2 of 9 titles, two media sites beside small sites | `food-calories` | Next |
| 19 | ES | "pesar los alimentos en crudo o cocidos" `pesar-los-alimentos-en-crudo-o-cocidos`: about 6 of 9 titles carry a variant (borderline), but only apps and small blogs rank | `nutrition-basics` | Next |
| 45 | ES | "calorías por gramo de proteína, grasa y carbohidratos" `calorias-por-gramo-de-proteina-grasa-y-carbohidratos`: Google suggest shows several variants for gl=es; page one not yet read | `nutrition-basics` | Next (research 2026-12-06) |
| 46 | ES | "cuántos gramos de carbohidratos debo consumir al día" `cuantos-gramos-de-carbohidratos-debo-consumir-al-dia`: top suggestion in es and mx; check page one, and link the macro calculator rather than repeat it | `nutrition-basics` | Next (research 2026-12-06) |
| 20 | FR | "combien de calories dans une tranche de pain de mie" `calories-tranche-pain-de-mie`: no page-one title has the exact phrase, small and app sites rank | `food-calories` | PR #96 2026-12-03 (`/fr/blog/calories-tranche-pain-de-mie`) |
| 21 | FR | "calories lentilles cuites" `calories-lentilles-cuites`: about 3 of 9 titles have it, small sites rank | `food-calories` | Next |
| 22 | FR | "calories galette de sarrasin complète" `calories-galette-sarrasin-complete`: about half the titles have it, small and app sites, borderline | `food-calories` | Next |
| 23 | FR | "différence entre calorie et kcal" `difference-calorie-kcal`: about 3 of 9 titles, informational, small sites | `nutrition-basics` | Next |
| 24 | FR | "les calories du soir font-elles plus grossir" `calories-du-soir-grossir`: no exact title match, but the broad query ("manger le soir fait-il grossir") is crowded; needs study-backed sources | `weight-loss` | Draft PR #118 2026-12-06 (`/fr/blog/calories-du-soir-grossir`; QA failed three rounds, waits for a person) |
| 63 | FR | "perdre du poids sans compter les calories" `perdre-du-poids-sans-compter-les-calories`: FatSecret, WW, Test-Achats and small sites rank; needs the DIETFITS trial as source | `weight-loss` | Next (research 2026-12-06) |
| 64 | FR | "combien de kilos perdre par semaine" `combien-de-kilos-perdre-par-semaine`: WW, Croq-Kilos, RTBF, Decathlon rank; needs a health-authority source for the rate, no promises | `weight-loss` | Next (research 2026-12-06) |
| 25 | DE | "Brezel oder Brötchen, was hat mehr Kalorien" `brezel-oder-broetchen-kalorien`: 1 of 9 page-one titles has the phrase, small sites rank beside t-online and wmn | `food-calories` | PR #97 2026-12-03 (`/de/blog/brezel-oder-broetchen-kalorien`) |
| 26 | DE | "Kalorien zählen ohne Waage" `kalorien-zaehlen-ohne-waage`: thin results (abnehmen.de, gutefrage); needs a DGE or similar source for portion sizes before writing | `nutrition-basics` | PR #150 2026-12-13 (`/de/blog/kalorien-zaehlen-ohne-waage`; page one: web.de, t-online, Nutrola and NutriScan blogs, FatSecret; sources: DGE portion table, Verbraucherzentrale Südtirol hand measure, Konstanz estimation study) |
| 27 | DE | "Rösti Kalorien" `kalorien-roesti`: Swiss and Austrian angle; 7 of 9 titles match but no big brand ranks; use a calorie-table page, not a recipe | `food-calories` | Next |
| 28 | DE | "Kalorien Weißwurst" `kalorien-weisswurst`: mostly databases plus small bayernpur and eatsmarter; only winnable with a Weißwurstfrühstück angle | `food-calories` | Next |
| 29 | DE | "Kartoffeln oder Nudeln Kalorien" `kartoffeln-oder-nudeln-kalorien`: same comparison format as row 25; brands rank, but 0 of 9 titles use the exact phrase | `nutrition-basics` | Next |
| 59 | DE | "Wie lange spazieren für 10.000 Schritte" `wie-lange-spazieren-fuer-10000-schritte`: pillar 5, first DE fitness post; page one is small sites and step apps, no title carries the exact phrase | `fitness` | PR #119 2026-12-06 |
| 60 | DE | "Wie viel Wasser am Tag" `wie-viel-wasser-am-tag`: DGE reference values; check page one and link the water calculator rather than repeat it | `healthy-living` | Next (research 2026-12-06) |
| 61 | DE | "Krafttraining zu Hause ohne Geräte Anfänger" `krafttraining-zu-hause-ohne-geraete`: many small sites; WHO and RKI two strength days a week as sources | `fitness` | Next (research 2026-12-06) |
| 62 | DE | "Wie lange spazieren um abzunehmen" `wie-lange-spazieren-um-abzunehmen`: wmn.de and news.de lead, thin guides below; energy balance only, no promises | `weight-loss` | Next (research 2026-12-06) |
| 30 | ZH | "一碗米饭多少热量" `yi-wan-mi-fan-duo-shao-re-liang`: about 3 of 9 page-one titles carry the phrase, small calorie sites rank | `food-calories` | PR #99 2026-12-03 (`/zh/blog/yi-wan-mi-fan-duo-shao-re-liang`) |
| 31 | ZH | "热量缺口怎么算" `re-liang-que-kou-zen-me-suan`: Baidu leads but small sites rank; links to the TDEE calculator | `nutrition-basics` | Next |
| 32 | ZH | "海南鸡饭热量" `hai-nan-ji-fan-re-liang`: no exact-title match among the top results, fits Malaysia and Singapore readers; a source for the numbers must be found first | `food-calories` | Next |
| 33 | ZH | "糙米饭和白米饭哪个热量低" `cao-mi-fan-he-bai-mi-fan-na-ge-re-liang-di`: Baidu variants plus familydoctor and fh21, no exact match, moderate | `food-calories` | Next |
| 34 | ZH | "吃米饭会胖吗" `chi-mi-fan-hui-pang-ma`: mixed zhihu, Baidu and small sites, moderate | `nutrition-basics` | Next |
| 47 | ZH | "碳水化合物是糖吗" `tan-shui-hua-he-wu-shi-tang-ma`: pillar 2, first ZH post there; page one is wikis, general-science media and a UCSF page, few exact-phrase titles | `nutrition-basics` | PR #115 2026-12-06 |
| 48 | ZH | "膳食纤维高的食物" `shan-shi-xian-wei-gao-de-shi-wu`: Google suggest shows it; lists and small sites rank; USDA fibre data allows a table | `nutrition-basics` | Next (research 2026-12-06) |
| 49 | ZH | "热量缺口多少合适" `re-liang-que-kou-duo-shao-he-shi`: Google suggest; answer the safe size, link the deficit calculator rather than repeat it; needs health sources | `weight-loss` | Next (research 2026-12-06) |
| 50 | ZH | "蛋白质食物有哪些" `dan-bai-zhi-shi-wu-you-na-xie`: Google suggest; USDA protein per 100 g table; page one not yet read | `nutrition-basics` | Next (research 2026-12-06) |
| 35 | VI | "đi bộ 30 phút là bao nhiêu bước" `di-bo-30-phut-la-bao-nhieu-buoc`: pillar 5 (vận động), first VI post there; page one is Long Châu, VTC, Pharmacity, Hello Bacsi, meta.vn, none with the phrase in the title | `van-dong` | PR #109 2026-12-04 |
| 36 | VI | "10000 bước là bao nhiêu km" `10000-buoc-la-bao-nhieu-km`: Google suggests it in several forms; check page one and avoid overlap with row 35 | `van-dong` | Next (research 2026-12-04) |
| 37 | VI | "nên tập thể dục trước hay sau khi ăn" `tap-the-duc-truoc-hay-sau-khi-an`: many suggest variants (sáng, tối, sau ăn bao lâu); page one not yet read | `van-dong` | Next (research 2026-12-04) |
| 38 | VI | "đi bộ sau khi ăn bao lâu" `di-bo-sau-khi-an-bao-lau`: Long Châu, VnExpress, Đại biểu Nhân dân rank; a PubMed trial (PMID 21731896) gives an angle; borderline | `van-dong` | Next (research 2026-12-04) |
| 42 | VI | "uống cà phê buổi chiều có sao không" `uong-ca-phe-buoi-chieu-co-sao-khong`: pillar 6 (sống khỏe), first VI post there; page one is Long Châu, Pharmacity, VnExpress, Znews, CafeF and a vnreview forum thread; angle: last-cup time by bedtime from Gardiner 2023 | `song-khoe` | PR #112 2026-12-05 |
| 43 | VI | "ngủ trưa bao nhiêu phút là tốt" `ngu-trua-bao-nhieu-phut-la-tot`: many suggest variants; page one is Long Châu, VnExpress, CafeF, VTC, VOH plus tinhte and careerlink; lost on 12-05 only because its "bao nhiêu" pattern followed row 35 | `song-khoe` | Next (research 2026-12-05) |
| 44 | VI | "ngủ muộn có béo không" (also "ngủ dậy muộn có béo không"): Long Châu, VnExpress, Vinmec, Hello Bacsi, Tâm Anh on page one, mostly hospitals; borderline (rule 12), and close to EN row 39 | `song-khoe` | Hold (research 2026-12-05) |
| 51 | VI | "ăn bao nhiêu chất xơ một ngày" `an-bao-nhieu-chat-xo-mot-ngay`: pillar 2 (dinh-duong), first VI post there since 10-13; page one is Vinmec, Long Châu, Tâm Anh (borderline, rule 12); angle: Vietnamese foods with USDA fibre per 100 g and a worked 25 g day | `dinh-duong` | PR #116 2026-12-06 |
| 52 | VI | "một ngày cần bao nhiêu gam đường" `mot-ngay-can-bao-nhieu-gam-duong`: many Google suggestion variants (người lớn, phụ nữ); WHO free-sugar limit is the source; page one not yet read | `dinh-duong` | Next (research 2026-12-06) |
| 53 | VI | "ăn bao nhiêu carb một ngày" `an-bao-nhieu-carb-mot-ngay`: Google suggests giảm cân and gym variants; overlaps macro-la-gi, check rule 1 first | `dinh-duong` | Next (research 2026-12-06) |
| 54 | VI | "thực phẩm giàu chất xơ ít calo" `thuc-pham-giau-chat-xo-it-calo`: follow-up to the fibre post; research notes for row 4 below already hold USDA values | `thuc-don` | Next (research 2026-12-06) |
| 65 | VI | "meal prep là gì" `meal-prep-la-gi`: pillar 4 (thực đơn), first VI post there since 10-16; page one is Hello Bacsi plus English pages (Wikipedia, Harvard Nutrition Source, Healthline, MasterClass); angle: Vietnamese boxed dishes with fridge and freezer times (Harvard, FSA, NHS), a 5-day two-session plan and box calories from USDA | `thuc-don` | PR #125 2026-12-07 |
| 66 | VI | "thực đơn 1500 calo 1 ngày" `thuc-don-1500-calo-1-ngay`: strong Google suggest; page one is Long Châu (2 pages), Vinmec, Hello Bacsi and US hospitals, so out of reach today (rule 12); revisit once the blog has authority, never as a weight-loss promise | `thuc-don` | Hold (research 2026-12-07) |
| 67 | VI | "thực đơn giảm cân cho dân văn phòng" `thuc-don-giam-can-dan-van-phong`: page one is Long Châu (several), Tâm Anh, VnExpress and Điện máy Xanh; out of reach today (rule 12); a narrower "cơm hộp văn phòng bao nhiêu calo" may be winnable, check suggest first | `thuc-don` | Next (research 2026-12-07) |
| 74 | VI | "tăng cơ giảm mỡ cùng lúc có thật không" `tang-co-giam-mo-cung-luc-co-that-khong`: pillar 3 (giam-can-tang-co), the VI pillar with the longest gap (last post 10-17); page one is Long Châu (3 pages), Vinmec (3), VnExpress (2) and a small luatminhkhue.vn page, borderline (rule 12); angle: one 2026 review plus Morton, Murphy and Longland with a worked 60 kg example, and how to track progress when the scale does not move | `giam-can-tang-co` | PR #129 2026-12-08 |
| 75 | VI | "giảm mỡ nhưng cân nặng không giảm" (also "tại sao cân nặng không giảm"): Google suggest, no page of its own (only a short section in `tham-hut-calo-la-gi`); page one is Vinmec, Long Châu, VnExpress, Tuổi Trẻ, Vietcetera, so out of reach today (rule 12); lost on 12-08 because it overlaps row 74 | `giam-can-tang-co` | Hold (research 2026-12-08) |
| 76 | VI | "tỷ lệ mỡ cơ thể bao nhiêu là chuẩn" (nam, nữ): strong Google suggest; page one is Tâm Anh, Vinmec, Long Châu, so out of reach today (rule 12), and it is close to a request for the body fat calculator `/tinh-ty-le-mo`; lost on 12-08 | `giam-can-tang-co` | Hold (research 2026-12-08) |
| 77 | VI | "tăng cân cho người gầy ăn gì": Google suggest gives several variants (lâu năm, nhanh); page one not yet read; use a healthy-weight source and no supplement advice | `giam-can-tang-co` | Next (research 2026-12-08) |
| 78 | VI | "mỡ nội tạng bao nhiêu là tốt" (also "mỡ nội tạng có giảm được không"): Google suggest; page one not yet read, likely hospitals (rule 12); stay with the everyday question and the waist-to-height calculator, no disease advice | `giam-can-tang-co` | Next (research 2026-12-08) |
| 68 | EN | "how to eat more fiber without bloating" `how-to-eat-more-fiber-without-bloating`: pillar 2, first EN post in nutrition-basics; page one is Yahoo, WeightWatchers, UCLA Health, MSU Extension, NPR, AARP and Marie Claire (borderline, rule 12, about half the titles carry the phrase); angle: a 4-week ramp from UCLA Health's 5 g steps plus USDA fibre per 100 g | `nutrition-basics` | PR #128 2026-12-08 |
| 69 | EN | "how much protein per meal" `how-much-protein-per-meal`: Google suggests women, build muscle, too much variants; page one is Henry Ford, GoodRx, Mayo Clinic news, eatthis, strengthlog; sources disagree on the 30 g myth, so cite a review; link the protein calculator | `nutrition-basics` | Next (research 2026-12-08) |
| 70 | EN | "can you absorb more than 30g of protein per meal" `can-you-absorb-more-than-30g-of-protein-per-meal`: Google suggests it; only after row 69, or merge into it (rule 1) | `nutrition-basics` | Hold (research 2026-12-08) |
| 71 | EN | "how to eat more fiber if you don't like vegetables" `how-to-eat-more-fiber-if-you-dont-like-vegetables`: Google suggests it; follow-up to row 68, page one not yet read | `nutrition-basics` | Next (research 2026-12-08) |
| 72 | EN | "net carbs vs total carbs" `net-carbs-vs-total-carbs`: top Google suggestion; keto and diabetes angles pull toward medical advice, so keep to label reading; page one not yet read | `nutrition-basics` | Next (research 2026-12-08) |
| 73 | EN | "how to eat more protein at breakfast" `how-to-eat-more-protein-at-breakfast`: Google suggests it; page one not yet read; links the protein calculator | `meal-plans` | Next (research 2026-12-08) |
| 79 | VI | "đồng hồ thông minh đo calo như thế nào" `dong-ho-thong-minh-do-calo-nhu-the-nao`: pillar 7, first `ung-dung-ai` post since 10-18; Google suggests it and "theo dõi calo trên apple watch"; page one is FPT Shop, Điện máy Xanh, Mytour, Klein Watches, wheytot and suckhoevagiadinh (retail and small blogs, winnable; none cites a study); angle: Shcherbina 2017, O'Driscoll 2020 and Kostrna 2026 (PLOS ONE) error figures plus whether to eat back burned calories | `ung-dung-ai` | PR #137 2026-12-09 |
| 80 | VI | "nên cân thức ăn sống hay chín" `nen-can-thuc-an-song-hay-chin`: Google suggests it with "cân thức ăn trước hay sau khi nấu"; lost on 12-09 to row 79 (pillar order); page one not yet read in Vietnamese; English page one is small fitness blogs; use USDA raw vs cooked entries for rice and chicken | `dinh-duong` | PR #146 2026-12-13 |
| 81 | VI | "cách đọc bảng thành phần dinh dưỡng" `cach-doc-bang-thanh-phan-dinh-duong`: Google suggests it; lost on 12-09 (pillar 2 just had a post on 12-06); cite Bộ Y tế labelling rules, page one not yet read | `dinh-duong` | Next (research 2026-12-09) |
| 82 | JA | 「体重 1日で1キロ増えた」 `taiju-1nichi-de-1kilo-fueta`: pillar 3 (first JA `weight-loss` post); Google suggest gives many 「体重 1日で…」 variants; page one is Yahoo!知恵袋, note and small gym or diet blogs (winnable); angle: MHLW 約7,000kcal/kg, glycogen water 1:3 (Fernández-Elías 2015), weekly weight rhythm (Orsama 2014) | `weight-loss` | PR #138 2026-12-09 |
| 83 | JA | 「1日 平均 歩数」 `1nichi-heikin-hosu`: Google suggests many age variants (20代, 40代, 成人男性, 女性); MHLW 国民健康・栄養調査 and 健康日本21（第三次） give the numbers; page one has nippon.com, Newsweek Japan and MHLW PDFs (borderline) | `fitness` | Next (research 2026-12-09) |
| 84 | JA | 「睡眠時間 理想」 `suimin-jikan-riso`: top Google suggestion; use MHLW 健康づくりのための睡眠ガイド2023; page one likely health media and clinics (check rule 12 first), a narrower 「睡眠時間 6時間」 may be winnable | `healthy-living` | PR #142 2026-12-11 (`/ja/blog/suimin-jikan-6jikan-tarinai`, keyword 「睡眠時間 6時間 足りない」: page one is health2sync, kapok-knot and kameyakagu (bedding shops), note, AG1 and Koala mattress blogs, winnable) |
| 85 | JA | 「寝る前 食べる 太る」 `neru-mae-taberu-futoru`: Google suggests it with 「何時間前」; FR has a similar topic, so write from Japanese searches only; page one not yet read | `meal-plans` | Next (research 2026-12-09) |
| 86 | JA | 「筋トレ 毎日 逆効果」 `kintore-mainichi-gyakukouka`: Google suggests 毎日/逆効果/やりすぎ variants; cite a recovery or frequency review; page one not yet read | `fitness` | Next (research 2026-12-09) |
| 87 | JA | 「体脂肪 1kg カロリー」 `taishibou-1kg-calorie`: Google suggests it; overlaps row 82 (same 7,000kcal source), so only as a calorie-deficit planning page, check rule 1 against row 82 first | `weight-loss` | Hold (research 2026-12-09) |
| 88 | VI | "bún chay bao nhiêu calo" `bun-chay-bao-nhieu-calo`: GSC shows 13 impressions in 28 days landing on `bun-cha-bao-nhieu-calo` (position 7.7), which does not answer it; Google suggests xào chay, riêu chay, bún bò chay variants; page one not yet read. Pillar 1, so wait until three other pillars have had a post | `calo-mon-viet` | Next (research 2026-12-10) |
| 89 | VI | "bánh giò bao nhiêu calo" `banh-gio-bao-nhieu-calo`: Google suggests "1 cái", "100g", "bánh giò chay"; page one not yet read; Bảng thành phần thực phẩm Việt Nam may have an entry (check the traditional-dish group on dulieuphapluat.vn) | `calo-mon-viet` | Next (research 2026-12-10) |
| 90 | VI | "món ăn sáng ít calo" (also "món ăn sáng việt nam ít calo", "cho người giảm cân"): strong Google suggest and 16 GSC impressions on `mon-an-sang-giau-protein`; page one is Long Châu (3 pages), Hello Bacsi (several), VnExpress and VTC, so out of reach today (rule 12); lost on 12-10 | `thuc-don` | Hold (research 2026-12-10) |
| 91 | VI | "cháo trắng bao nhiêu calo" (also cháo gà, cháo sườn, cháo lòng): Google suggest; page one is Long Châu (several dedicated pages) and FPT Shop; out of reach today (rule 12); lost on 12-10 | `calo-mon-viet` | Hold (research 2026-12-10) |
| 92 | VI | "tập thể dục khi đói có sao không" (also "có nên tập thể dục khi đói"): pillar 5; Google suggests several forms; page one not yet read; use a review on fasted vs fed exercise, no fat-burning promise, no diabetes advice | `van-dong` | Next (research 2026-12-11) |
| 93 | VI | "tập plank bao nhiêu phút mỗi ngày" (also "tập plank có tác dụng gì"): Google suggests it; page one not yet read; needs a sourced hold-time study and no "flat belly" promise | `van-dong` | Next (research 2026-12-11) |
| 94 | VI | "đau cơ sau khi tập gym có nên tập tiếp": page one is Long Châu, AIA, Medlatec, Pharmacity, YouMed, Tâm Anh; out of reach today (rule 12); lost on 12-11 | `van-dong` | Hold (research 2026-12-11) |
| 95 | VI | "tập thể dục buổi tối có gây mất ngủ không": page one is Pharmacity, Long Châu, Hello Bacsi, Vinmec, VOV; out of reach today (rule 12), and close to JA sleep topics; lost on 12-11 | `van-dong` | Hold (research 2026-12-11) |
| 96 | EN | "how to track calories without weighing food" `how-to-track-calories-without-weighing-food`: Google suggests no scale, no food scale variants; page one is Livestrong, Harvard Health and many app-vendor blogs with conflicting, unsourced accuracy claims (hand-portion figures 75–95%), so winnable only with a source you can open; a "How to" title, so not right after another one | `nutrition-basics` | Next (research 2026-12-11) |
| 97 | EN | "is tracking calories worth it" `is-tracking-calories-worth-it`: top Google suggestion with "does tracking calories help lose weight"; page one not yet read; needs a peer-reviewed self-monitoring review and a line about eating-disorder risk | `weight-loss-muscle-gain` | Next (research 2026-12-11) |
| 98 | EN | "how to track calories at restaurants" `how-to-track-calories-at-restaurants`: Google suggests eating out and Mexican restaurant variants; page one not yet read; pairs with `do-ai-calorie-counters-work` (hidden oil and sauce) | `ai-calorie-tracking` | Next (research 2026-12-11) |
| 99 | EN | "how many rest days a week" `how-many-rest-days-a-week`: pillar 5, Google suggests it with "should I have" and "build muscle" variants; page one not yet read; cite a recovery review and the WHO or US physical activity guidelines; keep to healthy adults | `fitness` | Next (research 2026-12-11) |
| 100 | JA | 「昼寝 何分」 `hirune-nanpun`: strong Google suggest (ベスト, 大人, すっきり, 理想); page one is dinos, tipness, 日本成人病予防協会 and several clinic blogs (mixed, borderline, rule 12); lost on 12-11 to row 84's 6時間 angle; needs a nap-length source opened first | `healthy-living` | Next (research 2026-12-11) |
| 101 | JA | 「睡眠時間 理想 40代」 `suimin-jikan-riso-40dai`: Google suggests 30代/40代/50代/年齢別 variants; page one is health sites (alinamin, Amway, meiji), clinics and sleep brands (MTG, Kameya), borderline; lost on 12-11 because it overlaps the new 6時間 post; use the MHLW age table | `healthy-living` | Next (research 2026-12-11) |
| 102 | JA | 「寝不足 太る」 `nebusoku-futoru`: Google suggests 理由/嘘/知恵袋; page one not yet read; the MHLW guide's 5時間未満 and obesity figure (1.13倍) is a ready source, and English `does-lack-of-sleep-make-you-hungry` exists, so write from Japanese searches only | `weight-loss` | Next (research 2026-12-11) |
| 103 | JA | 「寝る前 スマホ」 `neru-mae-sumaho`: Google suggests やめられない/睡眠の質/やめる アプリ; page one not yet read; check the MHLW guide's 睡眠環境 section for a source, no app advice | `healthy-living` | Next (research 2026-12-11) |
| 104 | VI | "ngủ trưa có mập không" `ngu-trua-co-map-khong`: Google suggest; page one has no page on the exact question (Tâm Anh "ngủ nhiều có mập không", Long Châu nap-length pages, VnExpress nap features), borderline (rule 12); angle: Vizmanos 2023 (long vs short siesta), Du 2026 umbrella review, Al Khatib 2017 | `song-khoe` | PR #145 2026-12-12 |
| 105 | VI | "uống nước trước khi ngủ có tốt không": strong Google suggest (có sao không, có tốt cho thận không); page one is Hello Bacsi (3 pages), Long Châu (2), CafeF; out of reach today (rule 12); lost on 12-12 | `song-khoe` | Hold (research 2026-12-12) |
| 106 | VI | "uống nước ấm buổi sáng có giảm cân không": Google suggest; page one is Long Châu (several), VnExpress, CafeF, Pharmacity; out of reach today (rule 12); lost on 12-12 | `song-khoe` | Hold (research 2026-12-12) |
| 107 | VI | "ngủ đủ giấc nhưng vẫn mệt" (also "vẫn buồn ngủ"): Google suggest; page one not yet read; stay with everyday sleep habits, no diagnosis (the "là bệnh gì" variant is out of scope) | `song-khoe` | Next (research 2026-12-12) |
| 108 | VI | "thức khuya có tăng cân không": Google suggest; overlaps row 44 (hospitals on page one); check page one before picking | `song-khoe` | Next (research 2026-12-12) |
| 109 | VI | "ăn cơm xong buồn ngủ" (also "buồn ngủ sau khi ăn tinh bột"): Google suggests it with many forms; page one is Vinmec plus English clinics (Cleveland Clinic, Healthline); medical overtone ("là bệnh gì"), so keep to everyday meal size and carbs, no diagnosis; lost on 12-13 to row 80 | `dinh-duong` | Next (research 2026-12-13) |
| 110 | VI | "chất béo bão hòa tốt hay xấu" (also "chất béo bão hòa có trong thực phẩm nào"): Google suggests several forms; page one not yet read; use WHO saturated-fat limit and USDA values for Vietnamese foods (mỡ heo, dầu dừa, thịt) | `dinh-duong` | Next (research 2026-12-13) |
| 111 | VI | "nước dừa có tốt không" (also "nước dừa bao nhiêu calo", "nước mía có tốt không"): Google suggests it; Vietnamese drink angle with USDA sugar and potassium values, no kidney or disease advice; page one not yet read | `dinh-duong` | Next (research 2026-12-13) |
| 112 | VI | "ăn tinh bột nhiều có tốt không": Google suggests it with buồn ngủ, mụn, tiểu đường variants; overlaps row 53 (carb a day), check rule 1 and take only one | `dinh-duong` | Next (research 2026-12-13) |
| 113 | EN | "cardio or weights first" `cardio-or-weights-first`: pillar 5, first EN fitness post; page one is Peloton, Cleveland Clinic, Nike, af.mil, Yahoo (about 3 of 15 titles carry the phrase); angle: three meta-analyses (Murlasits 2018, Eddens 2018, Lafontant 2025) and the CDC weekly minimum | `fitness` | PR #147 2026-12-13 |
| 114 | EN | "is it ok to workout when sore" `is-it-ok-to-workout-when-sore`: Nike, Cleveland Clinic, Houston Methodist, Peloton on page one; borderline (rule 12), needs a DOMS review as source | `fitness` | Next (research 2026-12-13) |
| 115 | EN | "do i need rest days" `do-i-need-rest-days`: UCLA Health, Nike, Time on page one; hold unless a narrower angle (rest days when you walk daily) appears | `fitness` | Next (research 2026-12-13) |
| 116 | EN | "how many days a week should i lift weights" `how-many-days-a-week-should-i-lift-weights`: strong Google suggest variants (beginner, muscle, weight loss); page one not yet read; WHO/CDC two days as base | `fitness` | Next (research 2026-12-13) |
| 117 | EN | "how often should i do cardio a week" `how-often-should-i-do-cardio-a-week`: Google suggest; check overlap with row 66 and the heart-rate zones calculator | `fitness` | Next (research 2026-12-13) |
| 118 | EN | "strength training for beginners at home" `strength-training-for-beginners-at-home`: top suggest, head term with many brands; only with a narrow angle | `fitness` | Next (research 2026-12-13) |
| 119 | JA | 「一人暮らし 献立 めんどくさい」 `hitorigurashi-kondate-mendokusai`: pillar 4 (first JA `meal-plans` post); page one is Ajinomoto and Mynavi columns, Yahoo!知恵袋, note and small blogs (mixed, winnable with a sourced angle); angle: 食事バランスガイド（農水省・厚労省）のつ数と料理例で「型」を作る, MHLW 食中毒予防 for 作り置き | `meal-plans` | PR #148 2026-12-13 |
| 120 | JA | 「作り置き 何日持つ」 `tsukurioki-nannichi-motsu`: Google suggests 何日持つ/何日もつ/何日まで; page one is basefood, Richell, My Coop, pulmo and small blogs (winnable); blocker: no official day count for home dishes found (MHLW gives only 10℃/-15℃/75℃), so write it as a storage-rules page or wait for a citable source | `meal-plans` | Next (research 2026-12-13) |
| 121 | JA | 「寝る何時間前 食事」 `neru-nanjikan-mae-shokuji`: Google suggests 太る/ダイエット variants; page one is tential, note, Koala, several clinics (mixed, borderline); overlaps row 85, so pick one of the two and use the MHLW sleep guide and 就寝前2時間 guidance as sources | `meal-plans` | Next (research 2026-12-13) |
| 122 | JA | 「一人暮らし 食事 バランス」 `hitorigurashi-shokuji-balance`: Google suggests 栄養/レシピ variants; page one is Nichirei, Osaka Gas, NOSH, bluechip plus small blogs (borderline); overlaps row 109, so only later and from a different angle (外食・コンビニ編) | `meal-plans` | Next (research 2026-12-13) |
| 123 | JA | 「ダイエット 献立 1週間」 `diet-kondate-1shukan`: top Google suggestion for 「ダイエット 献立」 (1ヶ月, 簡単, 男 variants); page one not yet read; no weight-loss promises, use 食事バランスガイド numbers | `meal-plans` | Next (research 2026-12-13) |
| 124 | JA | 「高タンパク 朝食 簡単」 `kotanpaku-choshoku-kantan`: Google suggests パン/コンビニ/手軽 variants; page one not yet read; MEXT 成分表 protein per food gives a table, DRI 2025 for the daily amount | `meal-plans` | Next (research 2026-12-13) |
| 125 | ES | "perder grasa y perder peso es lo mismo" `perder-grasa-y-perder-peso-es-lo-mismo`: top Google suggest for es and mx; page one is La Opinión, Hola, Fitia, La Nación, Semana, Vitónica (media and an app blog, a few exact-title matches); angle: sourced composition of weight lost (Heymsfield 2014), glycogen water, how to track fat; first ES `weight-loss` post | `weight-loss` | PR #149 2026-12-13 |
| 126 | ES | "cada cuánto pesarse" `cada-cuanto-pesarse`: Google suggest (en dieta, en déficit calórico, para ver resultados); page one is BBC Mundo syndicated in many outlets, Univision, Consumer Reports, FatSecret, Vitónica; crowded, needs a self-weighing study as source; link to the new weight post | `weight-loss` | Next (research 2026-12-13) |
| 127 | ES | "bajar de peso sin perder masa muscular" `bajar-de-peso-sin-perder-masa-muscular`: top Google suggest in es and mx; page one is El Universo, 24horas, TV Azteca, Peru21, Portafolio (media, mostly dated); needs the protein and strength sources, no promises; overlaps row 109 only in part, so link it | `weight-loss` | Next (research 2026-12-13) |
| 128 | ES | "déficit calórico moderado" `deficit-calorico-moderado`: Google suggest (es and mx); page one not yet read; link the calorie-deficit calculator rather than repeat it | `weight-loss` | Next (research 2026-12-13) |
| 129 | ES | "por qué mi peso fluctúa durante el día" `por-que-mi-peso-fluctua-durante-el-dia`: Google suggest in es and mx; page one not yet read; overlaps row 109 (water section), so check rule 1 first | `weight-loss` | Next (research 2026-12-13) |
| 130 | DE | "Wie viel Eiweiß hat ein Ei" `wie-viel-eiweiss-hat-ein-ei`: Google suggest gives Größe M/L, gekocht, Eigelb variants; page one is small sites and t-online, many tables; angle: sourced BLS values per Größe (S, M, L) and Eiklar vs Eigelb | `nutrition-basics` | Next (research 2026-12-13) |
| 131 | DE | "Makronährstoffe Verteilung" `makronaehrstoffe-verteilung-dge`: Google suggests abnehmen, Muskelaufbau, DGE; DGE Positionspapier gives the energy shares (check wording before quoting); link the macro calculator, do not repeat it | `nutrition-basics` | Next (research 2026-12-13) |
| 132 | DE | "Kohlenhydrate pro Tag" `kohlenhydrate-pro-tag`: many suggest variants (Frau, Mann, abnehmen); crowded, page one not yet read; use DGE reference values only | `nutrition-basics` | Next (research 2026-12-13) |
| 133 | DE | "Wie viel Protein am Tag ohne Sport" `wie-viel-protein-am-tag-ohne-sport`: suggest variant; close to the protein calculator, so only with a food-portion angle | `nutrition-basics` | Next (research 2026-12-13) |
| 134 | ZH | "运动后多久可以吃东西" `yun-dong-hou-duo-jiu-ke-yi-chi-dong-xi`: pillar 5, first ZH fitness post; page one is Peloton English pages and small news sites, no Chinese health site; ISSN and Aragon-Schoenfeld give the timing | `fitness` | PR #151 2026-12-13 |
| 135 | ZH | "运动后肌肉酸痛还能继续运动吗" `yun-dong-hou-ji-rou-suan-tong-hai-neng-ji-xu-yun-dong-ma`: Google suggests it (sg and my); page one is 163.com and English Nike, Time, PopSci pages; needs a DOMS review as source, keep to healthy adults | `fitness` | Next (research 2026-12-13) |
| 136 | ZH | "爬楼梯伤膝盖吗" `pa-lou-ti-shang-xi-gai-ma`: Google suggests it with "可以减肥吗" and "是有氧运动吗"; page one is qq news, chinanews, a Taiwan rehab doctor; needs a peer-reviewed knee study; no advice for people with knee disease | `fitness` | Next (research 2026-12-13) |
| 137 | ZH | "跳绳伤膝盖吗" `tiao-sheng-shang-xi-gai-ma`: Google suggests it with "是有氧运动吗"; page one not yet read; needs a sourced impact-loading study | `fitness` | Next (research 2026-12-13) |
| 138 | ZH | "运动后吃什么" `yun-dong-hou-chi-shen-me`: many Google suggest variants (水果, 长肌肉, 帮助燃脂); close to row 110, so wait a few posts; avoid fat-burning promises | `fitness` | Next (research 2026-12-13) |
| 139 | ZH | "运动后多久可以洗澡" `yun-dong-hou-duo-jiu-ke-yi-xi-zao`: Google suggests it; page one not yet read; sources hard to find, so check first | `healthy-living` | Next (research 2026-12-13) |
| 140 | FR | "café après quelle heure" `cafe-apres-quelle-heure`: page one mixes neozone, Paris Match, coffeeness and Cleveland Clinic with few exact-phrase titles; sources EFSA and Drake 2013 | `healthy-living` | PR #152 2026-12-13 (`/fr/blog/cafe-apres-quelle-heure`) |
| 141 | FR | "combien de litres d'eau par jour" `combien-de-litres-d-eau-par-jour`: strong Google suggest (femme, homme, maigrir); crowded head term, check page one; link the water calculator, ANSES/EFSA reference values | `healthy-living` | Next (research 2026-12-13) |
| 142 | FR | "manque de sommeil et prise de poids" `manque-de-sommeil-prise-de-poids`: Google suggests it; page one not read; avoid the "fait grossir" title pattern | `healthy-living` | Next (research 2026-12-13) |
| 143 | FR | "boire de l'eau chaude le matin" `boire-de-l-eau-chaude-le-matin`: top suggestion, page one is small blogs and media; evidence thin, would be an honest "what is proven" post | `healthy-living` | Next (research 2026-12-13) |
| 144 | FR | "combien d'heures de sommeil pour un adulte" `combien-d-heures-de-sommeil-pour-un-adulte`: top suggestion; page one is mutuelles, sante.fr and media (borderline, rule 12); overlaps JA sleep post | `healthy-living` | Next (research 2026-12-13) |
| 145 | FR | "fatigue le matin après petit déjeuner" `fatigue-le-matin-apres-petit-dejeuner`: Google suggests it; page one not read; stay with everyday habits, no symptoms advice | `nutrition-basics` | Next (research 2026-12-13) |
| 146 | VI | "buổi tối đói ăn gì không mập" `buoi-toi-doi-an-gi-khong-map`: pillar 4 (thực đơn), longest VI gap; page one is Hello Bacsi, Long Châu, Tâm Anh, Znews, VnExpress, VnEconomy, none with the exact phrase in the title; angle: 8 snacks under 150 kcal from USDA, Kinsey and Ormsbee 2015 (~150 kcal at night not harmful), Vujović 2022 (late eating raises hunger) | `thuc-don` | PR #153 2026-12-14 |
| 147 | VI | "bữa tối giảm cân nên ăn bao nhiêu calo": Google suggest; page one has exact-title pages from Tâm Anh and Long Châu, plus Vinmec, PLO, Pharmacity; out of reach today (rule 12). Link the deficit calculator if ever written | `thuc-don` | Hold (research 2026-12-14) |
| 148 | VI | "thực đơn eat clean cho người mới bắt đầu": Google suggest; page one is Long Châu (four pages, several exact titles), Pharmacity, Hello Bacsi, VTC and Google Docs PDFs; borderline, needs an angle beyond a 7-day menu; no "1000 calo" plans (extreme diet rule) | `thuc-don` | Next (research 2026-12-14) |
| 149 | VI | "bữa sáng giảm cân nên ăn gì": Google suggest; page one not read; overlaps `mon-an-sang-giau-protein`, so check rule 1 and only write it with a clearly different angle | `thuc-don` | Next (research 2026-12-14) |
| 150 | VI | "cơm hộp văn phòng tự làm": Google suggest (shopping variants dominate the rest); page one not read; would extend `meal-prep-la-gi`, check rule 1 first | `thuc-don` | Next (research 2026-12-14) |
| 151 | VI | "5 lý do đếm calo 1 tuần rồi bỏ cuộc" `ly-do-dem-calo-hay-bo-cuoc`: MOFU bridge (`content-pillars.md` Pillar 4) addressing tracking friction & linking `/app-scan-calo`, `/blog/ngan-sach-calo-tuan-la-gi` | `ung-dung-ai` (MOFU) | Next (6-pillar queue 2026-12-25) |
| 152 | VI | "cách chia macro cho người mới tập gym" `cach-chia-macro-cho-nguoi-moi-tap-gym`: Persona (gym beginners, Pillar 6) linking `/tinh-macro`, `/tinh-protein`, `/tinh-tdee` | `giam-can-tang-co` (Persona) | Next (6-pillar queue 2026-12-25) |
| 153 | VI | "phở bò hay bún bò Huế ít calo hơn" `pho-bo-hay-bun-bo-hue-it-calo-hon`: low-competition A-vs-B comparison linking `/bang-calo-mon-viet`, `/blog/pho-bo-bao-nhieu-calo`, `/blog/bun-bo-hue-bao-nhieu-calo` | `calo-mon-viet` (A vs B) | Next (6-pillar queue 2026-12-25) |
| 154 | VI | "ức gà hay đùi gà tốt hơn để giảm mỡ" `uc-ga-hay-dui-ga-giam-mo`: A-vs-B comparison using USDA values, linking `/tinh-protein`, `/blog/an-bao-nhieu-protein-de-giam-mo` | `dinh-duong` (A vs B) | Next (6-pillar queue 2026-12-25) |
| 155 | VI | "diet break là gì: khi nào nên tạm nghỉ ăn thâm hụt" `diet-break-la-gi`: Advanced (Pillar 5) linking `/blog/dung-can-khi-an-tham-hut-calo`, `/tinh-tham-hut-calo` | `giam-can-tang-co` (Advanced) | Next (6-pillar queue 2026-12-25) |
| 156 | EN | "why weight fluctuates daily on a calorie deficit" `why-weight-fluctuates-daily`: MOFU/Intermediate retention topic linking `/en/calorie-deficit-calculator`, `/en/blog/how-to-calculate-calorie-deficit` | `weight-loss-muscle-gain` (MOFU) | Next (6-pillar queue 2026-12-25) |
| 157 | EN | "how much protein per day to lose fat and keep muscle" `how-much-protein-to-lose-fat`: Persona (gym/fat loss) linking `/en/protein-calculator`, `/en/macro-calculator` | `weight-loss-muscle-gain` (Persona) | Next (6-pillar queue 2026-12-25) |
| 158 | EN | "eating out on a calorie deficit without a food scale" `eating-out-calorie-deficit-no-scale`: Persona (busy office workers) + MOFU linking `/en/ai-calorie-scanner`, `/en/blog/calorie-banking` | `meal-plans` (Persona/MOFU) | Next (6-pillar queue 2026-12-25) |
| 159 | JA | "停滞期 体重 減らない 理由と対処法" `teitaiki-taiju-heranai`: Advanced (Pillar 5) supporting `/ja/tdee-calculator` and `/ja/calorie-deficit-calculator` | `weight-loss` (Advanced) | Next (6-pillar queue 2026-12-25) |
| 160 | JA | "コンビニ ダイエット 昼ごはん 高タンパク" `konbini-diet-hirugohan-protein`: Persona (office workers in Japan) using MEXT/label framing, linking `/ja/protein-calculator`, `/ja/blog/onigiri-calorie` | `meal-plans` (Persona) | Next (6-pillar queue 2026-12-25) |
| 161 | ES | "qué es el TDEE y cómo calcular tus calorías diarias" `que-es-el-tdee-como-calcularlo`: satellite for `calculadora tdee` (GSC striking distance pos 8.6) linking `/es/tdee-calculator` | `nutrition-basics` (Hub support) | Next (6-pillar queue 2026-12-25) |
| 162 | ES | "cómo despertar sin cansancio con ciclos de sueño" `como-despertar-sin-cansancio-ciclos-sueno`: satellite #3 for `/es/sleep-calculator` (25k imp on GSC) | `healthy-living` (Hub support) | Next (6-pillar queue 2026-12-25) |

- **Cancelled (2026-11-08):** further English translations of cơm tấm / bún bò Huế / bún chả or any
  other Vietnamese dish. `banh-mi-calories` stays as the last EN dish post; do not add more.
- **Research notes for row 6:** queries of the form "ăn [món] có béo/mập không" and "giảm cân ăn
  [món] được không" already show impressions on the bún thịt nướng and gỏi cuốn posts. Those posts
  are inside their 90 days, so do not edit them (rule 17); write the angle for a dish with no post.
- **English rows** are international topics only. Until a category has an approved EN first page,
  every EN row is a draft pull request (rule 19), never a push to main. Check the English keyword
  on live results first (rule 11).
- **When the queue runs out**, add more VI dish rows and at most one international EN draft-PR
  row for a category that still lacks an approved first page, plus at most one row from the
  Vinamilk topic ideas in "Lessons from vinamilk.com.vn/blogs" above.

**Research notes for row 4 (checked 2026-10-25; reuse, don't redo):**
- Keyword: "thực phẩm giàu chất xơ ít calo". The head term "thực phẩm giàu chất xơ" is out of reach
  (rule 12): its live results are numbered list articles from Vinmec, Pharmacity and Long Châu, all
  with the phrase in the title. Use a numbered list format, as they do.
- WHO (2023): adults should eat at least 25 g of naturally occurring dietary fibre a day, and at
  least 400 g of vegetables and fruit.
  [WHO news, 17 Jul 2023](https://www.who.int/news/item/17-07-2023-who-updates-guidelines-on-fats-and-carbohydrates).
- Reynolds et al. (2019), Lancet 393:434–445,
  [doi:10.1016/S0140-6736(18)31809-9](https://doi.org/10.1016/S0140-6736(18)31809-9): trials show
  lower body weight with higher fibre intakes; risk reduction was greatest at 25–29 g a day.
- Miketinas et al. (2019), J Nutr 149:1742–1748,
  [doi:10.1093/jn/nxz117](https://doi.org/10.1093/jn/nxz117): in adults on calorie-restricted
  diets (POUNDS Lost, 345 people, 6 months), fibre intake was the strongest predictor of weight loss
  and was linked to sticking to the diet.
- NIDDK, [Eating, diet & nutrition for constipation](https://www.niddk.nih.gov/health-information/digestive-diseases/constipation/eating-diet-nutrition):
  add fibre "a little at a time" and "drink plenty of liquids". NIDDK,
  [gas page](https://www.niddk.nih.gov/health-information/digestive-diseases/gas-digestive-tract/eating-diet-nutrition):
  "Some people have more gas symptoms when they consume too much fiber."
- USDA FoodData Central (SR Legacy), fibre and energy per 100 g, link as
  `https://fdc.nal.usda.gov/food-details/<id>/nutrients`: ổi 5,4 g / 68 kcal (173044); quả bơ
  6,7 g / 160 kcal (171705); lê 3,1 g / 57 kcal (169118); táo cả vỏ 2,4 g / 52 kcal (171688); chuối
  2,6 g / 89 kcal (173944); cam 2,4 g / 47 kcal (169097); đu đủ 1,7 g / 43 kcal (169926); xoài
  1,6 g / 60 kcal (169910); bông cải xanh luộc 3,3 g / 35 kcal (169967); đậu bắp luộc 2,5 g / 22 kcal
  (169261); cà rốt sống 2,8 g / 41 kcal (170393); bắp cải sống 2,5 g / 25 kcal (169975); rau bina
  sống 2,2 g / 23 kcal (168462); giá đỗ 1,8 g / 30 kcal (169957); đậu đen luộc 8,7 g / 132 kcal
  (173735); đậu xanh (hạt) luộc 7,6 g / 105 kcal (174257); đậu nành Nhật chín 5,2 g / 121 kcal
  (168411); đậu phụ cứng 2,3 g / 144 kcal (172475); khoai lang nướng cả vỏ 3,3 g / 90 kcal (168483);
  bắp ngọt luộc 2,4 g / 96 kcal (169999); yến mạch khô 10,1 g / 379 kcal (173904); yến mạch nấu với
  nước 1,7 g / 71 kcal (173905); gạo lứt nấu chín 1,6 g / 123 kcal (169704); cơm trắng 0,4 g /
  130 kcal (168878); bánh mì nguyên cám 6,0 g / 252 kcal (172688); bánh mì trắng 2,7 g / 266 kcal
  (174924); hạt chia 34,4 g / 486 kcal (170554); đậu phộng rang 8,4 g / 587 kcal (173806).
- Angle: fibre helps you stay full on fewer calories; whole-food swaps (gạo lứt for some cơm trắng,
  bánh mì nguyên cám, fruit instead of juice); no fibre supplements (site rule: no supplements).
  Readers with digestive conditions ask a doctor. Re-check every number on the USDA page before use.
- **90-day review (prompt 19):** each published page gets a check 90 days after it goes live.
  The first is due 2027-01-10 for `macro-la-gi` and `pho-bo-bao-nhieu-calo`.
- **Monday loop (prompt 20):** a weekly run that returns 5 tasks, not a report.
  - **Partly set up:** every Monday, the daily routine ends its run with up to 5 next tasks taken
    from this file.
  - **Data-driven (from 2026-11-08):** before picking the week's keyword, call Search Console MCP
    `search_insights` (`striking_distance`, `low_ctr`) and `search_analytics` (queries with
    `bao nhiêu calo`). Prefer a **new** dish that already shows impressions but has no post
    (rule 1). Do **not** retitle or rewrite a published dish post until its 90-day window is over
    (rule 17) — first dish posts from mid-October 2026 are reviewable from mid-January 2027.
  - **90-day holding list (do not edit yet):** `bun-cha`, `goi-cuon`, `banh-xeo`,
    `tra-sua-tran-chau`, `com-tam`, `bun-bo-hue`, `hu-tieu` — high impressions / striking
    distance in Nov 2026 GSC; leave alone until each post's `date` + 90 days.

## Status 2026-12-25

Shipped on `origin/main` since 2026-12-14, from `git log --oneline origin/main`. Titles only.
PRs #180 and #182 were still open on 2026-12-25 and are not listed. Direct commits after #204
had no PR number in the log.

### Calculators/tables

- #154 feat(seo): surface calculators, titles, and an About page
- #135 feat(seo): Phase 1 embeddable calculator widgets (TDEE/BMI/macro)
- #157 fix(seo): date the sitemap from content and lead with the calculator
- #159 feat(seo): add a Vietnamese one-day meal plan
- #161 feat(seo): add the Spanish calorie scanner and an editorial policy
- #162 seo: es sleep meta description + en tdee-calculator content and internal links
- #164 seo: Spanish TDEE and macro guides, sleep hours FAQ
- #166 seo: tighten EN micronutrient/protein calculator descriptions and add internal links
- #167 seo: VI indexing links + EN calculator CTR descriptions
- #169 SEO: Vietnamese sleep FAQ and Spanish calculator snippets
- #171 SEO: calculator H2 anchors, app-store CTAs on blog/calculators, store_link_click placement
- #172 SEO: Spanish sleep calculator CTR snippet, schedule tables, and FAQs
- #173 SEO: Spanish TDEE cluster and homepage store_link_click attribution
- #177 SEO: Vietnamese TDEE guide, PAL table, examples, and FAQs
- #183 Add Spanish about, E-E-A-T disclosures, and embed landing pages
- #187 Add 30-minute calories-burned tables for EN and ES calculators
- #188 SEO: Vietnamese sleep calculator quick tables, FAQs, and blog links
- #192 Add English sleep quick tables and noindex email menu pages
- 405b68e feat(seo): add Vietnamese calorie hub, 7 meal-plan pSEO pages, and 3 satellite articles

### SEA locales

- #155 feat(seo): noindex ar, km, my, zh, and de
- #195 Localize calories-burned and protein reference tables for th, id, and ms
- #196 Add Indonesian, Malay, and Thai sleep quick tables and FAQs
- #198 Native TDEE guides for /id, /ms, and /th
- #201 Add Thai BMI tables, align sleep teen ages, and retarget one EN blog CTA

### Compare pages

- #199 Align compare pages with 16 languages and store CTAs

### Affiliate pages

- #190 Add creator affiliate landing pages and application form
- #191 State the 30% recurring affiliate commission on creator pages
- #194 Add affiliate commission visual and Indonesian/Thai pages
- #197 Show the affiliate commission example in USD outside Vietnam

### Tracking/PostHog

- #185 Auto-allow PostHog by default and capture visits immediately
- 9f47a69 feat(seo): add FAQPage schema, multilingual breadcrumbs, GA4 support, and 6 pillar blog posts

### CTA cleanup

- #203 Point scanner and listed blog CTAs at the app stores

### Other shipped work

- #156 feat(blog): món Việt được log nhiều nhất (VI)
- #158 feat(seo): link Vietnamese calorie posts to the tool pages
- #160 feat(seo): shrink cover images and link homepage tools
- #163 seo: more contextual internal links to unindexed tool pages
- #165 seo: add vi breakfast kcal comparison post (mon-an-sang-it-calo)
- #168 SEO: ES calorie-deficit guide and EN protein-for-weight-loss post
- #170 SEO: answer-first H2 openers on 11 top non-Nov blog posts
- #174 SEO: rotate related posts and add contextual tool links
- #175 Add answer page for the "Nutree 1 phút" email quiz
- #176 Add four quiz answer pages for the knowledge emails
- #178 Add the phở and egg protein quiz answer page
- #179 Thêm bài blog: Ăn ít mà không giảm cân
- #181 Thêm bài blog: Trưa ăn gì cho nhanh
- #184 Generate blog food photos with OpenAI instead of Workers AI
- #186 Improve CTR copy and cluster links for rising EN/ES pages
- #189 Short menu page for visitors from email
- #193 Add spin wheel page at /vong-quay
- #200 Give /vong-quay tiered 399k then 299k spin prizes
- #202 Fill in the two spin wheel codes: QUAY399, then QUAY299
- #204 Remove the prices from the spin wheel's slices
- b938401 docs(seo): add 6-pillar content strategy & writing craft playbook for all agents

### Current priorities

- Push positions 6-10 pages into top 3.
- Deepen th/id/ms calculators.
- Earned links via outreach and affiliate.
- Recheck pages that dropped during the January 2027 core update after rollout ends.
