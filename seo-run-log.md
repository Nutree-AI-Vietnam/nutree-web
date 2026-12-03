# SEO run log

The daily SEO job's memory (see `docs/seo/daily-job-cloud.md`). One entry per run, newest at the bottom. Each entry stays under 35 lines and has one line per language: pages published in the last 7 days and the date of the last one. Entries before 2026-12-03 were copied from the job's log on Alex's computer.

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
