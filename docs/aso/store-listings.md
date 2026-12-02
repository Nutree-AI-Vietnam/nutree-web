# Store listings in seven languages

Draft listing text for App Store Connect and Google Play Console, one block per language the app
ships in. Written on 2026-12-02 from the app's own description and the home page. Nothing here is
live until someone pastes it into the stores.

## Why this matters

The app is available in every storefront checked on 2026-12-02 and runs in seven languages, but
ratings are concentrated in one country: Vietnam 4,629, United States 74, Singapore 30, Japan 25,
Germany 9, France 1, Spain, Mexico, Brazil and India 0. The German storefront showed the English
description, so the listing itself looked untranslated there. The stores rank an app in each
country by the words in that country's listing and by installs and ratings from that country. A
listing with no local-language title, subtitle or keywords is not found by local-language searches.

## How to use it

- **App Store Connect → App Information / Version → Localizations.** Add each language below and
  paste Name, Subtitle, Keywords, Promotional Text and Description. The keyword field is not shown
  to users; do not repeat words already in the name or subtitle (Apple indexes those already).
- **Google Play Console → Store presence → Main store listing → Manage translations.** Paste the
  name as App name (30 characters), Short description (80) and Full description. Play has no
  keyword field; it reads the description.
- **Screenshots.** Translate the caption text on the first three screenshots for each language
  before anything else. They are what a searcher sees next to the title.
- **Apple indexes a second language in some countries.** The United States storefront also reads
  the Spanish (Mexico) keyword field, so filling `es-MX` adds English-search coverage there. Other
  pairs exist; check Apple's localization list before relying on one.
- **Have a native speaker read each block before it goes live.** These were written by Claude, not
  by a translator. Japanese and Chinese above all.

## Rules these drafts follow

Same as `site-context.md` section 7: no price, no "free", no medical promise, no "best", no user
counts. Competitor names stay out of the keyword field (both stores reject them).

**Decided by Alex on 2026-12-02: the app name and the English subtitle do not change.** The name is
`Nutree: Eat With Science` in every language and the English subtitle stays
`#1 Science Based Nutrition App`. Vietnamese and Chinese (Traditional) keep the name and subtitle
already live. Because the name no longer carries "calorie counter", those words are in each
language's keyword field instead. The five new languages use a local-language subtitle.

Character limits: Name 30, Subtitle 30, Keywords 100 (commas, no spaces), Promotional Text 170,
Play short description 80. `scripts/check-store-listings.mjs` checks every block against them.

---

## English (en-US)

- **Name:** `Nutree: Eat With Science`
- **Subtitle:** `#1 Science Based Nutrition App`
- **Keywords:** `calorie,counter,macro,tracker,ai,food,diary,diet,weight,loss,protein,tdee,scan,photo,meal,planner`
- **Promotional text:** `Snap a photo of your meal and Nutree counts the calories and macros. Go over one day and your weekly budget rebalances the days you have left.`
- **Play short description:** `AI calorie counter: snap a meal photo, track macros, keep a weekly budget.`

**Description**

```
Nutree is an AI nutrition assistant. It counts calories and macros from a photo, plans what to eat next, and adjusts your daily targets through the week.

LOG A MEAL IN SECONDS
• Take a photo, scan a barcode, or describe the meal in a sentence
• AI breaks the dish into ingredients and estimates calories, protein, carbs and fat

A WEEKLY BUDGET, NOT A DAILY RESET
• Your target is set for the week
• Eat more one day and the extra is spread over the days left
• Protein stays fixed; carbs and fat move

KNOW WHAT TO EAT NEXT
• Meal suggestions with exact portions and step-by-step recipes
• Suggestions fit what you have left today

TARGETS BUILT FOR YOUR BODY
• TDEE calculated from your details with established formulas
• Cut, bulk or recomp, with macros set per kilogram of body weight

ALSO
• English, Vietnamese, Spanish, French, German, Japanese and Simplified Chinese
• Light and dark themes, metric and imperial units

Calorie and macro figures are AI estimates, not medical advice.
```

## Tiếng Việt (vi)

- **Name:** `Nutree: Eat With Science`
- **Subtitle:** keep the subtitle already live in App Store Connect
- **Keywords:** `đếm calo,tính calo,macro,giảm cân,tăng cơ,giảm mỡ,ăn kiêng,protein,tdee,thực đơn,eat clean,gym`
- **Promotional text:** `Chụp ảnh bữa ăn, Nutree tính calo và macro cho bạn. Hôm nào ăn vượt mức, ngân sách calo tuần tự cân bằng lại cho những ngày còn lại.`
- **Play short description:** `Đếm calo bằng AI: chụp ảnh món ăn, theo dõi macro, ngân sách calo theo tuần.`

**Description**

```
Nutree là trợ lý dinh dưỡng AI. App tính calo và macro từ ảnh chụp, gợi ý bữa ăn tiếp theo và điều chỉnh mục tiêu mỗi ngày theo cả tuần.

GHI BỮA ĂN TRONG VÀI GIÂY
• Chụp ảnh, quét mã vạch hoặc mô tả món ăn bằng một câu
• AI tách món thành từng nguyên liệu và ước tính calo, đạm, tinh bột, chất béo
• Nhận diện món Việt: phở, cơm tấm, bún chả, bánh mì…

NGÂN SÁCH THEO TUẦN, KHÔNG RESET MỖI NGÀY
• Mục tiêu được đặt cho cả tuần
• Hôm nào ăn nhiều hơn, phần dư được chia cho các ngày còn lại
• Đạm giữ nguyên; tinh bột và chất béo điều chỉnh

BIẾT ĂN GÌ TIẾP THEO
• Gợi ý món kèm khẩu phần cụ thể và hướng dẫn nấu từng bước
• Gợi ý vừa với phần calo còn lại trong ngày

MỤC TIÊU THEO CƠ THỂ BẠN
• Tính TDEE từ thông số của bạn bằng công thức khoa học
• Giảm mỡ, tăng cơ hoặc recomp, macro tính theo cân nặng (g/kg)

NGOÀI RA
• 7 ngôn ngữ, giao diện sáng và tối, đơn vị tùy chọn

Con số calo và macro là ước tính của AI, không phải tư vấn y khoa.
```

## Español (es-ES, es-MX)

- **Name:** `Nutree: Eat With Science`
- **Subtitle:** `Macros y plan de comidas IA`
- **Keywords:** `calorías,contador,dieta,adelgazar,perder,peso,proteína,alimentos,diario,tdee,fitness,gimnasio,foto`
- **Promotional text:** `Haz una foto de tu comida y Nutree cuenta las calorías y los macros. Si un día te pasas, tu presupuesto semanal reequilibra los días que quedan.`
- **Play short description:** `Contador de calorías con IA: foto de tu comida, macros y presupuesto semanal.`

**Description**

```
Nutree es un asistente de nutrición con IA. Cuenta calorías y macros a partir de una foto, te sugiere qué comer y ajusta tus objetivos diarios a lo largo de la semana.

REGISTRA UNA COMIDA EN SEGUNDOS
• Haz una foto, escanea un código de barras o describe el plato en una frase
• La IA desglosa los ingredientes y estima calorías, proteína, carbohidratos y grasa

UN PRESUPUESTO SEMANAL, NO UN REINICIO DIARIO
• Tu objetivo se fija para toda la semana
• Si un día comes de más, el exceso se reparte entre los días que quedan
• La proteína se mantiene; los carbohidratos y la grasa se ajustan

SABE QUÉ COMER DESPUÉS
• Sugerencias con porciones exactas y recetas paso a paso
• Encajan con lo que te queda hoy

OBJETIVOS HECHOS PARA TU CUERPO
• TDEE calculado con fórmulas establecidas
• Definición, volumen o recomposición, con macros por kilo de peso

Las cifras de calorías y macros son estimaciones de la IA, no consejo médico.
```

## Français (fr-FR)

- **Name:** `Nutree: Eat With Science`
- **Subtitle:** `Macros et repas guidés par IA`
- **Keywords:** `calories,compteur,régime,maigrir,perte,poids,protéines,aliments,journal,tdee,fitness,photo`
- **Promotional text:** `Prenez votre repas en photo : Nutree compte les calories et les macros. Un écart un jour ? Votre budget de la semaine rééquilibre les jours restants.`
- **Play short description:** `Compteur de calories IA : photo du repas, suivi des macros, budget hebdo.`

**Description**

```
Nutree est un assistant nutrition IA. Il compte les calories et les macros à partir d’une photo, propose quoi manger ensuite et ajuste vos objectifs quotidiens sur la semaine.

NOTEZ UN REPAS EN QUELQUES SECONDES
• Prenez une photo, scannez un code-barres ou décrivez le plat en une phrase
• L’IA détaille les ingrédients et estime calories, protéines, glucides et lipides

UN BUDGET HEBDOMADAIRE, PAS UNE REMISE À ZÉRO CHAQUE JOUR
• Votre objectif est fixé pour la semaine
• Un jour plus chargé ? L’excédent est réparti sur les jours restants
• Les protéines restent fixes ; glucides et lipides s’ajustent

SACHEZ QUOI MANGER ENSUITE
• Des idées de repas avec portions exactes et recettes pas à pas
• Adaptées à ce qu’il vous reste aujourd’hui

DES OBJECTIFS POUR VOTRE CORPS
• TDEE calculé avec des formules établies
• Sèche, prise de masse ou recomposition, macros par kilo de poids

Les chiffres de calories et de macros sont des estimations de l’IA, pas un avis médical.
```

## Deutsch (de-DE)

- **Name:** `Nutree: Eat With Science`
- **Subtitle:** `Makros tracken, Essen planen`
- **Keywords:** `kalorien,kalorienzähler,abnehmen,diät,protein,eiweiß,tagebuch,lebensmittel,tdee,fitness,foto`
- **Promotional text:** `Fotografiere dein Essen und Nutree zählt Kalorien und Makros. Ein Tag über dem Ziel? Dein Wochenbudget gleicht die übrigen Tage aus.`
- **Play short description:** `KI-Kalorienzähler: Mahlzeit fotografieren, Makros tracken, Wochenbudget.`

**Description**

```
Nutree ist ein KI-Ernährungsassistent. Die App zählt Kalorien und Makros aus einem Foto, schlägt die nächste Mahlzeit vor und passt deine Tagesziele über die Woche an.

MAHLZEIT IN SEKUNDEN EINTRAGEN
• Foto machen, Barcode scannen oder das Gericht in einem Satz beschreiben
• Die KI schlüsselt die Zutaten auf und schätzt Kalorien, Protein, Kohlenhydrate und Fett

EIN WOCHENBUDGET STATT TÄGLICHEM NEUSTART
• Dein Ziel gilt für die ganze Woche
• Isst du an einem Tag mehr, verteilt sich das Plus auf die übrigen Tage
• Protein bleibt fest; Kohlenhydrate und Fett bewegen sich

WISSEN, WAS ALS NÄCHSTES AUF DEN TELLER KOMMT
• Vorschläge mit genauen Portionen und Schritt-für-Schritt-Rezepten
• Passend zu dem, was heute noch übrig ist

ZIELE FÜR DEINEN KÖRPER
• TDEE nach etablierten Formeln berechnet
• Diät, Aufbau oder Rekomposition, Makros pro Kilogramm Körpergewicht

Kalorien- und Makrowerte sind KI-Schätzungen und keine medizinische Beratung.
```

## 日本語 (ja)

- **Name:** `Nutree: Eat With Science`
- **Subtitle:** `食事記録・PFC管理・ダイエット`
- **Keywords:** `カロリー,カロリー計算,食事管理,栄養,たんぱく質,筋トレ,減量,体重管理,レコーディング,糖質,脂質,写真,TDEE,増量`
- **Promotional text:** `食事を撮るだけで、Nutreeがカロリーと PFC を計算。食べすぎた日があっても、1週間の予算が残りの日を自動で調整します。`
- **Play short description:** `写真でカロリー計算。PFCを自動で記録し、1週間の予算で目標を調整します。`

**Description**

```
NutreeはAI栄養アシスタントです。写真からカロリーとPFCを計算し、次に食べるものを提案し、1週間を通して毎日の目標を調整します。

数秒で食事を記録
・写真を撮る、バーコードを読み取る、または食事を一文で入力
・AIが食材ごとに分析し、カロリー、たんぱく質、炭水化物、脂質を推定

毎日リセットではなく、1週間の予算
・目標は1週間単位で設定
・食べすぎた日の超過分は、残りの日に配分
・たんぱく質は固定、炭水化物と脂質が動きます

次に何を食べるかがわかる
・正確な分量と手順つきレシピの食事提案
・今日の残りに合わせて提案

あなたの体に合わせた目標
・確立された計算式でTDEEを算出
・減量・増量・リコンプに対応、PFCは体重1kgあたりで設定

カロリーと栄養素の数値はAIによる推定で、医療上の助言ではありません。
```

## 简体中文 (zh-Hans)

- **Name:** `Nutree: Eat With Science`
- **Subtitle:** `饮食记录与宏量营养素追踪`
- **Keywords:** `卡路里,计算,减肥,热量,减脂,增肌,营养,蛋白质,健身,体重,食物,拍照,识别,TDEE,碳水,食谱,瘦身`
- **Promotional text:** `拍下你的这一餐，Nutree 就能计算卡路里和宏量营养素。某天吃多了，每周预算会自动平衡剩下的几天。`
- **Play short description:** `拍照即可计算卡路里，自动追踪宏量营养素，并用每周预算调整每日目标。`

**Description**

```
Nutree 是一款 AI 营养助手。它通过照片计算卡路里和宏量营养素，推荐下一餐吃什么，并在一周内调整你的每日目标。

几秒钟记录一餐
• 拍照、扫描条形码，或用一句话描述这一餐
• AI 拆解每种食材，估算卡路里、蛋白质、碳水和脂肪

按周预算，而不是每天重置
• 目标按整周设定
• 某天吃多了，超出的部分分摊到剩下的几天
• 蛋白质保持不变，碳水和脂肪相应调整

知道接下来吃什么
• 带精确分量和分步食谱的饮食建议
• 正好符合你今天剩余的额度

为你的身体设定目标
• 用成熟的公式计算 TDEE
• 支持减脂、增肌和身体重组，宏量营养素按每公斤体重设定

卡路里和宏量营养素数值为 AI 估算值，不构成医疗建议。
```

---

## Beyond the listing text

Listing text makes the app findable; it does not make it rank. In order of what is in our hands:

1. **Paste and ship these listings** (a day's work, no cost).
2. **Translate the first three screenshots** per language.
3. **Ask for ratings in every country.** The in-app rating prompt after a logged meal reaches users
   wherever they are; a storefront with zero ratings shows none.
4. **Pick two countries, not twenty.** Installs and ratings have to come from inside a country to
   move its ranking. Japan (25 ratings, the highest after English-speaking markets) and one of
   Germany or Spain are the candidates the data supports; the choice is the team's.
5. **Local creators or paid installs in those two.** No amount of site or listing work replaces a
   first few hundred installs from inside the country.
