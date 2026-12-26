# Nutree Content Pillars & Writing Playbook

Mandatory strategy and craft guide for every content agent (daily cloud routine `nutree-seo-daily`, Claude Code, Antigravity, Codex, and human writers). Read this alongside `seo-process.md`, `site-context.md`, `seo-roadmap.md`, and `content/blog/README.md` before choosing a topic or drafting any post. The Claude Cloud Routine "Daily SEO" (`nutree-seo-daily`) was retired on 2026-12-25; see `docs/seo/daily-job-cloud.md`.

---

## 1. The 6 Content Pillar Dimensions

Every article added to `seo-roadmap.md` or published in `content/blog/` must be intentionally tagged across these **6 dimensions** so the site builds topical authority, brand differentiation, and conversion — not just isolated calorie lookups.

### Pillar 1 — By Topic Cluster (Chủ đề nội dung)
Each post belongs to a topic cluster anchored to a live Hub or Calculator page:
- **Vietnamese Food Calories (`calo-mon-viet`)** → Hub: `/bang-calo-mon-viet`
- **Meal Plans & Healthy Eating (`thuc-don` / `meal-plans`)** → Hub: `/thuc-don-giam-can` & `/thuc-don-giam-can/[kcal]`
- **Nutrition Basics & Calorie Counting (`dinh-duong` / `nutrition-basics`)** → Hubs: `/tinh-tdee`, `/tinh-macro`, `/tinh-bmr` (and `/<lang>/tdee-calculator`, `/<lang>/macro-calculator`)
- **Fat Loss & Muscle Gain (`giam-can-tang-co` / `weight-loss`)** → Hubs: `/tinh-tham-hut-calo`, `/tinh-protein`, `/tinh-ty-le-mo`
- **AI & Tracking Tools (`ung-dung-ai` / `ai-calorie-tracking`)** → Hubs: `/app-scan-calo`, `/so-sanh` (and `/<lang>/compare`)
- **Movement & Exercise (`van-dong` / `fitness`)** → Hubs: `/tinh-calo-tieu-hao`, `/tinh-nhip-tim`
- **Sleep, Hydration & Daily Habits (`song-khoe` / `healthy-living`)** → Hubs: `/tinh-gio-ngu`, `/tinh-luong-nuoc` (and `/<lang>/sleep-calculator`, `/<lang>/water-intake-calculator`)

### Pillar 2 — By Brand Positioning (Định vị thương hiệu: *Eat With Science*)
Nutree is **not** a generic manual calorie counter. Every post must reinforce Nutree's positioning without hype:
- **Evidence-first & honest:** Cite primary databases (USDA, Viện Dinh dưỡng Quốc gia, MEXT, BEDCA, Ciqual, BLS, WHO, AASM, NASEM) and clearly separate official figures from serving assumptions.
- **Weekly Calorie Budget (USP):** Emphasize flexible weekly energy balance (e.g., handling weekend meals or eating out without guilt) rather than rigid perfection every single day.
- **Real-world practicality:** Advice must fit real local eating habits (eating out at cơm phần shops in Vietnam, konbini in Japan, everyday bakery/home meals in EU/LatAm) — never unrealistic bodybuilder chicken-and-broccoli clichés.

### Pillar 3 — By Business Goal (Mục tiêu thương hiệu)
Rotate posts across three business goals:
- **Traffic & Discovery:** High-search-volume food calories, sleep/TDEE/water questions, and comparison queries (`A vs B`).
- **Trust & Authority (Link Magnets):** Sourced reference tables, calculators, myth-busting with peer-reviewed studies.
- **Conversion (App / Quiz):** Practical guides showing how to track real meals faster, competitor alternatives (`/so-sanh/*`, `/<lang>/compare/*`), and meal-plan workflows leading naturally to `<AppCta />` and the calculators.

### Pillar 4 — By Customer Journey (Hành trình khách hàng)
Do **not** publish only top-of-funnel (TOFU) articles. Maintain a healthy mix:
- **Awareness (TOFU — ~50%):** *"1 chén cơm trắng bao nhiêu calo?"*, *"Chu kỳ giấc ngủ 90 phút là gì?"*, *"What is TDEE?"* — captures search demand and introduces the problem.
- **Consideration (MOFU — ~35%):** Bridges the gap between knowing the numbers and sticking to a routine — e.g., *"Vì sao đếm calo thủ công hay bỏ cuộc sau 1 tuần?"*, *"Cách ước lượng calo khi ăn quán không có cân"*, *"Ngân sách calo theo tuần là gì?"*, *"Cơm trắng hay khoai lang ít calo hơn?"*.
- **Decision (BOFU — ~15%):** Helps readers pick a tool or plan — e.g., *"App tính calo bằng hình ảnh hoạt động thế nào?"*, *"Thực đơn 1.500 calo từ món Việt"*, competitor comparisons.

### Pillar 5 — By Expertise Level (Lộ trình chuyên môn)
Serve readers as they progress instead of repeating basics:
- **Beginner (Cơ bản):** Core concepts (`TDEE`, `BMR`, `macro`, calorie deficit, everyday dish calories).
- **Intermediate (Trung cấp):** Meal prep, weighing raw vs cooked food, protein targets for fat loss, balancing eating out.
- **Advanced (Nâng cao):** Weight loss plateaus (chững cân), metabolic adaptation, diet breaks, body recomposition, weekly calorie banking.

### Pillar 6 — By Target Audience Persona (Khán giả mục tiêu)
Write concrete articles for specific high-intent personas (especially in Vietnamese and English) instead of generic "everyone" prose:
1. **Busy Office Workers (Dân văn phòng ăn quán / đặt app):** Little time to cook, eats lunch outside, struggles with hidden oil/sauces and afternoon drinks.
2. **Family-Meal Eaters (Ăn chung mâm cơm gia đình):** Cannot cook separate diet food; needs practical portion rules for shared rice, soup, and braised dishes.
3. **Gym & Fat-Loss Beginners (Người tập gym / giảm mỡ giữ cơ):** Needs clear protein targets, macro splits, and workout-day vs rest-day guidance.
4. **International Calculator Users (EN/ES/JA/DE/FR/ZH):** Arrives via Sleep, TDEE, BMI, or Protein calculators and needs native, locally grounded follow-up guides.

---

## 2. Weekly Rotation & Anti-Imbalance Rules (For Daily Agents)

When picking or refilling rows in `seo-roadmap.md`:
1. **Never publish more than 2 food-calorie posts in a row** in the same language. Alternate with MOFU, Persona, Habit/Sleep/Water, or Comparison (`A vs B`) posts.
2. **Every 5 posts in Vietnamese must include at least:**
   - 1 **Persona-specific** post (office worker, family meals, or gym beginner)
   - 1 **MOFU / Brand-USP** post (weekly budget, tracking friction, eating out, or `A vs B` comparison)
   - 1 **Non-food-calorie cluster** post (`van-dong`, `song-khoe`, `thuc-don`, `giam-can-tang-co`, or `ung-dung-ai`)
3. **Support striking-distance calculators first:** Check GSC weekly (`node scripts/gsc.mjs` or `node scripts/seo-report.mjs`). Any calculator sitting at average position **4–12 with high impressions** gets priority satellite articles in that language linking directly to it.

---

## 3. Writing Craft: How Every Agent Writes Great Content (Zero AI Slop)

Every article must read like a sharp, trustworthy nutrition editor — **never** like generic LLM filler.

### Opening (First 50–80 words)
- **Answer the search query in sentences 1–2** with the exact sourced figure or takeaway (designed for Google Featured Snippets & AI Overviews).
- **Never open with banned AI throat-clearing:**
  - VI banned openers: *"Trong cuộc sống hiện đại ngày nay..."*, *"Không thể phủ nhận rằng..."*, *"Giảm cân là chủ đề được nhiều người quan tâm..."*, *"Hãy cùng tìm hiểu..."*
  - EN banned openers: *"In today's fast-paced world..."*, *"When it comes to..."*, *"Have you ever wondered..."*, *"Let's dive in..."*

### Body Structure & Readability
- **One idea per paragraph, 2–4 lines max.** Break walls of text with tables, bullet lists, and `<Callout>` boxes.
- **Concrete > Abstract:** Replace vague advice (*"hãy ăn uống cân bằng"*) with specific, realistic swaps (*"dặn quán lấy nửa cơm và thêm rau luộc giúp giảm ~130 kcal mà vẫn đủ no"*).
- **Show the math transparently:** When giving a portion example, show `per-100g value × assumed grams ÷ 100` and state clearly what is an official database figure vs an illustrative assumption.
- **Question-style `##` and `###` headings:** Mirror real Google queries so the post wins long-tail impressions and feeds our automatic `FAQPage` JSON-LD extractor (`extractPostFaqItems` in `src/lib/blog-structured-data.ts`).

### Internal Linking & Conversion Flow
- Every post must include **2–4 contextual internal links** in body text:
  - At least **1 link to the relevant Hub / Calculator** (`/bang-calo-mon-viet`, `/thuc-don-giam-can/[kcal]`, `/tinh-tdee`, `/tinh-gio-ngu`, `/<lang>/sleep-calculator`, `/<lang>/tdee-calculator`, etc.).
  - At least **1–2 links to sibling posts** in the same topic cluster or next step in the customer journey (TOFU → MOFU → Calculator/App).
- Place `<AppCta />` **once**, mid-article, right after a section about tracking friction or planning meals — never dumped at the very bottom.

### Images (Strict Policy — No Cloudflare Workers AI)
- **Never use Cloudflare Workers AI** for blog images.
- Use **free commercial-license stock photography** (Unsplash, Pexels, or Openverse CC0 / CC BY / CC BY-SA) processed via `npm run blog:image` (without `--ai`) to 16:9 cover (1600 px, < 400 KB) and 3:2 / 4:3 body images.
- **Google Images & Google Discover Optimization:**
  - For **Google Discover**: aim for 1 counter-intuitive, evidence-backed story per week (e.g., *"Đi bộ 30 phút đốt ít calo hơn 1 ly trà sữa"*, *"Ăn tối sau 19h có mập không?"*) with a crisp, text-free 16:9 cover (≥ 1200 px) and zero clickbait exaggeration.
  - For **Google Images**: pair major pillar/hub posts with clean, high-contrast summary infographics (`1600×1067`, descriptive lowercase hyphenated filename + rich alt text).

---

## 4. 10-Point Pre-Publish Quality Gate (Writer + QA Agent)

Before opening or merging any post PR, verify all 10 items:
1. **Keyword & CTR Title:** Exact main keyword near the front + concrete number or clear promise; ≤ 60 characters so SERP does not truncate.
2. **Pillar Diversity:** Clearly serves a Topic Cluster, Journey stage (TOFU/MOFU/BOFU), Expertise level, and Persona where applicable.
3. **Answer-First Lead:** First 2–3 sentences directly answer the title's question with zero AI clichés.
4. **100% Sourced Numbers:** Every calorie, gram, percentage, and health threshold has an inline link to a primary source and appears in the final References / `## Nguồn tham khảo` section.
5. **No Policy Violations:** No invented stats, no prices, no "free", no medical promises, no ranking Nutree #1, no links to rival calorie apps.
6. **Scannable Value:** At least 1 Markdown comparison/reference table and 1 actionable `<Callout>` box.
7. **FAQ Section Present:** Ends with the language's standard FAQ heading (`## Câu hỏi thường gặp`, `## Frequently asked questions`, etc.) + 2–4 `###` questions so `FAQPage` JSON-LD is automatically emitted.
8. **Hub & Cluster Links:** 2–4 valid internal links (including at least 1 calculator/hub page) that pass `npm run build`.
9. **Clean Images:** Descriptive lowercase hyphenated filename, natural alt text (< 150 chars), no Cloudflare AI, passes `blog:image` constraints.
10. **Build & Tests Green:** `npm run type-check && npm run lint && npm run build` pass with 0 errors.
