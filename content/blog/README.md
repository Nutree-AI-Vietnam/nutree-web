# Nutree blog posts

Each `.mdx` file in this folder is one article, published at `https://nutreeai.com/blog/<file-name>`.
There is nothing else to register: the post list, category pages, related posts, `sitemap.xml` and the
RSS feed (`/blog/feed.xml`) all pick up new files on the next build.

`macro-la-gi.mdx` is a complete example that follows every rule below.

The blog has a separate English edition (see [English posts](#english-posts)) and a Japanese one (see [Japanese posts](#japanese-posts)), and Spanish, French, German and Chinese ones (see
[Spanish, French, German and Chinese posts](#spanish-french-german-and-chinese-posts)). Everything below applies
to every language unless that section says otherwise.

## Adding a post

In a fresh checkout, run `npm ci` first: the build and the image scripts need it.

1. Check what already exists: `grep -h '^title:' content/blog/*.mdx`. If a post already targets the
   same search question, improve that post and set `updated` to today instead of writing a second one.
2. Create `content/blog/<slug>.mdx` from the template below.
3. Make its pictures: a cover and 1–2 images in the body (see [Images](#images)).
4. Run `npm run build`. The build checks every post and fails with a plain-language list of problems,
   naming the file. Fix them and build again.
5. Commit the `.mdx` file, `public/blog/<slug>/`, `content/blog/images/<slug>/` and any new object
   recipe with its `.svg`. Nothing else needs to change.

## File name = URL

- Lowercase `a-z`, `0-9` and single hyphens, no Vietnamese accents, at most 90 characters:
  `pho-bo-bao-nhieu-calo.mdx` → `/blog/pho-bo-bao-nhieu-calo`.
- Use the post's main search phrase without accents.
- `trang`, `chu-de` and `feed` are reserved by blog routes.
- Never rename a published post: the URL changes, old links break and search rankings reset.

## Frontmatter

Every post starts with this block:

```mdx
---
title: "Phở bò bao nhiêu calo? Cách ăn phở khi đang giảm cân"
description: "Calo và macro của các loại phở bò, phần nào nhiều calo nhất và cách gọi phở phù hợp khi đang giảm cân."
date: 2026-10-13
category: calo-mon-viet
tags: ["phở bò", "calo", "giảm cân"]
image: /blog/pho-bo-bao-nhieu-calo/pho-bo-tai-chin.jpg
imageAlt: "Tô phở bò tái chín trong bát thuỷ tinh, bên cạnh đĩa rau thơm, giá đỗ và chanh"
---
```

| Field | Required | Rules |
| --- | --- | --- |
| `title` | yes | Up to 120 characters; aim for 50–65 so Google shows it whole. It is the page's H1, and search results show it as "title \| Nutree". |
| `description` | yes | Up to 300 characters; aim for 120–160. Used as the search snippet and shown under the title. |
| `date` | yes | Publish date as `YYYY-MM-DD`: today (Vietnam time) or earlier. A future date fails the build. |
| `updated` | no | Date of the last meaningful revision, `YYYY-MM-DD`, not earlier than `date`. Small fixes such as an added link don't need it. |
| `category` | yes | One slug from the table below. |
| `tags` | no | 3–6 short Vietnamese phrases, e.g. `["phở", "calo"]`. |
| `image` | yes | The 16:9 cover, saved as `public/blog/<slug>/<name>.jpg` and written as `/blog/<slug>/<name>.jpg`. See [Images](#images). |
| `imageAlt` | yes | What the cover shows, in Vietnamese, under 150 characters. Wrap it in double quotes. |
| `draft` | no | `true` keeps the post off the live site; it still shows in `npm run dev`. A draft may skip the cover. |

- Wrap `title`, `description` and `imageAlt` in double quotes. For quotation marks inside them, use “ ” instead of `"`.
- No other fields are accepted. The byline is always "Đội ngũ Nutree", so there is no author field.

### Categories

| `category` | Shown as | Use for |
| --- | --- | --- |
| `calo-mon-viet` | Calo món Việt | Calories and nutrition of specific Vietnamese dishes and drinks |
| `giam-can-tang-co` | Giảm cân & tăng cơ | Calorie deficit, fat loss, muscle gain, keeping weight off |
| `dinh-duong` | Dinh dưỡng & đếm calo | Basics: calories, macros, TDEE, how to track meals |
| `thuc-don` | Thực đơn & ăn lành mạnh | Meal plans, breakfast ideas, meal prep, healthy swaps |
| `ung-dung-ai` | App & công nghệ AI | Calorie-counting apps, AI food recognition, tracking tools |
| `van-dong` | Vận động & tập luyện | Walking, strength training, cardio, everyday movement |
| `song-khoe` | Giấc ngủ, stress & thói quen | Sleep, stress, hydration, daily habits |

Pick the closest category. Adding a category is a code change in `src/lib/blog-categories.ts`, not part of
writing a post.

## Writing the body

- Don't repeat the title as `# Heading`: the page already shows it. Sections start at `##`, subsections at `###`.
- Open with 2–3 sentences that directly answer the search question; Google often quotes this paragraph.
- Three or more `##` sections get an automatic table of contents.
- Available Markdown: paragraphs, **bold**, *italic*, lists, links, `>` quotes, tables, footnotes (`[^1]`),
  `---` dividers and captioned images (see [Images](#images)).
- Write in Vietnamese with full diacritics. Use Vietnamese number format (`2.000 kcal`, `0,8 g/kg`) and an
  en dash for ranges (`45–65%`).

### MDX syntax the build rejects

MDX treats some characters as code. The build reports these, but avoiding them saves a round trip:

| Don't write | Write instead |
| --- | --- |
| `< 10%`, `<5 g` | `dưới 10%`, `nhỏ hơn 5 g` (or escape it as `\<`) |
| `{` or `}` | Leave them out, or escape them as `\{` and `\}` |
| `<!-- comment -->` | Delete it |
| HTML such as `<br>`, `<div>`, `<b>` | Plain Markdown |
| `<https://example.com>` | `[link text](https://example.com)` |
| `# Heading` | `## Heading` |
| Any other component | Only `<Callout>`, `<AppCta />` and `<DishCalorieBuilder />` exist |

These rules don't apply inside `inline code` or fenced code blocks. For readability, prefer "trên" and
"dưới" over `>` and `<` in prose anyway.

## Components

### Callout: a highlighted box

```mdx
<Callout type="tip" title="Gọi phở khi đang giảm cân">
Xin thêm rau và giá, chọn thịt nạc và bớt nước béo.
</Callout>
```

- `type`: `tip` (labelled "Mẹo", the default), `note` ("Lưu ý") or `warning` ("Cảnh báo", for safety points
  such as "hỏi bác sĩ trước khi...").
- `title` is optional and replaces the label.
- Put the opening and closing tags on their own lines, with Markdown between them.
- Attribute values are plain text in double quotes, never `{...}`.

### AppCta: the Nutree app box

```mdx
<AppCta />
```

- At most once per post, on its own line with a blank line above and below.
- Place it mid-article, after the section about tracking or eating where the app is relevant. Every post
  page already ends with a call-to-action section, so don't put it at the very end.

### DishCalorieBuilder: interactive portion & topping estimator

Use this on **food-calorie posts** (Pillar 1, in any blog language) right after the opening answer so readers
can adjust portion size (`0.75×`, `1×`, `1.3×`) and toggle parts/toppings for a live calorie and macro estimate.

```mdx
<DishCalorieBuilder
  dish="cơm tấm"
  base="200 g cơm trắng nấu chín"
  baseKcal="260"
  baseMacros="5.4,56.4,0.6"
  items="Sườn nướng (100 g)|209|25.6,0,11.1|1; Trứng ốp la (1 quả, 50 g)|98|6.8,0.4,7.4|1; Mỡ hành (5 g chất béo)|45|0,0,5|1"
  note="Ước tính theo số liệu USDA FoodData Central và FAO nêu trong bài."
/>
```

- All attribute values **must** be plain double-quoted strings (never `{...}`, which the MDX validator rejects).
- `dish` (required): short dish name in the post's language.
- `base` (required): description of the base serving scaled by the Small/Medium/Large buttons.
- `baseKcal` (required): integer kcal string for the base serving.
- `baseMacros` (optional): `"protein,carbs,fat"` in grams (e.g. `"5.4,56.4,0.6"`). Omit when the post has no per-ingredient macro source.
- `items` (required): semicolon-separated entries in the form `"Label|kcal|protein,carbs,fat|defaultOn"`. Leave the macro slot empty (`"Thịt bò nạc (100 g)|118||1"`) if only kcal is sourced; `defaultOn` is `1` (selected by default) or `0` (off by default).
- `note` (optional): one-line source/estimate disclaimer matching the post's language.
- **Sourcing rule:** every calorie and macro number in `<DishCalorieBuilder />` must match a sourced figure already cited in the post — never invent topping calories.

## Links

- Link to related posts as `[macro là gì](/blog/macro-la-gi)`. The build fails if no published post has
  that slug, so only link to posts that exist. 2–4 internal links per post help readers and SEO.
- Category pages (`/blog/chu-de/<category>`) only exist once that category has a published post.
- External links open in a new tab automatically. Link primary sources: WHO, FAO, Viện Dinh dưỡng Quốc
  gia, Bộ Y tế, national dietary guidelines and peer-reviewed studies (link the DOI or PubMed page).
  Don't link to other calorie-counting apps.

## Images

Every published post has a cover and usually 1–2 pictures in the body; the build fails without a cover.
The cover heads the post and shows on post cards, share cards, Google Discover and image search. Body
pictures break up long sections and show the food the text is about.

Since 21 Oct 2026 every new picture is a photorealistic food photo made with Cloudflare Workers AI
(Flux; see [AI food photos](#ai-food-photos)) and turned into the published JPEG with
`npm run blog:image`. Don't download pictures from other websites or stock sites, and don't use any
other image-generation service.
Pictures published before then keep their frosted-glass look (see
[Older pictures: frosted glass](#older-pictures-frosted-glass)).

### The look

A photorealistic food photo, matching the food photos on Nutree's Facebook and Instagram posts: one
true-to-life Vietnamese portion as sold or cooked at home, on a plain warm cream tabletop, shot from
about 45 degrees in soft daylight from the left, with a shallow depth of field. Appetising but honest:
no styling props, and no people, hands, text, letters, labels, logos or brand packaging. Each picture
shows the dish or foods its section talks about, recognisably.

### AI food photos

1. Photos are generated by calling Cloudflare Workers AI (Flux) directly. Account id and API token live
   only in the "Nutree" cloud environment as `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN` (token
   needs Workers AI Edit); never ask for, print or store them. Model:
   `@cf/black-forest-labs/flux-1-schnell`.
2. Prefer the repo helper (it calls Workers AI, then crops/compresses):

   ```bash
   npm run blog:ai-image -- \
     --subject "<subject>" \
     --out /blog/<slug>/<name>.jpg \
     --aspect 16:9 \
     --width 1600
   ```

   Use `--aspect 16:9` for covers and `3:2` (or `4:3`) for a body picture. Or call the API yourself:

   ```bash
   curl -sS -X POST \
     "https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/ai/run/@cf/black-forest-labs/flux-1-schnell" \
     -H "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
     -H "Content-Type: application/json" \
     -d "{\"prompt\":\"<prompt>\",\"steps\":8}"
   ```

   The JSON answer has the JPEG as base64 in `result.image`. Decode it, then run `blog:image` (below).
   The prompt is always (do not invent a different house style):

   ```text
   Photorealistic food photograph for a Vietnamese nutrition brand. <subject> Shot at a 45-degree angle on a plain warm cream tabletop, soft natural daylight from the left, shallow depth of field, true-to-life single portion as sold in Vietnam, appetizing but honest, no styling props. No people, no hands, no text, no letters, no labels, no logos, no brand packaging, no watermark.
   ```

   `<subject>` names the dish or foods in English, concretely: what is in it and what it sits on, for
   example "One bowl of phở bò tái: flat rice noodles, rare beef slices, clear broth, spring onion and
   herbs, in a white ceramic bowl."
3. Open the JPEG. If it shows people, hands, text, letters, logos or packaging, or doesn't look like the
   dish, generate it once more with a sharper subject; if that fails too, make that picture the older
   way (below) and say so. Do the same on 401/403 (bad token), 429, or other API errors.
4. If you used `curl` instead of `blog:ai-image`, still run `blog:image` to crop/compress and attach the
   AI metadata flag:

   ```bash
   npm run blog:image -- --input /tmp/<name>.jpg --out /blog/<slug>/<name>.jpg --width 1600 --ai
   ```

   Add `--aspect 3:2` for a body picture made in that shape. The tool prints the frontmatter or Markdown
   to paste into the post. Commit only the JPEG in `public/blog/<slug>/`, not the raw API file.
5. The photos are AI-made. Never say or suggest, in the text, alt text or captions, that one shows a
   real shop's dish or a real person's meal.

### Older pictures: frosted glass

Posts published before 21 Oct 2026 show food in glossy, see-through mint-green glass bowls, plates and
glasses on a soft white studio background, drawn as objects and composed into scenes. Use the parts
below only to touch up those pictures, or for a new picture when Workers AI can't be reached.
A photo or render that Nutree owns can still be used as an object in a scene (see
[Composing a picture](#composing-a-picture)).

#### Ready-made objects

Objects are single vessels of food, drawn once and reused. They are in `content/blog/images/_objects/`:

| Object | Shows |
| --- | --- |
| `bowl-avocado-nuts` | Almonds and macadamias with two avocado halves |
| `bowl-chicken-egg` | Salad greens with grilled chicken, boiled egg halves and cherry tomatoes |
| `bowl-eggs` | Whole eggs |
| `bowl-nuoc-mam` | Nước mắm with sliced chilli and garlic |
| `bowl-rice` | White rice |
| `bowl-tofu-edamame` | Edamame with fried tofu, sesame and spring onion |
| `glass-milk` | A glass of milk |
| `plate-com-tam` | Cơm tấm: broken rice, mỡ hành, grilled pork chop, fried egg, cucumber, tomato and đồ chua |
| `plate-salmon` | Baked salmon on salad leaves with lemon and cherry tomatoes |

Reuse these whenever they fit. Add a row here for every new object.

#### Drawing a new object

1. Copy the closest recipe in `scripts/blog-art/objects/` to `<vessel>-<food>.mjs`, e.g. `bowl-pho.mjs`.
   A recipe exports `vessel` (`BOWL`, `PLATE` or `CUP` from `../kit.mjs`), a one-line English
   `description` and `draw()`, which returns the SVG of the food inside the glass.
2. Build the food from the helpers in `scripts/blog-art/food.mjs`: rice and other heaps, leaves, chicken,
   salmon, pork chop, eggs, tofu, tomato, cucumber, lemon, avocado, nuts, edamame, pickles, sesame and
   spring onion. `kit.mjs` places things in 3D (`frame`, `heap`, `inOrder`) and shades them. When a food
   is missing, add a helper to `food.mjs` rather than drawing it inline.
3. Run `npm run blog:objects -- <name>`. It saves `content/blog/images/_objects/<name>.svg` and prints the
   path of a preview PNG. Open the preview and check that the food is recognisable and sits inside the
   glass; redraw until it does.

Objects have no background: the glass template draws only the vessel and its contents, and
`blog:image` adds the background and shadows when it composes the picture.

#### Composing a picture

A scene places 1–4 objects on the background. Save it as `content/blog/images/<slug>/<name>.json`,
named like the picture it makes:

```json
{
  "objects": [
    { "src": "../_objects/glass-milk.svg", "x": 0.5, "bottom": 0.56, "height": 0.4 },
    { "src": "../_objects/bowl-eggs.svg", "x": 0.22, "bottom": 0.7, "height": 0.36 },
    { "src": "../_objects/bowl-tofu-edamame.svg", "x": 0.78, "bottom": 0.7, "height": 0.36 },
    { "src": "../_objects/plate-salmon.svg", "x": 0.5, "bottom": 0.95, "width": 0.46 }
  ]
}
```

- `x` is the object's centre and `bottom` the line it stands on, as fractions of the picture's width and
  height measured from the left and top edges. Size it with `height` (fraction of the picture's height)
  or `width` (fraction of its width).
- List objects back to front. Objects further back stand higher (smaller `bottom`): tall glasses and
  bowls go behind, low plates in front, so nothing looks stacked on something else.
- `src` can also be a `.png`, `.jpg` or `.webp` photo on a white background; the white is removed.

Render it, then open the JPEG and check it before using it:

```bash
npm run blog:image -- --input content/blog/images/<slug>/<name>.json --out /blog/<slug>/<name>.jpg --width 1600 --ai
```

- The cover must be 16:9, the default. Body pictures may also use `--aspect 3:2` or `--aspect 4:3`.
- `--ai` labels the file as AI-made in its IPTC metadata, which Google reads. Always pass it.
- The tool prints the frontmatter or Markdown to paste into the post.

### File names, alt text and captions

- Name files after what they show, in Vietnamese without accents: `com-tam-du-ba-nhom-macro.jpg`, not
  `cover.jpg` or `image-1.jpg`. Google reads the file name.
- Alt text describes the picture for people who can't see it and for image search: name the foods, in
  Vietnamese, under 150 characters. Don't start with "Hình ảnh" or "Ảnh". Write "quả bơ" for avocado,
  since "bơ" alone means butter.
- Put each body picture on its own line, with a blank line above and below, right after the paragraph it
  illustrates and outside lists, tables and callouts. The text in quotes is the caption, a sentence
  shown under the picture:

```mdx
![Đĩa cơm tấm với sườn nướng, trứng ốp la và mỡ hành](/blog/<slug>/com-tam-du-ba-nhom-macro.jpg "Một đĩa cơm tấm có đủ ba nhóm macro.")
```

- Captions follow the health content rules like any other sentence: no numbers without a source.

The build checks that every picture is in `public/blog/<slug>/` with a lowercase hyphenated name, is a
JPEG, PNG or WebP under 400 KB, and has alt text; that the cover is 16:9 and at least 736 px wide
(the article header shows it at 736 px); and that each body picture is at least 1200 px wide, has a
caption and appears once.

## Health content rules

People act on these articles, and Google holds health content to its strictest quality bar. Every post must:

- **Cite every number.** Calories, grams, percentages and risks each need an inline link to their source,
  and the post ends with a `## Nguồn tham khảo` list. For a dish's calories, name the database (for
  example Bảng thành phần thực phẩm Việt Nam or USDA FoodData Central), give the serving size, and say
  that values vary by recipe and portion.
- **Invent nothing.** No made-up statistics, studies, quotes, experts, doctors, reviewers, testimonials,
  user counts or rankings. Don't say a doctor or dietitian wrote or reviewed the post.
- **Make no medical promises.** No "chữa khỏi", "đảm bảo", or "giảm X kg trong Y ngày". For illness,
  pregnancy, eating disorders or medication, tell readers to ask a doctor.
- **Avoid extreme advice.** Don't recommend very-low-calorie diets, skipping meals, diet pills or
  supplements, or fasting for people at risk.
- **Describe Nutree accurately.** It estimates calories and macros from a food photo, a barcode scan or a
  typed dish name, adjusts targets automatically as you progress, and suggests meals. Don't claim it is
  free, 100% accurate or a medical tool. Don't cite user numbers, ratings or store rankings. Don't call
  the plan quiz free or say how long it takes.

A disclaimer telling readers to consult a professional is added to every post automatically; don't add
your own.

## SEO checklist

- One main search phrase per post: what people actually type into Google, e.g. "phở bò bao nhiêu calo".
- Put that phrase near the start of the title, in the description, in the first paragraph and in at least
  one `##` heading. Use it, without accents, as the file name.
- Use question-style headings, the way people search. A closing `## Câu hỏi thường gặp` section with
  `###` questions works well.
- Put numbers in tables (calories per dish, comparisons).
- Write as long as the topic needs, usually 1.000–2.000 words. Don't stuff keywords.
- Show the dish or food the post is about in the cover, and use the main search phrase, without accents,
  in the cover's file name and naturally in its alt text. Pictures bring visits from Google Images and
  Discover.

## English posts

Like vinamilk.com.vn (`/blogs` and `/en/blogs`), each language is its own blog with its own URLs, so
search engines index and rank each language separately:

| | Vietnamese | English |
| --- | --- | --- |
| File | `content/blog/<slug>.mdx` | `content/blog/en/<slug>.mdx` |
| Post URL | `/blog/<slug>` | `/en/blog/<slug>` |
| Category page | `/blog/chu-de/<category>` | `/en/blog/topic/<category>` |
| Feed | `/blog/feed.xml` | `/en/blog/feed.xml` |
| Reserved slugs | `trang`, `chu-de`, `feed` | `page`, `topic`, `feed` |

- **Audience:** international English searchers. Write about global foods, nutrition basics, weight
  loss, meal plans and calorie-tracking apps — not Vietnamese dishes, Vietnamese brands or
  Vietnam-only habits. The Vietnamese blog covers món Việt; the English blog does not.
- **Slug:** the English search phrase, e.g. `chicken-breast-calories`. Don't reuse a Vietnamese slug
  and don't invent English slugs for Vietnamese dishes.
- **Write for English searchers.** Pick the phrase English speakers type worldwide (check the live
  Google results first, as for any page) and put it at the start of the title. English number format:
  `2,000 kcal`, `0.8 g/kg`. Prefer everyday international foods and topics (chicken breast, avocado,
  oatmeal, calorie deficit, TDEE, AI calorie tracking).
- **Do not publish new posts in `vietnamese-food-calories`.** That category stays for the existing
  `/en/blog/pho-calories` and `/en/blog/banh-mi-calories` pages only. New English posts use the
  international categories below.
- **Categories** use the English slugs:

  | `category` | Shown as | Same topic as | New EN posts |
  | --- | --- | --- | --- |
  | `vietnamese-food-calories` | Vietnamese food calories | `calo-mon-viet` | No — legacy only |
  | `weight-loss-muscle-gain` | Weight loss & muscle gain | `giam-can-tang-co` | Yes |
  | `nutrition-basics` | Nutrition & calorie counting | `dinh-duong` | Yes |
  | `meal-plans` | Meal plans & healthy eating | `thuc-don` | Yes |
  | `ai-calorie-tracking` | Apps & AI | `ung-dung-ai` | Yes |
  | `fitness` | Exercise & movement | `van-dong` | Yes |
  | `healthy-living` | Sleep, stress & habits | `song-khoe` | Yes |

- **Not translations of Vietnamese dish posts.** English pages are written for English keywords.
  `translationOf` is allowed only when the same international topic truly exists in both languages
  (e.g. a TDEE explainer). Never use it to ship English versions of món Việt calorie pages.
- **Pictures:** keep English-only posts' pictures in `public/en/blog/<slug>/`. A true translation of
  an international topic may reuse its original's pictures with English alt text and captions.
- **Links:** link English posts as `/en/blog/<slug>`. Prefer linking within the English blog. A link
  to a Vietnamese post is allowed only when useful, and must say "(in Vietnamese)".
- **Sources:** the same health content rules apply. Prefer English-language sources. When a source is
  only in Vietnamese, say "(in Vietnamese)" after the link. Name sections `## Frequently asked
  questions` and `## References`.
- **Components:** `<Callout>` and `<AppCta />` work the same; their labels switch to English
  automatically, as do the byline, dates, disclaimer and table of contents.

`content/blog/en/pho-calories.mdx` and `banh-mi-calories.mdx` are legacy Vietnamese-dish pages.
New English posts follow the international rules above, not those dish templates.

## Japanese posts

The Japanese blog is a third blog, at `/ja/blog`, for people searching Google in Japan:

| | Japanese |
| --- | --- |
| File | `content/blog/ja/<slug>.mdx` |
| Post URL | `/ja/blog/<slug>` |
| Category page | `/ja/blog/topic/<category>` |
| Feed | `/ja/blog/feed.xml` |
| Reserved slugs | `page`, `topic`, `feed` |

- **Write natively.** Write for Japanese readers in です・ます調, from Japanese searches; do not translate
  an English or Vietnamese post. Check the live Japanese Google results first, as for any page. The slug
  is the romanised search phrase (`onigiri-calorie`), since file names are ASCII.
- **Categories** use these slugs: `food-calories`, `weight-loss`, `nutrition-basics`, `meal-plans`,
  `ai-calorie-tracking`, `fitness`, `healthy-living`. None is paired by hreflang with a Vietnamese or English category.
- **hreflang.** A Japanese post is alone unless the same topic really exists in another language. Then add
  `translationOf: "en:<slug>"` (or `vi:<slug>`) to one of the two posts; the language prefix is required
  for Japanese. Posts linked through a third language are paired automatically. The `/ja/blog` index
  pairs with `/blog` and `/en/blog`.
- **Numbers.** Cite the official sources: the MEXT food composition database
  ([日本食品標準成分表（八訂）増補2023年](https://www.mext.go.jp/a_menu/syokuhinseibun/mext_00001.html), the
  data files are Excel) for foods, and the MHLW [日本人の食事摂取基準（2025年版）](https://www.mhlw.go.jp/stf/newpage_44138.html)
  for reference intakes. Name the food number, and say which amounts are your own assumptions.
- **Format.** Japanese number format needs no thousands rule (`2,000 kcal`); ranges use `〜`; never `~`
  (MDX reads `~~` as strikethrough). Reading time counts characters (500 a minute), and `wordCount` is
  left out of the structured data.
- **Sections:** `## よくある質問` for questions and `## 参考資料` for sources. `<Callout>` labels, the byline,
  dates, disclaimer and the table of contents switch to Japanese automatically.
- **Pictures:** in `public/ja/blog/<slug>/`, written as `/ja/blog/<slug>/<name>.jpg`; `npm run blog:image`
  accepts that path. Link Japanese posts as `/ja/blog/<slug>`.

## Spanish, French, German and Chinese posts

Four more blogs sit at `/es/blog`, `/fr/blog`, `/de/blog` and `/zh/blog`, built like the Japanese one. They
start with no posts: drop the first `.mdx` file into the folder and the blog switches on with the next build.

| | Spanish | French | German | Chinese (Simplified) |
| --- | --- | --- | --- | --- |
| File | `content/blog/es/<slug>.mdx` | `content/blog/fr/<slug>.mdx` | `content/blog/de/<slug>.mdx` | `content/blog/zh/<slug>.mdx` |
| Post URL | `/es/blog/<slug>` | `/fr/blog/<slug>` | `/de/blog/<slug>` | `/zh/blog/<slug>` |
| Category page | `/es/blog/topic/<category>` | `/fr/blog/topic/<category>` | `/de/blog/topic/<category>` | `/zh/blog/topic/<category>` |
| Feed | `/es/blog/feed.xml` | `/fr/blog/feed.xml` | `/de/blog/feed.xml` | `/zh/blog/feed.xml` |
| Reserved slugs | `page`, `topic`, `feed` | same | same | same |

- **Empty until the first post.** While a language has no published post its index is `noindex`, it is not in the
  sitemap, no other blog lists it in hreflang, and the header, footer, language picker and home page do not link
  to it (`/es`, `/fr`, `/de` and `/zh` keep linking to the English blog). The first published post removes all of
  that by itself; nothing in the code changes. A post with `draft: true` does not count in production.
- **Write natively.** Write for readers who search in that language, from what they search for; do not translate an
  English or Vietnamese post. Check the live Google results in that country first, as for any page. The slug is the
  romanised or English search phrase in lowercase ASCII (`cuantas-calorias-tiene-una-tortilla`, `calories-baguette`,
  `kalorien-brezel`, `mi-fan-re-liang`); Chinese posts use pinyin or English words, never characters.
- **Categories** use the same slugs as Japanese: `food-calories`, `weight-loss`, `nutrition-basics`,
  `meal-plans`, `ai-calorie-tracking`, `fitness`, `healthy-living`. None is paired by hreflang with another language's category.
- **hreflang.** A post is alone unless the same topic really exists in another language. Then add
  `translationOf: "<language>:<slug>"` (such as `en:pho-calories`) to one of the two posts; the language prefix is
  required. Posts linked through a third language are paired automatically. The index of each blog that has posts
  pairs with the other blogs that have posts.
- **Numbers.** Use the country's own food-composition data where it exists, and name the food: BEDCA (Spain), Ciqual
  from ANSES (France), the Bundeslebensmittelschlüssel (Germany) and the 《中国食物成分表》 (China). For reference
  intakes use the national guidance (for example the Spanish AESAN, the French ANSES, the German DGE and the Chinese
  《中国居民膳食指南》). Say which amounts are your own assumptions.
- **Format.** Use each language's own number conventions (a decimal comma in Spanish, French and German, a decimal
  point in Chinese); never `~` (MDX reads `~~` as strikethrough). Reading time is words at 200 a minute, except
  Chinese, which counts characters at 400 a minute (and leaves `wordCount` out of the structured data). No prices, no
  "free" (gratis, gratuit, kostenlos, 免费), no "best" and no medical promises.
- **Sections:** name the questions section and the sources section in that language (`## Preguntas frecuentes` and
  `## Fuentes`, `## Questions fréquentes` and `## Sources`, `## Häufige Fragen` and `## Quellen`, `## 常见问题` and
  `## 参考资料`). `<Callout>` labels, the byline, dates, disclaimer and the table of contents switch language
  automatically; the disclaimer links to that language's own `/<code>/research` page.
- **Pictures:** in `public/<code>/blog/<slug>/`, written as `/<code>/blog/<slug>/<name>.jpg`; `npm run blog:image`
  accepts that path. Link posts as `/<code>/blog/<slug>`.

## Preview and publish

- `npm run dev`, then open `http://localhost:3000/blog/<slug>`. Drafts show there with a "Bản nháp" badge.
- `npm run build` validates and compiles every post.
- A post goes live with the next deploy of `main`. The sitemap, RSS feed, category pages and related posts
  update on their own.
