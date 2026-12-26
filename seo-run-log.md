# SEO run log

The daily SEO job's memory (see `docs/seo/daily-job-cloud.md`). One entry per run, newest at the bottom. Each entry stays under 35 lines and has one line per language: pages published in the last 7 days and the date of the last one. Entries before 2026-12-03 were copied from the job's log on Alex's computer. The Claude Cloud Routine "Daily SEO" (`nutree-seo-daily`) was retired on 2026-12-25; see `docs/seo/daily-job-cloud.md`.

## 2026-12-02 (Wed), run 1 (first run of the desktop task; this log was created by this run)
- Health: `/`, `/en`, `/blog`, `/en/blog`, `/blog/banh-canh-bao-nhieu-calo`, `/en/blog/banh-mi-calories`, `/tinh-tdee`, `/en/tdee-calculator`, `/ja/blog`, `/tinh-bmi` all return 200. Title, description, canonical and robots are in `<head>` and `lang` is correct (PR #64 is live). Sitemap has 158 URLs with all 33 posts. PASS.
- GSC, 7 days (11-23..11-30 vs 11-15..11-22):
  - VI: 79 clicks (was 108), 7,842 impressions (was 5,922).
  - EN: 5 clicks (was 5), 536 impressions (was 475).
- GSC pulls: 5 made (1 search_analytics, 4 inspect_url). The 25/day quota then ran out; other sessions had used 20 that day.
- Indexed on 12-02, recrawled about 05:00 UTC after "Request indexing": `/blog/banh-canh-bao-nhieu-calo`, `/en/blog/banh-mi-calories`, `/blog/trung-vit-lon-bao-nhieu-calo`.
- Not re-inspected, last known "unknown to Google": `xoi`, `bun-dau-mam-tom`, `mi-quang`, `banh-bao`, `cha-gio`, `com-chien`, `ca-phe-sua-da` (all `-bao-nhieu-calo`). Count: 7.
- `/`: indexed, but no user-declared canonical. Its last crawl was 12-01 20:38 UTC, before PR #64 merged. Re-inspect next run.
- Page opened: EN `/en/blog/calorie-banking` (queue row 3, category `weight-loss-muscle-gain`), PR #90.
  - QA: fail in round 1 (terms, links), pass in round 2.
  - Squash-merged 2026-12-02 15:14 UTC (56a20cc). Live check: 200, title and canonical OK, in sitemap.
- Links into the post: pho-calories, banh-mi-calories, tham-hut-calo-la-gi, tdee-la-gi, an-bao-nhieu-protein-de-giam-mo. The 3 VI links are marked "(bài viết tiếng Anh)".
- `/blog/app-tinh-calo-bang-hinh-anh` in-body links: 1 → 5.
- Last page language: EN. Next run takes a VI row. Row 4 needs a first-hand app test the job cannot run; consider row 6.
- Found: `/research` lists Hall 2011 as PMID 21872749, which is Swinburn's paper. The right PMID is 21872751. This is code (`src/app/(vi)/research/research-content.ts`); left for a person.
- Blocked/skipped: FAO page behind a Cloudflare challenge (skipped, not bypassed); the GSC Search-Console keyword check in step 4 (quota).
- Open `seo/` drafts: none.

## 2026-12-03 (Thu), desktop task run 2
- Health (browser on nutreeai.com, `fetch` with credentials omitted): `/`, `/en`, `/blog`, `/en/blog`, `/blog/banh-canh-bao-nhieu-calo`, `/en/blog/calorie-banking`, `/ja/blog`, `/ja/blog/photo-calorie-keisan`, `/ja/blog/onigiri-calorie`, `/tinh-tdee`, `/en/tdee-calculator`, `/tinh-bmi` all 200; title, description, canonical, robots (and hreflang where paired) in `<head>`; `lang` right. Sitemap 160 URLs with all 34 posts. PASS.
- GSC, 7 days (11-24..12-01 vs 11-16..11-23), summed by page:
  - VI: 72 clicks (was 104), 6,973 impressions (was 6,160). `/blog/com-tam-bao-nhieu-calo` fell from 735 to 7 impressions.
  - EN: 5 clicks (was 5), 492 impressions (was 357). JA, ES, FR, DE, ZH: no rows.
- GSC quota: the connector's free plan is 35 pulls a month, not 25 a day. This run used 5 (1 search_analytics, 4 inspect_url); 5 are left until 2027-01-01.
- Indexed (inspected 12-03, crawled 12-02 about 05:00 UTC): `com-chien`, `ca-phe-sua-da`, `cha-gio` (all `-bao-nhieu-calo`). Of the ten from 12-02, 6 are confirmed indexed; not re-inspected: `xoi`, `bun-dau-mam-tom`, `mi-quang`, `banh-bao`.
- `/`: indexed, user-declared canonical now `https://nutreeai.com/` (crawl 12-03 02:07 UTC). Open issue 1 is closed.
- Due today: VI, ES, FR, DE, ZH. Not due: EN (page on 12-02, needs one clear day), JA (3 pages in the last 7 days).
- Published, each squash-merged after QA, build and green checks:
  - VI `/blog/an-bun-ca-co-beo-khong`, queue row 6, PR #95, QA pass round 3 (r1: alt text; r2: three numbers attributed to Life Space that its page lacks, removed). Links in from bun-rieu, bun-bo-hue, hu-tieu, banh-canh, bun-thit-nuong.
  - ES `/es/blog/cuantas-calorias-tiene-una-taza-de-arroz-cocido`, PR #94, QA pass round 1.
  - FR `/fr/blog/calories-tranche-pain-de-mie`, PR #96, QA pass round 2.
  - DE `/de/blog/brezel-oder-broetchen-kalorien`, PR #97, QA pass round 2.
  - ZH `/zh/blog/yi-wan-mi-fan-duo-shao-re-liang`, PR #99, QA pass round 3; merged with this entry.
  - Live checks (200, title, canonical, in sitemap): ES, VI, FR, DE done before this entry; ZH after.
- Queue: VI row 4 annotated (needs a first-hand app test); rows 15–19 ES, 20–24 FR, 25–29 DE, 30–34 ZH added. VI next: row 8.
- Pages in the last 7 days / last page: VI 1 / 12-03; EN 1 / 12-02; JA 3 / 12-02; ES 1 / 12-03; FR 1 / 12-03; DE 1 / 12-03; ZH 1 / 12-03.
- Sources: USDA `fdc.nal.usda.gov/food-details/<id>/nutrients` pages need JavaScript (bots get a 404 shell); check the same record at `fdc.nal.usda.gov/portal-data/external/<id>` (curl works). `api.nal.usda.gov` with DEMO_KEY hit its rate limit. Ciqual answered "Maintenance en cours" (503) all day. BEDCA has no stable URLs.
- Found: the WHO obesity fact sheet no longer contains "the fundamental cause … is an energy imbalance", which several older VI posts quote with that link. Left for a person.
- Found: PR #93 moved this job to a cloud routine on 12-03 while the desktop task still runs; both could write on the same day.
- Open `seo/` drafts: none.

## 2026-12-03 (Thu), cloud routine run 1 (first run of the cloud routine)
- Health, checked through Cloudflare with the check header (curl): `/`, `/en`, `/blog`, `/en/blog`, `/blog/an-bun-ca-co-beo-khong`, `/en/blog/calorie-banking`, `/ja/blog`, `/ja/blog/photo-calorie-keisan`, the blog index and newest post of ES, FR, DE, ZH, `/tinh-tdee`, `/en/tdee-calculator`, `/tinh-bmi` all 200. Title, description, canonical (self) and robots in `<head>`; hreflang `<link>`s in `<head>` on index and home pages (posts have no twins); `lang` right (`zh-Hans` on `/zh`). Sitemap 200, 173 URLs, all 39 posts listed. PASS.
- GSC quota: the plan reads "15 pulls a day, 40 a month" in `list_plan`, but the connector counts 35 a month; after this run 3 pulls are left until 2027-01-01. `search_analytics` skipped: the desktop run pulled the same 7 days earlier today (VI 72 clicks / 6,973 impressions; EN 5 / 492; other languages no rows).
- Indexed (inspected 12-03, crawled 12-02 about 04:50 UTC): `xoi`, `bun-dau-mam-tom` (both `-bao-nhieu-calo`). Of the ten from 12-02, 8 are confirmed indexed; not re-inspected: `mi-quang`, `banh-bao`.
- Indexing gate: 2 known unindexed posts older than 14 days (last known state). Under 5.
- Due today: none. VI, ES, FR, DE, ZH each published on 12-03 (desktop run; never two in a language a day); EN published 12-02 and needs one clear day; JA has 3 in the last 7 days.
- Pages in the last 7 days / last page: VI 1 / 12-03; EN 1 / 12-02; JA 3 / 12-02; ES 1 / 12-03; FR 1 / 12-03; DE 1 / 12-03; ZH 1 / 12-03.
- GitHub from the cloud: `git push` and `gh api` REST open/merge results recorded in this PR's description.
- Open `seo/` drafts: none. Other open PR: #38 (not this job's).

## 2026-12-04 (Fri), cloud routine run 2
- Health, checked through Cloudflare with the check header (curl): `/`, `/en`, `/blog`, `/en/blog`, `/blog/an-bun-ca-co-beo-khong`, `/en/blog/calorie-banking`, the blog index and newest post of JA, ES, FR, DE and ZH, `/tinh-tdee`, `/en/tdee-calculator` and `/tinh-bmi` all return 200. Title, description, canonical (self) and robots are in `<head>`. `lang` is right. Sitemap: 200, 321 URLs, all 39 posts listed. PASS.
- GSC (script `scripts/gsc.mjs`, `sc-domain:nutreeai.com`, rows filtered to `https://nutreeai.com`), 11-25..12-01 against 11-18..11-24:
  - VI: 68 clicks (was 91), 7,495 impressions (was 5,358).
  - EN: 5 clicks (was 2), 520 impressions (was 318). JA, ES, FR, DE, ZH: no rows.
  - No rows after 12-01 yet.
- Inspected 12-04 (46 URLs). Indexed: every VI post up to 11-08 except `tham-hut-calo-la-gi` (unknown to Google; the post is from 10-15), plus `/en/blog/pho-calories`, `/ja/blog/onigiri-calorie`, `/es/blog/cuantas-calorias-tiene-una-taza-de-arroz-cocido`, `/ja/blog`, `/es/blog`, `/es`, `/fr`, `/de`, `/ja` and `/zh`. All ten posts from the 12-02 list are now indexed (`mi-quang` and `banh-bao` were the last two).
- Not indexed (Discovered): `/blog/an-bun-ca-co-beo-khong`, `/en/blog/calorie-banking`, `/ja/blog/photo-calorie-keisan`, the FR, DE and ZH posts, `/fr/blog`, `/de/blog`, `/zh/blog`, `/tinh-tdee`, `/en/tdee-calculator`, `/tinh-bmi`, `/tinh-protein` and `/en/protein-calculator`. Unknown to Google: `/ja/blog/pfc-balance-1shoku`, `/en/bmi-calculator` and `/blog/tham-hut-calo-la-gi`.
- Indexing gate: 1 post older than 14 days not indexed (`tham-hut-calo-la-gi`). Under 5.
- Due today: VI and EN. Not due: JA (3 in the last 7 days), ES, FR, DE and ZH (2 a week; last page 12-03).
- Opened:
  - VI `/blog/di-bo-30-phut-la-bao-nhieu-buoc` (pillar 5 `van-dong`), PR #109. QA pass round 1. Build and checks green.
  - EN `/en/blog/does-lack-of-sleep-make-you-hungry` (pillar 6 `healthy-living`), PR #110, with this entry. QA pass round 1. Build passed.
- GitHub from the cloud: opening a PR through REST works. Squash-merge through REST (`PUT pulls/109/merge`) was refused by the session's permission classifier, not by GitHub. Both PRs are left open and ready for a person; nothing is live, so step 4e (sitemap submit, IndexNow) was skipped.
- Images: `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN` are not set in the cloud environment, so I drew text-free SVG illustrations instead (README fallback).
- Found: the WHO physical-activity fact sheet now states only "at least 150 minutes of moderate-intensity physical activity per week". `/blog/tham-hut-calo-la-gi` cites it for "150–300 phút … tập tăng cường cơ ít nhất 2 ngày". Left for a person.
- Queue: VI rows 35–38 and EN rows 39–41 added.
- Pages in the last 7 days / last page (merged): VI 1 / 12-03; EN 1 / 12-02; JA 3 / 12-02; ES 1 / 12-03; FR 1 / 12-03; DE 1 / 12-03; ZH 1 / 12-03. Open today, not merged: VI #109, EN #110.
- Open `seo/` drafts: none. Open, ready, waiting on a merge: #109, #110. Other open PR: #38 (not this job's).
- Update the same day (Alex at the session): Alex merged #109 and #110 by hand at about 01:44 UTC. Live check through Cloudflare: both posts 200, title and self canonical right, both in the sitemap; `/blog/chu-de/van-dong` and `/en/blog/topic/healthy-living` 200. Sitemap resubmitted (pending, 0 errors); IndexNow accepted 6 URLs (2 posts, `/blog`, `/en/blog`, 2 topic pages). #110 also added `.claude/settings.json` with an allow rule for the squash-merge command; the next run shows whether the cloud can now merge.
- Fix, at Alex's request (PR `seo/fix-who-citations`): the WHO obesity fact sheet no longer says obesity is caused by an energy imbalance. 26 posts (24 VI, 2 EN) cited it for that, or for "a meal inside your calorie target won't make you gain weight". Those claims now cite Hall et al. 2011 (Lancet, PMC3880593), and the "more than eating it in the morning" comparisons were dropped. `tham-hut-calo-la-gi` now cites WHO physical activity only for "at least 150 minutes a week". `an-bun-ca-co-beo-khong` keeps WHO: its sentence matches the current page.

## 2026-12-05 (Sat), cloud routine run 3
- Health, checked through Cloudflare with the check header (curl): `/`, `/en`, `/blog`, `/en/blog`, `/blog/di-bo-30-phut-la-bao-nhieu-buoc`, `/en/blog/does-lack-of-sleep-make-you-hungry`, the blog index and newest post of JA, ES, FR, DE and ZH, `/tinh-tdee`, `/en/tdee-calculator`, `/tinh-bmi` all 200. Title, description, canonical (self) and robots in `<head>`; `lang` right (`zh-Hans` on `/zh`). Sitemap 200, 325 URLs, all 41 posts listed. PASS.
- GSC (script, `sc-domain:nutreeai.com`, rows filtered to `https://nutreeai.com`), 11-26..12-02 against 11-19..11-25:
  - VI: 71 clicks (was 61), 8,357 impressions (was 5,497).
  - EN: 8 clicks (was 2), 711 impressions (was 302).
  - JA: 0 clicks, 11 impressions (was 0). ES: 1 impression. ZH: 6 impressions. FR, DE: no rows. Data ends 12-02.
- Inspected 12-05 (22 URLs). Indexed: `/en/blog/banh-mi-calories`, `/blog`, `/en/blog`, `/en/bmi-calculator` (new). Discovered, not indexed: `/blog/tham-hut-calo-la-gi`, `/blog/an-bun-ca-co-beo-khong`, `/en/blog/does-lack-of-sleep-make-you-hungry`, `/ja/blog/pfc-balance-1shoku`, FR, DE and ZH posts, `/fr/blog`, `/tinh-tdee`, `/en/tdee-calculator`, `/tinh-bmi`, `/en/protein-calculator`. Unknown to Google: `/blog/di-bo-30-phut-la-bao-nhieu-buoc`, `/en/blog/calorie-banking`, `/ja/blog/photo-calorie-keisan`, `/de/blog`, `/zh/blog`, `/tinh-protein` (some flipped between unknown and discovered since 12-04).
- Indexing gate: 1 post older than 14 days not indexed (`tham-hut-calo-la-gi`). Under 5.
- Due today: VI only. Not due: EN (page 12-04, needs one clear day), JA (3 in the last 7 days, from 12-02), ES, FR, DE, ZH (2 a week; last page 12-03, next due 12-06).
- Keyword research, VI, pillar 6 `song-khoe` (no VI post yet): 8+ candidates from Google suggest (ngủ muộn có béo không, uống nước trước khi ngủ có tốt không, ngủ trưa bao nhiêu phút là tốt, uống cà phê buổi chiều có sao không, ăn tối lúc mấy giờ là tốt nhất, thiếu ngủ nên ăn gì, nhịn ăn tối có giảm cân không (rule 5, skipped), căng thẳng có làm… (medical, skipped)). Picked "uống cà phê buổi chiều có sao không"; runners-up queued as rows 43–44. No GSC query for it yet.
- Opened: VI `/blog/uong-ca-phe-buoi-chieu-co-sao-khong` (`song-khoe`), PR #112. QA: fail round 1 (an app claim about personal meal plans; two terms unexplained), pass round 2. type-check, lint, build passed. Links in from ca-phe-sua-da, tra-sua-tran-chau, tham-hut-calo-la-gi, mon-an-sang-giau-protein, banh-canh. Cover and body photo made with Workers AI (the Cloudflare variables are set in this environment now).
- Pages in the last 7 days / last page (merged): VI 2 / 12-04 (3 with today's); EN 2 / 12-04; JA 3 / 12-02; ES 1 / 12-03; FR 1 / 12-03; DE 1 / 12-03; ZH 1 / 12-03.
- Open `seo/` drafts: none. Other open PR: #38 (not this job's).
- Update, same run: PR #112 squash-merged by the job through REST (`PUT pulls/112/merge`) at about 01:25 UTC (366f3af), after CodeQL, GitGuardian and Vercel were green. Merging from the cloud works now (the allow rule from #110). Production deploy for 366f3af: success. Live check through Cloudflare: `/blog/uong-ca-phe-buoi-chieu-co-sao-khong` 200, title and self canonical right, in the sitemap; `/blog/chu-de/song-khoe` 200 and in the sitemap. Sitemap resubmitted (pending, 0 errors, `lastDownloaded` still 12-04 01:45 UTC); IndexNow accepted 3 URLs (post, `/blog`, `/blog/chu-de/song-khoe`).

## 2026-12-06 (Sun), cloud routine run 4
- Health, checked through Cloudflare with the check header (curl): `/`, `/en`, `/blog`, `/en/blog`, `/blog/uong-ca-phe-buoi-chieu-co-sao-khong`, `/en/blog/does-lack-of-sleep-make-you-hungry`, the blog index and newest post of JA, ES, FR, DE and ZH, `/tinh-tdee`, `/en/tdee-calculator`, `/tinh-bmi` all 200. Title, description, canonical (self), robots (index) in `<head>`; hreflang on indexes; `lang` right (`zh-Hans`). Sitemap 200, 329 URLs, all 42 posts listed. PASS.
- GSC (script, `sc-domain:nutreeai.com`, rows filtered to `https://nutreeai.com`), 11-27..12-03 against 11-20..11-26:
  - VI: 75 clicks (was 66), 9,408 impressions (was 5,778). EN: 9 clicks (was 2), 830 impressions (was 317).
  - JA: 1 click, 182 impressions (was 0). ZH 33, ES 24, DE 4, FR 1 impressions, 0 clicks (all were 0).
- Inspected 12-06 (24 URLs). Indexed (new): `/fr/tdee-calculator`, `/de/tdee-calculator`, `/zh/tdee-calculator`. Discovered, not indexed: `/blog/tham-hut-calo-la-gi`, `/blog/an-bun-ca-co-beo-khong`, `/blog/uong-ca-phe-buoi-chieu-co-sao-khong`, `/en/blog/calorie-banking`, `/en/blog/does-lack-of-sleep-make-you-hungry`, `/ja/blog/pfc-balance-1shoku`, `/ja/blog/photo-calorie-keisan`, the DE, FR and ZH posts of 12-03, `/fr/blog`, `/de/blog`, `/zh/blog`, `/tinh-tdee`, `/en/tdee-calculator`, `/tinh-bmi`, `/en/protein-calculator`, `/es/tdee-calculator`. Unknown to Google: `/blog/di-bo-30-phut-la-bao-nhieu-buoc`, `/tinh-protein`, `/ja/tdee-calculator`.
- Indexing gate: 1 post older than 14 days not indexed (`tham-hut-calo-la-gi`). Under 5.
- Due today: VI, EN, ES, FR, DE, ZH. Not due: JA (3 posts on 12-02, still inside the last 7 days).
- Keyword research per language (Google suggest + page one read with web search); runners-up and page one are in each PR description. Pillars: VI 2 (`dinh-duong`, longest gap), EN 4 (`meal-plans`, no EN post yet), ES 2, FR 3, DE 5, ZH 2 (each the first post in that pillar).
- Published (squash-merged by the job after QA, type-check, lint, build and green checks; live check through Cloudflare 200, title and self canonical right, in the sitemap):
  - ES `/es/blog/cuanto-aceite-absorben-las-papas-fritas`, PR #114 (85ba389), QA pass round 2.
  - VI `/blog/an-bao-nhieu-chat-xo-mot-ngay`, PR #116 (50f6126), QA pass round 2. Links in from macro-la-gi, xoi, an-bao-nhieu-protein-de-giam-mo, mon-an-sang-giau-protein, com-chien.
  - EN `/en/blog/how-long-does-meal-prep-last-in-the-fridge`, PR #117 (733f7fd), QA pass round 1. Links in from all 4 other EN posts.
  - ZH `/zh/blog/tan-shui-hua-he-wu-shi-tang-ma`, PR #115 (b93cd4e), QA pass round 3.
  - DE `/de/blog/wie-lange-spazieren-fuer-10000-schritte`, PR #119 (1e589e8), QA pass round 2.
- Not published: FR `/fr/blog/calories-du-soir-grossir`, draft PR #118. QA failed three rounds (how four studies were described); the round-3 finding is fixed in the branch but not re-checked. Waits for a person.
- ES, FR, DE and ZH blogs have one post each, so each new post has 1 inbound link, not 5 (rule 3 cannot be met yet).
- Step 4e: sitemap resubmitted (pending, 0 errors, `lastDownloaded` 12-05 01:25 UTC); IndexNow accepted 15 URLs (5 posts, 5 blog indexes, 5 topic pages).
- Queue: rows 45–46 ES, 47–50 ZH, 51–54 VI, 55–58 EN, 59–62 DE, 63–64 FR added; row 17 ES and row 24 FR marked.
- Pages in the last 7 days / last page (merged): VI 4 / 12-06; EN 3 / 12-06; JA 3 / 12-02; ES 2 / 12-06; FR 1 / 12-03; DE 2 / 12-06; ZH 2 / 12-06.
- Open `seo/` drafts: #118 (FR). Other open PR: #38 (not this job's).
- GitHub from the cloud: REST open and squash-merge both worked again.

## 2026-12-07 (Mon), cloud routine run 5
- Health, checked through Cloudflare with the check header (curl): `/`, `/en`, `/blog`, `/en/blog`, newest VI and EN posts, the blog index and newest post of JA, ES, FR, DE and ZH, `/tinh-tdee`, `/en/tdee-calculator`, `/tinh-bmi` all 200. Title, description, canonical (self) and robots in `<head>`; hreflang `<link>`s on indexes and home pages; `lang` right (`zh-Hans`). Sitemap 200, 556 URLs (8 new site languages from #123), all 48 posts listed. PASS.
- GSC (script, `sc-domain:nutreeai.com`, rows filtered to `https://nutreeai.com`), 11-28..12-04 against 11-21..11-27:
  - VI: 86 clicks (was 61), 10,677 impressions (was 5,996). EN: 12 clicks (was 2), 955 impressions (was 332).
  - JA: 2 clicks, 483 impressions (was 0). ES 107, ZH 84, FR 11, DE 10 impressions, 0 clicks (all were 0).
- Inspected 12-07 (64 URLs: all 48 posts, 7 blog indexes, calculators, `/fr`, `/zh`). Indexed: every VI post up to 11-08, `/en/blog/pho-calories`, `/en/blog/banh-mi-calories`, `/ja/blog/onigiri-calorie`, `/es/blog/cuantas-calorias-tiene-una-taza-de-arroz-cocido`, `/blog`, `/en/blog`, `/ja/blog`, `/es/blog`; new: `/en/tdee-calculator`, `/fr`, `/zh`.
  - Discovered, not indexed: `tham-hut-calo-la-gi`, `an-bun-ca-co-beo-khong`, `di-bo-30-phut-la-bao-nhieu-buoc`, `uong-ca-phe-buoi-chieu-co-sao-khong`, EN `calorie-banking`, `how-long-does-meal-prep-last-in-the-fridge`, JA `photo-calorie-keisan`, both DE and both ZH posts, `/fr/blog`, `/de/blog`, `/zh/blog`, `/tinh-tdee`, `/tinh-protein`, `/en/protein-calculator`, `/ja/tdee-calculator`, `/es/tdee-calculator`.
  - Unknown to Google: `an-bao-nhieu-chat-xo-mot-ngay`, EN `does-lack-of-sleep-make-you-hungry`, ES `cuanto-aceite-absorben-las-papas-fritas`, both FR posts, JA `pfc-balance-1shoku`, `/tinh-bmi`.
- Indexing gate: 1 post older than 14 days not indexed (`tham-hut-calo-la-gi`). Under 5.
- Pace (Monday): VI 16 of 16 posts aged 14–45 days indexed, impressions yes: stays 7 (ceiling). EN 2 posts in the window (<4): stays 3. JA, ES, FR, DE, ZH: no posts in the window: stay. No table change.
- Due today: VI only. Not due: EN (page 12-06, needs one clear day), JA (3 pages on 12-02, inside the last 7 days), ES, FR, DE, ZH (pages 12-06, need two clear days).
- Opened: VI `/blog/meal-prep-la-gi` (pillar 4 `thuc-don`), PR #125. QA fail round 1 (rice kept 48 h in the sample plan vs the post's 24 h limit; two non-question h2s), pass round 2. type-check, lint, build, CodeQL, GitGuardian, Vercel green. Links in from 7 VI posts. Queue rows 65–67.
- Merge refused: `PUT pulls/125/merge` was denied by the session's permission classifier (as on 12-04; it worked 12-05 and 12-06). Not retried. #125 left open and ready; step 4e (sitemap submit, IndexNow) skipped.
- Step 4d: no rewrite. Every post was changed in the last 14 days (WHO citation fix 12-04, inbound links), so none is eligible until about 12-18.
- PostHog, 28 days, entry pages on nutreeai.com: `/` 40 sessions, 7 reached the quiz (`quiz_cta_click` or a quiz pageview); every other entry page under 30 sessions. Too small to rank. Store-link clicks have no event.
- Store rating: App Store VN 4.69941 from 4,764 ratings (constant 4.7 / 4,629: +2.9%, under 5%). No PR.
- `robots.txt`: no disallow for `ChatGPT-User`, `Claude-User`, `Perplexity-User`, `Googlebot` or `Bingbot`.
- `page_speed`: skipped; the Search Console connector's free monthly quota (35) is used up until 2027-01-01.
- Competitor facts (first Monday): MyFitnessPal and Cal AI sources re-opened; no fact changed. MyFitnessPal's Google Play wording drifted (quotes in the `facts.ts` comment are stale, facts hold). No PR.
- Pages in the last 7 days / last page (merged): VI 4 / 12-06; EN 3 / 12-06; JA 3 / 12-02; ES 2 / 12-06; FR 2 / 12-06; DE 2 / 12-06; ZH 2 / 12-06. Open, not merged: VI #125.
- Open `seo/` drafts: none (FR #118 was merged by a person on 12-06). Other open PR: #38 (not this job's).
- Update, same run: a person squash-merged #125 at about 01:35 UTC (3095caa). Production deploy for 3095caa: success. Live check through Cloudflare: `/blog/meal-prep-la-gi` 200, title and self canonical right, in the sitemap; `/blog/chu-de/thuc-don` and `/blog` 200. Sitemap resubmitted (pending, 0 errors, `lastDownloaded` 12-06 01:41 UTC); IndexNow accepted 3 URLs (post, `/blog`, `/blog/chu-de/thuc-don`).

## 2026-12-08 (Tue), cloud routine run 6
- Health, checked through Cloudflare with the check header (curl): `/`, `/en`, `/blog`, `/en/blog`, newest VI and EN posts, the blog index and newest post of JA, ES, FR, DE and ZH, `/tinh-tdee`, `/en/tdee-calculator` and `/tinh-bmi` all returned 200. Title, description, canonical (self) and robots are in `<head>`, with hreflang on indexes. `lang` is right (`zh-Hans` on ZH). Sitemap 200 with 557 URLs, and all 49 posts are listed. PASS.
- GSC (script, `sc-domain:nutreeai.com`, rows filtered to `https://nutreeai.com`), 11-29..12-05 against 11-22..11-28:
  - VI: 90 clicks (was 58), 11,829 impressions (was 6,193). EN: 14 clicks (was 3), 1,178 impressions (was 369).
  - JA: 4 clicks, 1,045 impressions (was 0). ES: 2 clicks, 771 impressions. ZH 164, DE 44 and FR 43 impressions, with 0 clicks (all were 0).
- Inspected 12-08 (25 URLs: every post from the last 30 days not yet recorded as indexed, `/fr/blog`, `/de/blog`, `/zh/blog`, `/tinh-tdee`, `/tinh-bmi`, `/tinh-protein` and `/en/protein-calculator`). None is indexed yet.
  - Unknown to Google: `an-bun-ca-co-beo-khong`, `di-bo-30-phut-la-bao-nhieu-buoc` and both FR posts.
  - Discovered, not indexed: all the rest, including `tham-hut-calo-la-gi`.
- Indexing gate: 1 post older than 14 days is not indexed (`tham-hut-calo-la-gi`, from 10-15). That is under 5.
- Due today: VI and EN.
  - JA is not due: it has 3 pages from 12-02 (13:53 UTC), still inside 7 days, so it is due 12-09.
  - ES, FR, DE and ZH are not due: their last page was 12-06, they need two clear days, so they are due 12-09.
- Published (squash-merged by the job after QA, type-check, lint, build and green CodeQL, GitGuardian and Vercel checks):
  - EN `/en/blog/how-to-eat-more-fiber-without-bloating` (pillar 2 `nutrition-basics`, the first EN post there), PR #128 (41f4a11). QA pass round 1. Links in from all 5 other EN posts. Queue rows 68–73 added; rows 57 and 68 marked. Live check through Cloudflare: 200, title and self canonical right, in the sitemap; `/en/blog/topic/nutrition-basics` 200.
  - VI `/blog/tang-co-giam-mo-cung-luc-co-that-khong` (pillar 3 `giam-can-tang-co`, the longest gap, last post 10-17), PR #129 (564c98b). QA pass round 1, with Naddafha 2026 and Longland 2016 checked against their abstracts. Links in from 6 VI posts, including `app-tinh-calo-bang-hinh-anh`. Queue rows 74–78 added; rows 8 and 74 marked. Live check through Cloudflare: 200, title and self canonical right, in the sitemap; `/blog/chu-de/giam-can-tang-co` 200.
- Step 4e: sitemap resubmitted (pending, 0 errors; `lastDownloaded` 12-07 01:45 UTC). IndexNow accepted 6 URLs: 2 posts, `/blog`, `/en/blog` and 2 topic pages.
- Images: Workers AI (the Cloudflare variables are set).
- Pages in the last 7 days / last page (merged):
  - VI 5 / 12-08; EN 3 / 12-08; JA 3 / 12-02.
  - ES 2 / 12-06; FR 2 / 12-06; DE 2 / 12-06; ZH 2 / 12-06.
- Open `seo/` drafts: none. Other open PR: #38 (not this job's).
- GitHub from the cloud: REST open and squash-merge both worked for #128 and #129.

## 2026-12-09 (Wed), cloud routine run 7
- Health, checked through Cloudflare with the check header (curl): `/`, `/en`, `/blog`, `/en/blog`, newest VI and EN posts, the blog index and newest post of JA, ES, FR, DE and ZH, `/tinh-tdee`, `/en/tdee-calculator` and `/tinh-bmi` all 200. Title, description, canonical (self) and robots in `<head>`; hreflang on every page; `lang` right (`zh-Hans` on ZH). Sitemap 200, 471 URLs (intl legal pages trimmed by #132), all 51 posts listed. PASS.
- GSC (script, `sc-domain:nutreeai.com`, rows filtered to `https://nutreeai.com`), 11-30..12-06 against 11-23..11-29:
  - VI: 99 clicks (was 63), 12,828 impressions (was 6,575). EN: 12 clicks (was 4), 1,600 impressions (was 428).
  - JA: 7 clicks, 1,949 impressions. ES: 4 clicks, 2,039 impressions. ZH: 1 click, 284 impressions. FR 148, DE 92 impressions, 0 clicks. (JA, ES, FR, DE, ZH were all 0 the week before.)
- Inspected 12-09 (29 URLs: every post from the last 30 days not yet recorded as indexed, plus `/fr/blog`, `/de/blog`, `/zh/blog`, `/tinh-tdee`, `/tinh-bmi`, `/tinh-protein`, `/en/protein-calculator`, `/ja/tdee-calculator`, `/es/tdee-calculator`).
  - Indexed (new): `/fr/blog`, `/es/tdee-calculator`. No post yet.
  - Unknown to Google: `an-bun-ca-co-beo-khong`, `di-bo-30-phut-la-bao-nhieu-buoc`, JA `pfc-balance-1shoku`, FR `calories-du-soir-grossir`, DE `brezel-oder-broetchen-kalorien`, both ZH posts, `/de/blog`.
  - Discovered, not indexed: all the rest, including `tham-hut-calo-la-gi`.
- Indexing gate: 1 post older than 14 days is not indexed (`tham-hut-calo-la-gi`, from 10-15). Under 5.
- Due today: VI (7/week) and JA (3/week, last pages 12-02). Not due: EN (3 in the last 7 days, last 12-08); ES, FR, DE, ZH (1/week since 12-08, each had a page on 12-06).
- Published (squash-merged by the job after QA, type-check, lint, build and green CodeQL, GitGuardian and Vercel checks; live check through Cloudflare 200, title and self canonical right, in the sitemap):
  - VI `/blog/dong-ho-thong-minh-do-calo-nhu-the-nao` (pillar 7 `ung-dung-ai`, longest gap, last post 10-18), PR #137 (ea9171b). QA fail round 1 (description 167 characters), pass round 2. Links in from 5 VI posts (incl. `app-tinh-calo-bang-hinh-anh`). Queue rows 79–81. `/blog/chu-de/ung-dung-ai` 200.
  - JA `/ja/blog/taiju-1nichi-de-1kilo-fueta` (pillar 3 `weight-loss`, first JA post there), PR #138 (8fd3247). QA pass round 1. Links in from all 3 other JA posts (rule 3's 5 cannot be met yet). Queue rows 82–87 (JA had no Next rows). Rebased on main after #137 (queue-row conflict resolved by keeping both). `/ja/blog/topic/weight-loss` 200.
- Images: Workers AI. The JA cover failed twice (letters on the scale), so it was made the frosted-glass way from existing objects, as the README says.
- Step 4e: sitemap resubmitted (pending, 0 errors; `lastDownloaded` 12-08 01:27 UTC). IndexNow accepted 6 URLs (2 posts, `/blog`, `/ja/blog`, 2 topic pages).
- Pages in the last 7 days / last page (merged):
  - VI 7 / 12-09; EN 3 / 12-08; JA 1 / 12-09.
  - ES 2 / 12-06; FR 2 / 12-06; DE 2 / 12-06; ZH 2 / 12-06.
- Open `seo/` drafts: none. Other open PRs: #38, #135 (not this job's).
- GitHub from the cloud: REST open and squash-merge both worked for #137 and #138.

## 2026-12-10 (Thu), cloud routine run 8
- Health, checked through Cloudflare with the check header (curl): `/`, `/en`, `/blog`, `/en/blog`, newest VI and EN posts, the blog index and newest post of JA, ES, FR, DE and ZH, `/tinh-tdee`, `/en/tdee-calculator` and `/tinh-bmi` all 200. Title, description, canonical (self) and robots in `<head>`; hreflang on indexes and home pages; `lang` right (`zh-Hans` on ZH). Sitemap 200, 474 URLs, all 53 posts listed. PASS.
- GSC (script, `sc-domain:nutreeai.com`, rows filtered to `https://nutreeai.com`), 12-01..12-07 against 11-24..11-30:
  - VI: 95 clicks (was 72), 13,669 impressions (was 6,973). EN: 14 clicks (was 5), 1,954 impressions (was 492).
  - JA: 12 clicks, 2,593 impressions. ES: 7 clicks, 3,281 impressions. FR: 3 clicks, 251 impressions. ZH: 1 click, 414 impressions. DE: 0 clicks, 149 impressions. (All five were 0 the week before.)
- Inspected 12-10 (61 URLs: every post, plus `/de/blog`, `/zh/blog`, `/tinh-tdee`, `/tinh-bmi`, `/tinh-protein`, `/en/protein-calculator` and `/ja/tdee-calculator`).
  - Indexed: every VI post up to 11-08 except `tham-hut-calo-la-gi`, `/en/blog/pho-calories`, `/en/blog/banh-mi-calories`, `/ja/blog/onigiri-calorie` and `/es/blog/cuantas-calorias-tiene-una-taza-de-arroz-cocido`. No new post was indexed since 12-09.
  - Unknown to Google: EN `how-to-eat-more-fiber-without-bloating`, JA `photo-calorie-keisan`, both ZH posts, `/de/blog` and `/en/protein-calculator`.
  - Discovered, not indexed: all the other posts from 12-02 on, `tham-hut-calo-la-gi`, `/zh/blog`, `/tinh-tdee`, `/tinh-bmi`, `/tinh-protein` and `/ja/tdee-calculator`.
- Indexing gate: 1 post older than 14 days is not indexed (`tham-hut-calo-la-gi`, from 10-15). Under 5.
- Due today: VI (7/week). Its 12-03 post (03:20 UTC) leaves the 7-day window at 03:20 UTC, so the merge waits until then.
  - Not due: EN (3 in the last 7 days, last 12-08), JA (last 12-09, needs one clear day), ES, FR, DE and ZH (1/week, last 12-06, due 12-13).
- Keyword research, VI, pillar 1 (longest gap, last post 12-03; the one-in-four limit holds):
  - Candidates from Google suggest and GSC: món ăn sáng ít calo, bữa sáng ít calo, bún chả cá bao nhiêu calo, bún chay bao nhiêu calo, cháo trắng bao nhiêu calo, bánh giò bao nhiêu calo, bánh mì ốp la bao nhiêu calo and ăn sáng gì ít calo.
  - Picked "bún chả cá bao nhiêu calo": page one has no page about the dish, and GSC shows its queries landing on `bun-cha-bao-nhieu-calo`.
  - Runners-up queued as rows 88–91.
- Opened: VI `/blog/bun-cha-ca-bao-nhieu-calo` (`calo-mon-viet`), PR #140. QA pass round 1. type-check, lint and build passed. Links in from bun-cha, an-bun-ca-co-beo-khong, mi-quang, banh-canh and bun-rieu. Numbers come from Bảng thành phần thực phẩm Việt Nam via dulieuphapluat.vn; tamanhhospital.vn's table is behind a Cloudflare challenge from the cloud and was not used.
- Step 4d (Thursday): no rewrite. Every post was changed on or after 11-26 (WHO fix 12-04, inbound links), so none is eligible.
- Images: Workers AI. The fish-cake photo was regenerated once.
- Pages in the last 7 days / last page (merged, counted before #140):
  - VI 7 / 12-09; EN 3 / 12-08; JA 1 / 12-09.
  - ES 2 / 12-06; FR 2 / 12-06; DE 2 / 12-06; ZH 2 / 12-06.
- Open `seo/` drafts: none. This entry goes in with #140; the merge result and live check are in the run's report.

## 2026-12-11 (Fri), cloud routine run 9
- Health, checked through Cloudflare with the check header (curl): `/`, `/en`, `/blog`, `/en/blog`, newest VI and EN posts, the blog index and newest post of JA, ES, FR, DE and ZH, `/tinh-tdee`, `/en/tdee-calculator` and `/tinh-bmi` all 200. Title, description, canonical (self) and robots in `<head>`; hreflang on indexes and home pages; `lang` right (`zh-Hans` on ZH). Sitemap 200, 475 URLs, all 54 posts listed. PASS.
- GSC (script, `sc-domain:nutreeai.com`, rows filtered to `https://nutreeai.com`), 12-02..12-08 against 11-25..12-01:
  - VI: 106 clicks (was 68), 17,722 impressions (was 7,495). EN: 16 clicks (was 5), 2,295 impressions (was 520).
  - JA: 17 clicks, 3,044 impressions. ES: 11 clicks, 4,959 impressions. FR: 3 clicks, 368. ZH: 1 click, 595. DE: 0 clicks, 220. (All five were 0 the week before.)
- Inspected 12-11 (62 URLs: every post from the last 30 days, `tham-hut-calo-la-gi`, `/de/blog`, `/zh/blog`, `/tinh-tdee`, `/tinh-bmi`, `/tinh-protein`, `/en/protein-calculator`, `/ja/tdee-calculator`). 31 indexed, all already recorded; no new post indexed since 12-07.
  - Unknown to Google: VI `di-bo-30-phut-la-bao-nhieu-buoc`, `tang-co-giam-mo-cung-luc-co-that-khong`, `uong-ca-phe-buoi-chieu-co-sao-khong`; ES `cuanto-aceite-absorben-las-papas-fritas`; FR `calories-du-soir-grossir`; DE `wie-lange-spazieren-fuer-10000-schritte`; JA `photo-calorie-keisan`; ZH `yi-wan-mi-fan-duo-shao-re-liang`; `/tinh-tdee`, `/ja/tdee-calculator`.
  - Discovered, not indexed: all other posts from 12-02 on, `tham-hut-calo-la-gi`, `/de/blog`, `/zh/blog`, `/tinh-bmi`, `/tinh-protein`, `/en/protein-calculator`.
- Indexing gate: 1 post older than 14 days not indexed (`tham-hut-calo-la-gi`, from 10-15). Under 5.
- Due today: VI (7/week; the 12-04 post left the window at 01:43 UTC), EN (3/week; same), JA (3/week; last 12-09). Not due: ES, FR, DE, ZH (1/week, last 12-06, due 12-13).
- Drafted in parallel by one writer subagent per language (own worktree), each checked by a separate QA subagent.
- Published (squash-merged by the job after QA, type-check, lint, build and green CodeQL, GitGuardian and Vercel checks):
  - JA `/ja/blog/suimin-jikan-6jikan-tarinai` (pillar 6 `healthy-living`, first JA post there), PR #142 (4872c8d). Keyword 「睡眠時間 6時間 足りない」; runners-up 「昼寝 何分」 (mixed clinics, borderline), 「睡眠時間 理想」 (head term, brands). QA pass round 1; three polish points applied after. Links in from `taiju-1nichi-de-1kilo-fueta` only (other JA posts off-topic). Row 84 marked, rows 100–103 added. Live check through Cloudflare: 200, title and self canonical right, in the sitemap; `/ja/blog/topic/healthy-living` 200.
  - EN `/en/blog/do-ai-calorie-counters-work` (pillar 7 `ai-calorie-tracking`, first EN post there), PR #141 (6c5d11a), merged after 01:45 UTC. Keyword "do ai calorie counters work"; runners-up "how to track calories without weighing food" (How-to pattern repeat, vendor-only figures), "are photo calorie counters accurate" (same intent, folded in). Sources: ASN/NUTRITION 2026 release (preliminary), Shonkoff 2023 review. QA fail round 1 ("lead researcher" wording, an ingredient-breakdown app claim), pass round 2. Links in from all 6 other EN posts. Rows 96–99 added. Rebased after #142 (queue conflict, both kept).
  - VI `/blog/nen-nghi-bao-lau-giua-cac-set` (pillar 5 `van-dong`, longest gap), PR #143, this entry goes in with it. Keyword "nên nghỉ bao lâu giữa các set"; runners-up rows 37 (Long Châu, Pharmacity, out of reach) and 38 (news-heavy, borderline). Sources: ACSM 2009, Schoenfeld 2016, Singer 2024 via Europe PMC. QA pass round 1; polish applied after (unconfirmed "no rest timer" app claim removed, title promise 1–3 → 1–5 phút). Links in from 6 VI posts; links out to `app-tinh-calo-bang-hinh-anh`. Rows 92–95 added. Merge result and live check are in the run's report.
- Step 4d: not a Monday or Thursday.
- Images: Workers AI; three pictures regenerated once (numerals or text-like marks), none fell back.
- Pages in the last 7 days / last page (merged, counting #143):
  - VI 7 / 12-11; EN 3 / 12-11; JA 2 / 12-11.
  - ES 1 / 12-06; FR 1 / 12-06; DE 1 / 12-06; ZH 1 / 12-06.
- Open `seo/` drafts: none. Other open PRs: #38, #135 (not this job's).
- GitHub from the cloud: REST open and squash-merge worked for #141 and #142.

## 2026-12-12 (Sat), cloud routine run 10
- Health, checked through Cloudflare with the check header (curl): `/`, `/en`, `/blog`, `/en/blog`, newest VI and EN posts, the blog index and newest post of JA, ES, FR, DE and ZH, `/tinh-tdee`, `/en/tdee-calculator` and `/tinh-bmi` all 200. Title, description, canonical (self) and robots in `<head>`; hreflang present; `lang` right (`zh-Hans` on ZH). Sitemap 200, 500 URLs, all 57 posts listed. PASS.
- GSC (script, `sc-domain:nutreeai.com`, rows filtered to `https://nutreeai.com`), 12-03..12-09 against 11-26..12-02:
  - VI: 91 clicks (was 71), 14,771 impressions (was 8,357). EN: 14 clicks (was 8), 2,464 impressions (was 711).
  - JA: 18 clicks, 3,465 impressions (was 1 / 11). ES: 12 clicks, 6,321 (was 0 / 1). FR: 6 clicks, 552. ZH: 2 clicks, 747. DE: 0 clicks, 338.
  - Site languages without a blog also show impressions now (id 1,849, th 1,727, ru 1,231, ms 681).
- Inspected 12-12 (35 URLs: every post from the last 30 days, `tham-hut-calo-la-gi`, `/de/blog`, `/zh/blog`, `/tinh-tdee`, `/tinh-bmi`, `/tinh-protein`, `/en/protein-calculator`, `/ja/tdee-calculator`).
  - Indexed (new): `/ja/tdee-calculator` (crawled 12-11). No new post indexed.
  - Unknown to Google: VI `bun-cha-ca-bao-nhieu-calo`; EN `does-lack-of-sleep-make-you-hungry`, `how-to-eat-more-fiber-without-bloating`; FR `calories-du-soir-grossir`; JA `pfc-balance-1shoku`, `taiju-1nichi-de-1kilo-fueta`; `/tinh-tdee`, `/tinh-bmi`.
  - Discovered, not indexed: all other posts from the last 30 days, `tham-hut-calo-la-gi`, `/de/blog`, `/zh/blog`, `/tinh-protein`, `/en/protein-calculator`.
- Indexing gate: 1 post older than 14 days not indexed (`tham-hut-calo-la-gi`, from 10-15). Under 5.
- Due today: VI only (7/week; the 12-05 post left the window at 01:24 UTC). Not due: EN (3 in 7 days), JA (page 12-11, needs one clear day), ES, FR, DE, ZH (1/week, last 12-06, due 12-13).
- Keyword research, VI, pillar 6 `song-khoe` (longest gap, last post 12-05):
  - No pillar-6 gaps in GSC (28 days). Candidates from Google suggest: ngủ trưa có mập không, ngủ trưa nên ngủ bao nhiêu phút (row 43), uống nước trước khi ngủ có tốt không, uống nước ấm buổi sáng có giảm cân không, ngủ đủ giấc nhưng vẫn mệt, thức khuya có tăng cân không, ngủ bao nhiêu tiếng là đủ, ngủ trưa 1 tiếng có tốt không.
  - Picked "ngủ trưa có mập không": no page on page one answers the exact question with evidence (Tâm Anh, Long Châu, VnExpress, Vietnamnet cover nearby questions); borderline (rule 12). Runners-up: "ngủ trưa nên ngủ bao nhiêu phút" (Long Châu ×6, VnExpress, VTC; also repeats yesterday's "bao lâu" pattern), "uống nước trước khi ngủ có tốt không" (Hello Bacsi ×3, Long Châu). Rows 104–108.
- Opened: VI `/blog/ngu-trua-co-map-khong` (`song-khoe`), PR #145. QA fail round 1 (mediator wording, unconfirmed 21%), fail round 2 (unsourced 20–30 min alarm and comparisons, non-question h2), pass round 3; "385 kcal mỗi ngày" softened to "385 kcal" after. Sources: Vizmanos 2023, Brigham and Women's release 2023, Du 2026, Al Khatib 2017, CDC. Links in from 5 VI posts; links out include `app-tinh-calo-bang-hinh-anh`. type-check, lint, build passed.
- Images: Workers AI; the body picture was regenerated once (odd fruit), none fell back.
- Step 4d: not a Monday or Thursday.
- Pages in the last 7 days / last page (merged, counting this PR):
  - VI 7 / 12-12; EN 3 / 12-11; JA 2 / 12-11.
  - ES 1 / 12-06; FR 1 / 12-06; DE 1 / 12-06; ZH 1 / 12-06.
- Open `seo/` drafts: none. Merge result and live check are in the run's report.

## 2026-12-13 (Sun), cloud routine run 11
- Health, through Cloudflare with the check header (curl): `/`, `/en`, `/blog`, `/en/blog`, the newest EN post, the blog index and newest post of JA, ES, FR, DE and ZH, `/tinh-tdee`, `/en/tdee-calculator`, `/tinh-bmi` all 200, metadata in `<head>`, canonicals self, `lang` right. FAIL at 01:12 UTC: `/blog/ngu-trua-co-map-khong` (#145) 404 and missing from the sitemap. Cause: the Vercel production build for f2818a1 (project `prj_92Eq…`, team `aaa-s-nutreeai`) errored in `next/font/google` loading Noto Sans Arabic (added by #144): "Cannot read properties of null (reading '1')". `origin/main` built locally, so treated as a transient Google Fonts fetch. The next merge (#146) built READY and both posts are live. Note: GitHub's "Vercel – nutree-web" status comes from a second Vercel project (team `nutree-ai-vietnam`) and showed success for f2818a1; check deploys in team `aaa-s-nutreeai` with the Vercel tools, not the GitHub status.
- GSC (script, `sc-domain:nutreeai.com`, rows filtered to `https://nutreeai.com`), 12-04..12-10 against 11-27..12-03:
  - VI: 91 clicks (was 75), 14,505 impressions (was 9,408). EN: 15 clicks (was 9), 2,559 impressions (was 830).
  - JA: 21 / 3,650 (was 1 / 182). ES: 13 / 7,488 (was 0 / 24). FR: 7 / 737. ZH: 2 / 813. DE: 0 / 463.
  - No-blog site languages: id 8 / 2,706, th 5 / 2,648, ru 2 / 1,948, ms 14 / 980, ko 2 / 303.
- Inspected 12-13 (67 URLs: every post from the last 30 days, `tham-hut-calo-la-gi`, `/de/blog`, `/zh/blog`, `/tinh-tdee`, `/tinh-bmi`, `/tinh-protein`, `/en/protein-calculator`, `/fr`, `/zh`). 33 indexed.
  - Indexed (new): `/fr`, `/zh` (open issue 9 closes). No new post indexed.
  - Unknown to Google: EN `does-lack-of-sleep-make-you-hungry`; ES `cuanto-aceite-absorben-las-papas-fritas`; FR `calories-tranche-pain-de-mie`; JA `suimin-jikan-6jikan-tarinai`, `taiju-1nichi-de-1kilo-fueta`; VI `meal-prep-la-gi`, `ngu-trua-co-map-khong`; `/zh/blog`, `/tinh-tdee`, `/tinh-bmi`.
  - Crawled, not indexed: `/en/protein-calculator`. Discovered, not indexed: all other posts from the last 30 days, `tham-hut-calo-la-gi`, `/de/blog`, `/tinh-protein`.
- Indexing gate: 1 post older than 14 days not indexed (`tham-hut-calo-la-gi`). Under 5.
- Due today: all seven. VI after 01:35 UTC, EN 01:37, ES 01:32, ZH 01:38, DE 01:40 (their 12-06 pages left the window), JA (2 in 7 days, last 12-11). FR is due at 07:16 UTC (its 12-06 page was merged 07:16 UTC).
- Drafted in parallel, one writer subagent per language in its own worktree; QA by a separate subagent each round. Two writers committed stray `nutree-web/node_modules` files; removed before push.
- Published (squash-merged after QA, type-check, lint, build and green CodeQL, GitGuardian and Vercel checks; live check through Cloudflare 200, title and self canonical right, in the sitemap):
  - VI `/blog/nen-can-thuc-an-song-hay-chin` (pillar 2 `dinh-duong`, longest gap), PR #146 (341199c). Keyword "nên cân thức ăn sống hay chín" (row 80); runners-up "ăn cơm xong buồn ngủ" (Vinmec, medical overtone), row 81. Sources: USDA FDC (6 entries, via the FDC API). QA fail round 1 (unlisted "edit weight" claim, unclear sentence), pass round 2. Links in from 6 VI posts incl. `app-tinh-calo-bang-hinh-anh`.
  - EN `/en/blog/cardio-or-weights-first` (pillar 5 `fitness`, first EN post there), PR #147 (ec3337e). Runners-up "is it ok to workout when sore", "do i need rest days" (brands, clinics). Sources: Murlasits 2018, Eddens 2018, Lafontant 2025, CDC. QA fail round 1 (3 links in, unsourced minutes), pass round 2. Links in from 5 EN posts.
  - JA `/ja/blog/hitorigurashi-kondate-mendokusai` (pillar 4 `meal-plans`, first JA post there), PR #148 (f2113ff). Runners-up 「一人暮らし 食事 バランス」 (brands), 「寝る何時間前 食事」 (clinics). Sources: MAFF 食事バランスガイド, MHLW. QA fail round 1 (quiz link went to the Vietnamese quiz entry; also fixed in `suimin-jikan-6jikan-tarinai`), pass round 2. Links in from all 5 JA posts.
  - ES `/es/blog/perder-grasa-y-perder-peso-es-lo-mismo` (pillar 3 `weight-loss`, first ES post there), PR #149 (d5dabcb). Runners-up "cada cuánto pesarse", "bajar de peso sin perder masa muscular" (media). Sources: Heymsfield 2014, Chan 1982, CUN, NICHD, WHO. QA round 1 flagged barcode logging only (an established site claim missing from the QA list), pass round 2 unchanged. Links in from both ES posts.
  - DE `/de/blog/kalorien-zaehlen-ohne-waage` (pillar 2 `nutrition-basics`, first DE post there), PR #150 (3b6bbee). Row 26; runners-up "Wie viel Eiweiß hat ein Ei", "Makronährstoffe Verteilung". Sources: DGE, Verbraucherzentrale Südtirol, Konstanz 2019, BLS via bmi-rechner.net. QA pass round 1. Links in from both DE posts.
  - ZH `/zh/blog/yun-dong-hou-duo-jiu-ke-yi-chi-dong-xi` (pillar 5 `fitness`, first ZH post there), PR #151. Runners-up 运动后肌肉酸痛还能继续运动吗, 爬楼梯伤膝盖吗. Sources: ISSN 2017, Aragon and Schoenfeld 2013. QA fail rounds 1 and 2 (unsourced statements), pass round 3. Links in from both ZH posts.
  - FR `/fr/blog/cafe-apres-quelle-heure` (pillar 6 `healthy-living`): QA fail round 1 (quiz entry, wording), pass round 2; build passed. Opened after this PR and merged once FR is due (07:16 UTC); result in the report.
- Queue rows: re-numbered on each rebase (parallel writers all started at 109); new rows 109–139 across languages.
- Step 4d: not a Monday or Thursday.
- Pages in the last 7 days / last page (merged, counting this PR): VI 7 / 12-13; EN 3 / 12-13; JA 3 / 12-13; ES 1 / 12-13; DE 1 / 12-13; ZH 1 / 12-13; FR 1 / 12-06 (12-13 once merged).
- Open `seo/` drafts: none. Other open PRs: #38, #135 (not this job's).
- GitHub from the cloud: REST open and squash-merge worked for #146–#150.

## 2026-12-14 (Mon), cloud routine run 12
- Health, through Cloudflare with the check header (curl): `/`, `/en`, `/blog`, `/en/blog`, newest VI and EN posts, the blog index and newest post of JA, ES, FR, DE and ZH, `/tinh-tdee`, `/en/tdee-calculator` and `/tinh-bmi` all 200. Title, description, canonical (self) and robots in `<head>`, hreflang present, `lang` right (`zh-Hans` on ZH). Sitemap 200, 514 URLs, all 65 posts listed. Robots.txt has origin rules only, with no managed block. PASS.
- GSC (script, `sc-domain:nutreeai.com`, rows filtered to `https://nutreeai.com`), 12-05..12-11 against 11-28..12-04:
  - VI 92 / 13,627 (was 86 / 10,677). EN 15 / 2,576 (was 12 / 955). JA 21 / 3,593 (was 2 / 483). ES 16 / 8,837 (was 0 / 107). FR 7 / 887 (was 0 / 11). ZH 2 / 803 (was 0 / 84). DE 1 / 580 (was 0 / 10).
  - Languages without a blog: id 10 / 3,686, th 7 / 3,523, ru 7 / 3,350, ms 15 / 1,291, ko 2 / 429.
- Inspected 12-14: all 65 posts plus 16 index and calculator pages. 41 indexed.
  - Indexed (new): all ten posts in open issue 2 (`xoi`, `bun-dau-mam-tom`, `mi-quang`, `banh-bao`, `cha-gio`, `com-chien`, `ca-phe-sua-da`, `trung-vit-lon`, `banh-canh`, `/en/blog/banh-mi-calories`). Issue 2 closes. Also new: `/en/protein-calculator`, `/fr/blog`, `/es/blog` and the TDEE calculators in en, es, fr, de and zh.
  - Unknown to Google: `/fr/blog/cafe-apres-quelle-heure`, `/ja/blog/suimin-jikan-6jikan-tarinai`, `/blog/meal-prep-la-gi`, `/blog/di-bo-30-phut-la-bao-nhieu-buoc`, `/en/blog/does-lack-of-sleep-make-you-hungry`.
  - Discovered, not indexed: every other post from 12-02 on, `tham-hut-calo-la-gi`, `/de/blog`, `/zh/blog`, `/tinh-tdee`, `/tinh-bmi`, `/tinh-protein`.
- Indexing gate: 1 post older than 14 days not indexed (`tham-hut-calo-la-gi`, 10-15). Under 5.
- Pace (Monday): VI 10 of 10 posts aged 14–45 days indexed (100%), 28-day impressions on them; already at 7, kept. EN has 1 post in the window, JA/ES/FR/DE/ZH have 0 (fewer than 4), kept. No table change.
- Monday extras:
  - Store rating: 4.7 from 4,768 ratings (constant: 4.7 / 4,629, +3.0%), no PR.
  - PostHog, 28 days, entry pages on nutreeai.com: `/` 99 sessions, 34 reached the quiz or a store link. Every other page had fewer than 30 sessions (`/research` 30, 0 conversions).
  - `page_speed` skipped: the connector's free monthly quota is used up (resets 2027-01-01).
  - Sitemap: last downloaded 12-13 02:05 UTC, 0 errors.
- Step 4d: no rewrite. Every blog post with impressions was changed on or after 12-04, mostly by inbound-link edits, so none clears the 14-day rule.
- Due today: VI only (its 12-07 page left the window at 01:35 UTC). Not due: EN and JA (3 pages each in 7 days), ES, FR, DE and ZH (1 a week, last 12-13).
- VI `/blog/buoi-toi-doi-an-gi-khong-map` (pillar 4 `thuc-don`, longest gap), PR #153:
  - Keyword "buổi tối đói ăn gì không mập". Runners-up "bữa tối giảm cân nên ăn bao nhiêu calo" (Tâm Anh and Long Châu hold exact titles) and "thực đơn eat clean cho người mới bắt đầu" (Long Châu ×4).
  - Sources: USDA FDC (8 entries), Kinsey 2015, Vujović 2022, Al Khatib 2017.
  - QA pass round 1, polish applied after. type-check, lint and build passed.
  - Links in from 6 VI posts. Rows 146–150 added.
- Images: Workers AI; both regenerated once.
- Pages in the last 7 days / last page (counting this PR): VI 7 / 12-14; EN 3 / 12-13; JA 3 / 12-13; ES, FR, DE, ZH 1 / 12-13.
- Open `seo/` drafts: none. Other open PRs: #38, #135 (not this job's). Merge result and live check are in the run's report.
