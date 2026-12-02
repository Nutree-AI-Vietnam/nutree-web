# Store listings in seven languages

Listing text for App Store Connect and Google Play Console, one block per localization.

**State on 2026-12-02:** the App Store fields below are what is saved in App Store Connect for
version 2.14.0, which was in "Prepare for Submission" and had not been sent to review. The Play
short descriptions are drafts; nothing has been entered in Play Console.

The descriptions for Spanish, French, German, Japanese and both Chinese localizations are full
translations of the live English description, including its subscription terms, the Terms and
Privacy links and the fatsecret credit. They were written by Claude and have not been read by a
native speaker.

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
counts. The one exception is the store description, which says the app is free to download right
next to the statement that every feature needs a subscription; that wording is the live English
text and is kept in every translation. Competitor names stay out of the keyword field (both stores reject them).

**Decided by Alex on 2026-12-02: the app name and the English subtitle do not change.** The name is
`Nutree: Eat With Science` in every language and the English subtitle stays
`#1 Science Based Nutrition App`. Vietnamese and Chinese (Traditional) keep the name and subtitle
already live. Because the name no longer carries "calorie counter", those words are in each
language's keyword field instead. The five new languages use a local-language subtitle.

Character limits: Name 30, Subtitle 30, Keywords 100 (commas, no spaces), Promotional Text 170,
Description 4,000, Play short description 80. `scripts/check-store-listings.mjs` checks every block against them.

---

## English (en-US)

- **Name:** `Nutree: Eat With Science`
- **Subtitle:** `#1 Science Based Nutrition App`
- **Keywords:** `calorie,counter,macro,tracker,ai,food,diary,diet,weight,loss,protein,tdee,scan,photo,meal,planner`
- **Promotional text:** `Snap a photo of your meal and Nutree counts the calories and macros. Go over one day and your weekly budget rebalances the days you have left.`
- **What's new:** `Improvements to support your health and help you reach your goals more easily.`
- **Play short description:** `AI calorie counter: snap a meal photo, track macros, keep a weekly budget.`

**Description:** unchanged. It is the text already live in App Store Connect (3,179 characters), which
carries the subscription terms, the Terms and Privacy links and the fatsecret credit. It is the source
the other languages below were translated from. Read it there; it is not copied here.

## Tiếng Việt (vi)

- **Name:** `Nutree: Eat With Science`
- **Subtitle:** `#1 Science Based Nutrition App`
- **Keywords:** `calo,giảm cân,dinh dưỡng,tính calo,đếm calo,macro,protein,quét món ăn,thực đơn,tăng cơ,sức khỏe,gym`
- **Promotional text:** `Chụp ảnh bữa ăn, Nutree tính calo và macro cho bạn. Hôm nào ăn vượt mức, ngân sách calo tuần tự cân bằng lại cho những ngày còn lại.`
- **What's new:** `Cải thiện để hỗ trợ sức khỏe và giúp bạn đạt được mục tiêu dễ dàng hơn.`
- **Play short description:** `Đếm calo bằng AI: chụp ảnh món ăn, theo dõi macro, ngân sách calo theo tuần.`

**Description:** unchanged. It is the Vietnamese text already live in App Store Connect (3,387
characters). Keywords are also the ones already live; only the promotional text is new.

## Español (es-ES, es-MX)

Both Spanish localizations carry the same text.

- **Name:** `Nutree: Eat With Science`
- **Subtitle:** `Macros y plan de comidas IA`
- **Keywords:** `calorías,contador,dieta,adelgazar,perder,peso,proteína,alimentos,diario,tdee,fitness,gimnasio,foto`
- **Promotional text:** `Haz una foto de tu comida y Nutree cuenta las calorías y los macros. Si un día te pasas, tu presupuesto semanal reequilibra los días que quedan.`
- **What's new:** `Mejoras para cuidar tu salud y ayudarte a alcanzar tus objetivos con más facilidad.`
- **Play short description:** `Contador de calorías con IA: foto de tu comida, macros y presupuesto semanal.`

**Description**

```
Tu asistente de nutrición con IA, siempre en tu bolsillo. Nutree te da recomendaciones de comidas basadas en la ciencia y adaptadas a tu cuerpo, sin dietas de moda ni conjeturas. ¿Un día te pasaste? Sin culpa. Nutree reequilibra tu semana para que una comida grande no frene tu progreso.

SUSCRIPCIÓN NECESARIA: Nutree se descarga gratis. Tras una breve configuración, para usar Nutree y todas las funciones que aparecen abajo y en las capturas de pantalla necesitas una suscripción a Nutree con renovación automática. Los planes y los precios se muestran en la app antes de comprar.

ASISTENTE DE NUTRICIÓN CON IA BASADO EN LA CIENCIA
• Sugerencias de comidas basadas en investigación nutricional contrastada
• Personalizadas según tus objetivos exactos de calorías y macros
• Conteo de calorías que tiene en cuenta la fibra, para mayor precisión
• Recomendaciones según tu tiempo para cocinar, tus ingredientes y tus gustos
• Todo en tu idioma (7 idiomas disponibles)

GUÍA DIARIA DE COMIDAS
• Empieza el día con ideas personalizadas de desayuno, comida, cena y snacks
• Cada comida está pensada para cumplir tus objetivos nutricionales del día
• Ajusta las porciones: snack rápido, comida completa o una sola comida al día
• Planifica hoy las comidas de mañana con el calendario de meal prep
• Consulta los pasos de la receta y las cantidades de ingredientes ajustadas

REGISTRO DE COMIDAS SIN ESFUERZO
• Haz una foto: la IA identifica tu comida y desglosa cada ingrediente
• Escanea códigos de barras para ver al instante la información nutricional
• Describe tu comida con palabras y añade detalles para afinar el resultado
• Obtén el desglose de calorías, proteína, carbohidratos, grasa y fibra
• Sirve para comida casera, restaurantes y productos envasados
• Edita cuando quieras para mayor precisión

PRESUPUESTO NUTRICIONAL SEMANAL, SIN CULPA
• ¿Un día te pasaste? Nutree reequilibra automáticamente el resto de la semana
• Días de recarga incluidos: disfruta de comidas más grandes cuando tu cuerpo lo necesita
• Los objetivos diarios se ajustan según lo que ya has comido esta semana
• Desliza entre la vista diaria y la vista semanal del presupuesto
• La vista previa del día siguiente muestra cómo lo de hoy cambia el objetivo de mañana
• Sigue en el buen camino aunque la vida no salga según lo previsto

HECHO A TU MEDIDA
• Elige tu objetivo: definición, volumen o recomposición
• BMR y TDEE calculados a partir de tu perfil con base científica
• Objetivos de macros según tu peso, basados en la nutrición deportiva
• Configuración inicial renovada: listo en menos de 2 minutos
• Temas claro y oscuro

7 IDIOMAS
Inglés, vietnamita, español, francés, alemán, japonés y chino

La vida pasa. Los días de exceso también. Nutree se encarga de que no importen. Deja de adivinar qué comer y deja que tu asistente de nutrición con IA se ocupe de la ciencia.

SUSCRIPCIÓN
• Todas las funciones descritas arriba requieren una suscripción a Nutree con renovación automática. Los planes y los precios se muestran en la app antes de comprar.
• El pago se carga a tu cuenta de Apple al confirmar la compra.
• La suscripción se renueva automáticamente salvo que desactives la renovación automática al menos 24 horas antes de que termine el periodo en curso. La renovación se cobra en las 24 horas anteriores al final del periodo en curso.
• Puedes gestionar o cancelar tu suscripción en cualquier momento en los ajustes de tu cuenta de Apple.

Nota: Nutree ofrece orientación nutricional general y no sustituye el consejo médico profesional.

Términos de uso: https://nutreeai.com/terms
Política de privacidad: https://nutreeai.com/privacy

‘Powered by fatsecret nutrition API’ (www.fatsecret.com)
```

## Français (fr-FR)

- **Name:** `Nutree: Eat With Science`
- **Subtitle:** `Macros et repas guidés par IA`
- **Keywords:** `calories,compteur,régime,maigrir,perte,poids,protéines,aliments,journal,tdee,fitness,photo`
- **Promotional text:** `Prenez votre repas en photo : Nutree compte les calories et les macros. Un écart un jour ? Votre budget de la semaine rééquilibre les jours restants.`
- **What's new:** `Des améliorations pour prendre soin de votre santé et atteindre vos objectifs plus facilement.`
- **Play short description:** `Compteur de calories IA : photo du repas, suivi des macros, budget hebdo.`

**Description**

```
Votre assistant nutrition IA, toujours dans votre poche. Nutree propose des recommandations de repas fondées sur la science et adaptées à votre corps, sans régime à la mode ni approximation. Un écart un jour ? Pas de culpabilité. Nutree rééquilibre votre semaine pour qu’un gros repas ne freine pas vos progrès.

ABONNEMENT REQUIS : Nutree se télécharge gratuitement. Après une courte configuration, l’utilisation de Nutree et de toutes les fonctionnalités présentées ci-dessous et dans les captures d’écran nécessite un abonnement Nutree à renouvellement automatique. Les formules et les prix sont affichés dans l’app avant l’achat.

UN ASSISTANT NUTRITION IA FONDÉ SUR LA SCIENCE
• Des idées de repas fondées sur des recherches éprouvées en nutrition
• Personnalisées selon vos objectifs précis de calories et de macros
• Un suivi des calories qui tient compte des fibres, pour plus de précision
• Des recommandations selon votre temps en cuisine, vos ingrédients et vos goûts
• Tout dans votre langue (7 langues disponibles)

DES REPAS GUIDÉS CHAQUE JOUR
• Des idées de petit-déjeuner, déjeuner, dîner et collation dès le matin
• Chaque repas est conçu pour atteindre vos objectifs nutritionnels du jour
• Ajustez les portions : collation rapide, repas complet ou un seul repas par jour
• Préparez aujourd’hui les repas de demain avec le calendrier de meal prep
• Consultez les étapes de la recette et les quantités d’ingrédients ajustées

UN JOURNAL ALIMENTAIRE SANS EFFORT
• Prenez une photo : l’IA reconnaît votre repas et détaille chaque ingrédient
• Scannez un code-barres pour afficher aussitôt les valeurs nutritionnelles
• Décrivez votre repas en quelques mots et ajoutez des détails pour affiner
• Obtenez le détail des calories, protéines, glucides, lipides et fibres
• Convient aux plats maison, aux restaurants et aux produits emballés
• Modifiez à tout moment pour plus de précision

UN BUDGET NUTRITIONNEL HEBDOMADAIRE, SANS CULPABILITÉ
• Un écart un jour ? Nutree rééquilibre automatiquement le reste de la semaine
• Des jours de recharge prévus, pour des repas plus copieux quand il le faut
• Les objectifs du jour s’ajustent selon ce que vous avez déjà mangé cette semaine
• Passez d’un geste de la vue du jour à la vue de la semaine
• L’aperçu du lendemain montre l’effet de vos choix du jour sur demain
• Gardez le cap même quand rien ne se passe comme prévu

CONÇU AUTOUR DE VOUS
• Choisissez votre objectif : sèche, prise de masse ou recomposition
• BMR et TDEE calculés à partir de votre profil sur des bases scientifiques
• Des objectifs de macros selon votre poids, issus de la nutrition sportive
• Une prise en main repensée : prêt en moins de 2 minutes
• Thèmes clair et sombre

7 LANGUES
Anglais, vietnamien, espagnol, français, allemand, japonais et chinois

La vie est faite d’imprévus, et d’écarts aussi. Nutree fait en sorte qu’ils ne comptent pas. Arrêtez de deviner quoi manger : laissez votre assistant nutrition IA s’occuper de la science.

ABONNEMENT
• Toutes les fonctionnalités décrites ci-dessus nécessitent un abonnement Nutree à renouvellement automatique. Les formules et les prix sont affichés dans l’app avant l’achat.
• Le paiement est débité de votre compte Apple à la confirmation de l’achat.
• L’abonnement se renouvelle automatiquement, sauf si le renouvellement automatique est désactivé au moins 24 heures avant la fin de la période en cours. Le renouvellement est facturé dans les 24 heures précédant la fin de la période en cours.
• Vous pouvez gérer ou résilier votre abonnement à tout moment dans les réglages de votre compte Apple.

Remarque : Nutree fournit des conseils nutritionnels généraux et ne remplace pas un avis médical professionnel.

Conditions d’utilisation : https://nutreeai.com/terms
Politique de confidentialité : https://nutreeai.com/privacy

‘Powered by fatsecret nutrition API’ (www.fatsecret.com)
```

## Deutsch (de-DE)

- **Name:** `Nutree: Eat With Science`
- **Subtitle:** `Makros tracken, Essen planen`
- **Keywords:** `kalorien,kalorienzähler,abnehmen,diät,protein,eiweiß,tagebuch,lebensmittel,tdee,fitness,foto`
- **Promotional text:** `Fotografiere dein Essen und Nutree zählt Kalorien und Makros. Ein Tag über dem Ziel? Dein Wochenbudget gleicht die übrigen Tage aus.`
- **What's new:** `Verbesserungen für deine Gesundheit, damit du deine Ziele leichter erreichst.`
- **Play short description:** `KI-Kalorienzähler: Mahlzeit fotografieren, Makros tracken, Wochenbudget.`

**Description**

```
Dein KI-Ernährungsassistent, immer in der Tasche. Nutree gibt dir wissenschaftlich fundierte Essensempfehlungen, die zu deinem Körper passen, ohne Modediäten und ohne Rätselraten. Einen Tag über die Stränge geschlagen? Kein schlechtes Gewissen. Nutree gleicht deine Woche aus, damit eine große Mahlzeit deinen Fortschritt nicht bremst.

ABO ERFORDERLICH: Der Download von Nutree ist kostenlos. Nach einer kurzen Einrichtung brauchst du für Nutree und alle unten und in den Screenshots gezeigten Funktionen ein Nutree-Abo mit automatischer Verlängerung. Tarife und Preise werden vor dem Kauf in der App angezeigt.

WISSENSCHAFTLICH FUNDIERTER KI-ERNÄHRUNGSASSISTENT
• Essensvorschläge auf Basis bewährter Ernährungsforschung
• Abgestimmt auf deine genauen Kalorien- und Makroziele
• Kalorienzählen mit Blick auf Ballaststoffe, für mehr Genauigkeit
• Empfehlungen passend zu Kochzeit, Zutaten und Vorlieben
• Alles in deiner Sprache (7 Sprachen verfügbar)

TÄGLICHE ESSENSEMPFEHLUNGEN
• Starte mit Ideen für Frühstück, Mittagessen, Abendessen und Snacks in den Tag
• Jede Mahlzeit ist auf deine Tagesziele ausgelegt
• Portionen anpassen: schneller Snack, volle Mahlzeit oder eine Mahlzeit am Tag
• Plane heute die Mahlzeiten für morgen mit dem Meal-Prep-Kalender
• Rezeptschritte und angepasste Zutatenmengen auf einen Blick

MÜHELOSES ESSENSTAGEBUCH
• Foto machen: Die KI erkennt dein Essen und schlüsselt jede Zutat auf
• Barcode scannen und Nährwerte sofort sehen
• Mahlzeit in Worten beschreiben und Details für mehr Genauigkeit ergänzen
• Kalorien, Protein, Kohlenhydrate, Fett und Ballaststoffe im Überblick
• Für Selbstgekochtes, Restaurants und verpackte Lebensmittel
• Jederzeit bearbeiten, wenn es genauer sein soll

WOCHENBUDGET OHNE SCHLECHTES GEWISSEN
• Einen Tag mehr gegessen? Nutree gleicht den Rest der Woche automatisch aus
• Refeed-Tage inklusive: größere Mahlzeiten, wenn dein Körper sie braucht
• Tagesziele passen sich an das an, was du diese Woche schon gegessen hast
• Per Wisch zwischen Tages- und Wochenansicht wechseln
• Die Vorschau auf morgen zeigt, wie heute das Ziel von morgen verändert
• Bleib auf Kurs, auch wenn es anders läuft als geplant

RUND UM DICH GEBAUT
• Wähle dein Ziel: Diät, Aufbau oder Rekomposition
• BMR und TDEE wissenschaftlich fundiert aus deinem Profil berechnet
• Makroziele nach Körpergewicht, gestützt auf Sporternährung
• Neue Einrichtung: in unter 2 Minuten startklar
• Helles und dunkles Design

7 SPRACHEN
Englisch, Vietnamesisch, Spanisch, Französisch, Deutsch, Japanisch und Chinesisch

Das Leben läuft nicht nach Plan, und Ausnahmen gehören dazu. Nutree sorgt dafür, dass sie nichts ausmachen. Hör auf zu raten, was du essen sollst, und überlass die Wissenschaft deinem KI-Ernährungsassistenten.

ABO
• Alle oben beschriebenen Funktionen erfordern ein Nutree-Abo mit automatischer Verlängerung. Tarife und Preise werden vor dem Kauf in der App angezeigt.
• Die Zahlung wird deinem Apple-Account belastet, sobald du den Kauf bestätigst.
• Das Abo verlängert sich automatisch, sofern die automatische Verlängerung nicht mindestens 24 Stunden vor Ende des laufenden Zeitraums deaktiviert wird. Die Verlängerung wird innerhalb von 24 Stunden vor Ende des laufenden Zeitraums berechnet.
• Du kannst dein Abo jederzeit in den Einstellungen deines Apple-Accounts verwalten oder kündigen.

Hinweis: Nutree bietet allgemeine Ernährungshinweise und ersetzt keine professionelle medizinische Beratung.

Nutzungsbedingungen: https://nutreeai.com/terms
Datenschutzerklärung: https://nutreeai.com/privacy

‘Powered by fatsecret nutrition API’ (www.fatsecret.com)
```

## 日本語 (ja)

- **Name:** `Nutree: Eat With Science`
- **Subtitle:** `食事記録・PFC管理・ダイエット`
- **Keywords:** `カロリー,カロリー計算,食事管理,栄養,たんぱく質,筋トレ,減量,体重管理,レコーディング,糖質,脂質,写真,TDEE,増量`
- **Promotional text:** `食事を撮るだけで、Nutreeがカロリーと PFC を計算。食べすぎた日があっても、1週間の予算が残りの日を自動で調整します。`
- **What's new:** `健康をサポートし、目標をより達成しやすくするための改善を行いました。`
- **Play short description:** `写真でカロリー計算。PFCを自動で記録し、1週間の予算で目標を調整します。`

**Description**

```
あなたのAI栄養アシスタントを、いつもポケットに。Nutreeは、流行のダイエットや勘に頼らず、科学的根拠にもとづいてあなたの体に合わせた食事を提案します。食べすぎた日があっても大丈夫。Nutreeが1週間全体でバランスを取り直すので、1回の食事で進捗が崩れることはありません。

サブスクリプションが必要です：Nutreeは無料でダウンロードできます。簡単な初期設定のあと、Nutreeおよび以下とスクリーンショットに記載のすべての機能を利用するには、自動更新のNutreeサブスクリプションが必要です。プランと価格は購入前にアプリ内に表示されます。

科学的根拠にもとづくAI栄養アシスタント
・実績のある栄養学の研究にもとづく食事提案
・あなたのカロリーとPFCの目標に合わせてパーソナライズ
・食物繊維を考慮した、より正確なカロリー計算
・調理時間、食材、好みに合わせた提案
・あなたの言語で利用可能（7言語対応）

毎日の食事ガイド
・朝食、昼食、夕食、間食のアイデアを毎日提案
・どの食事も1日の栄養目標に合わせて設計
・量を調整：軽い間食、しっかり1食、1日1食にも対応
・ミールプレップカレンダーで明日の食事を今日のうちに計画
・レシピの手順と、分量を調整した材料を確認

かんたん食事記録
・写真を撮るだけで、AIが食事を認識し食材ごとに分析
・バーコードを読み取って栄養情報をすぐに確認
・食事を文章で入力し、詳細を加えて精度アップ
・カロリー、たんぱく質、炭水化物、脂質、食物繊維の内訳を表示
・自炊、外食、パッケージ食品に対応
・いつでも編集して正確に

1週間の栄養予算で、罪悪感ゼロ
・食べすぎた日があっても、Nutreeが残りの日を自動で調整
・リフィードデイにも対応。体が必要とするときはしっかり食べられます
・今週すでに食べた量に応じて、毎日の目標を調整
・スワイプで1日表示と1週間表示を切り替え
・翌日のプレビューで、今日の選択が明日の目標にどう影響するかを確認
・予定どおりにいかない日があっても続けられます

あなたに合わせた設計
・目標を選択：減量、増量、リコンプ
・プロフィールからBMRとTDEEを科学的に算出
・スポーツ栄養学にもとづく、体重あたりのPFC目標
・新しくなった初期設定は2分以内で完了
・ダークテーマとライトテーマ

7言語に対応
英語、ベトナム語、スペイン語、フランス語、ドイツ語、日本語、中国語

予定どおりにいかない日も、食べすぎる日もあります。Nutreeがあれば心配いりません。何を食べるか迷うのはやめて、科学的な計算はAI栄養アシスタントに任せましょう。

サブスクリプションについて
・上記のすべての機能の利用には、自動更新のNutreeサブスクリプションが必要です。プランと価格は購入前にアプリ内に表示されます。
・お支払いは、購入確定時にApple Accountに請求されます。
・現在の期間が終了する24時間前までに自動更新をオフにしない限り、サブスクリプションは自動的に更新されます。更新料金は、現在の期間が終了する前の24時間以内に請求されます。
・サブスクリプションの管理と解約は、Apple Accountの設定からいつでも行えます。

注意：Nutreeは一般的な栄養に関する情報を提供するもので、専門家による医療上の助言に代わるものではありません。

利用規約：https://nutreeai.com/terms
プライバシーポリシー：https://nutreeai.com/privacy

‘Powered by fatsecret nutrition API’ (www.fatsecret.com)
```

## 简体中文 (zh-Hans)

- **Name:** `Nutree: Eat With Science`
- **Subtitle:** `饮食记录与宏量营养素追踪`
- **Keywords:** `卡路里,计算,减肥,热量,减脂,增肌,营养,蛋白质,健身,体重,食物,拍照,识别,TDEE,碳水,食谱,瘦身`
- **Promotional text:** `拍下你的这一餐，Nutree 就能计算卡路里和宏量营养素。某天吃多了，每周预算会自动平衡剩下的几天。`
- **What's new:** `多项改进，更好地支持你的健康，帮助你更轻松地达成目标。`
- **Play short description:** `拍照即可计算卡路里，自动追踪宏量营养素，并用每周预算调整每日目标。`

**Description**

```
你的 AI 营养助手，随时放在口袋里。Nutree 根据科学依据，为你的身体量身推荐饮食，不靠流行节食法，也不靠猜。某天吃多了？不必自责。Nutree 会重新平衡你这一周，一顿大餐不会打乱你的进度。

需要订阅：Nutree 可免费下载。完成简短设置后，使用 Nutree 以及下文和截图中展示的所有功能，均需订阅自动续期的 Nutree 会员。套餐和价格会在购买前显示在 App 内。

以科学为依据的 AI 营养助手
• 基于可靠营养学研究的饮食建议
• 按你的卡路里和宏量营养素目标个性化定制
• 计入膳食纤维的卡路里追踪，更加准确
• 根据烹饪时间、现有食材和个人口味推荐
• 支持你的语言（共 7 种语言）

每日饮食指导
• 每天为你准备早餐、午餐、晚餐和加餐的个性化建议
• 每一餐都为达成当天的营养目标而设计
• 可调整份量：小加餐、正餐，或一天一餐
• 用备餐日历在今天规划明天的饮食
• 查看完整的食谱步骤和按份量换算的食材用量

轻松记录饮食
• 拍一张照片，AI 识别这一餐并拆解每种食材
• 扫描条形码，立即查看产品营养信息
• 用文字描述这一餐，补充细节让结果更精确
• 获得卡路里、蛋白质、碳水、脂肪和膳食纤维的明细
• 适用于家常菜、餐厅和包装食品
• 随时编辑，让数据更准确

每周营养预算，从此不再自责
• 某天吃多了？Nutree 自动平衡这一周剩下的几天
• 内置补碳日：身体需要时，可以放心吃得更多
• 每日目标会根据你本周已经吃的量智能调整
• 滑动即可切换每日和每周预算视图
• 次日预览让你看到今天的选择如何影响明天的目标
• 即使计划被打乱，也能保持方向

围绕你而设计
• 设定目标：减脂、增肌或身体重组
• 根据你的资料科学计算 BMR 和 TDEE
• 以运动营养学为依据，按体重设定宏量营养素目标
• 全新的引导流程，2 分钟内完成设置
• 深色和浅色主题

7 种语言
英语、越南语、西班牙语、法语、德语、日语、中文

生活总有意外，也总有吃多的时候。Nutree 让这些都不再是问题。别再猜该吃什么，把科学的部分交给你的 AI 营养助手。

订阅说明
• 上述所有功能均需订阅自动续期的 Nutree 会员。套餐和价格会在购买前显示在 App 内。
• 确认购买后，将从你的 Apple 账户扣款。
• 除非在当前订阅期结束前至少 24 小时关闭自动续期，否则订阅将自动续期。续期费用将在当前订阅期结束前 24 小时内收取。
• 你可以随时在 Apple 账户设置中管理或取消订阅。

注意：Nutree 提供一般性的营养指导，不能替代专业的医疗建议。

使用条款：https://nutreeai.com/terms
隐私政策：https://nutreeai.com/privacy

‘Powered by fatsecret nutrition API’ (www.fatsecret.com)
```

## 繁體中文 (zh-Hant)

Before 2026-12-02 this localization held the English text. Name and subtitle are still the English
ones, by Alex's decision.

- **Name:** `Nutree: Eat With Science`
- **Subtitle:** `#1 Science Based Nutrition App`
- **Keywords:** `卡路里,計算,減肥,熱量,減脂,增肌,營養,蛋白質,健身,體重,食物,拍照,辨識,TDEE,碳水,食譜,瘦身`
- **Promotional text:** `拍下你的這一餐，Nutree 就能計算卡路里和巨量營養素。某天吃多了，每週預算會自動平衡剩下的幾天。`
- **What's new:** `多項改進，更好地支援你的健康，幫助你更輕鬆地達成目標。`

**Description**

```
你的 AI 營養助理，隨時放在口袋裡。Nutree 根據科學依據，為你的身體量身推薦飲食，不靠流行節食法，也不靠猜。某天吃多了？不必自責。Nutree 會重新平衡你這一週，一頓大餐不會打亂你的進度。

需要訂閱：Nutree 可免費下載。完成簡短設定後，使用 Nutree 以及下文和截圖中展示的所有功能，均需訂閱自動續訂的 Nutree 方案。方案和價格會在購買前顯示於 App 內。

以科學為依據的 AI 營養助理
• 基於可靠營養學研究的飲食建議
• 依你的卡路里和巨量營養素目標個人化訂製
• 計入膳食纖維的卡路里追蹤，更加準確
• 根據烹飪時間、現有食材和個人口味推薦
• 支援你的語言（共 7 種語言）

每日飲食指引
• 每天為你準備早餐、午餐、晚餐和點心的個人化建議
• 每一餐都為達成當天的營養目標而設計
• 可調整份量：小點心、正餐，或一天一餐
• 用備餐行事曆在今天規劃明天的飲食
• 查看完整的食譜步驟和依份量換算的食材用量

輕鬆記錄飲食
• 拍一張照片，AI 辨識這一餐並拆解每種食材
• 掃描條碼，立即查看產品營養資訊
• 用文字描述這一餐，補充細節讓結果更精確
• 取得卡路里、蛋白質、碳水、脂肪和膳食纖維的明細
• 適用於家常菜、餐廳和包裝食品
• 隨時編輯，讓資料更準確

每週營養預算，從此不再自責
• 某天吃多了？Nutree 自動平衡這一週剩下的幾天
• 內建補碳日：身體需要時，可以放心吃得更多
• 每日目標會根據你本週已經吃的量智慧調整
• 滑動即可切換每日和每週預算檢視
• 次日預覽讓你看到今天的選擇如何影響明天的目標
• 即使計畫被打亂，也能保持方向

圍繞你而設計
• 設定目標：減脂、增肌或身體重組
• 根據你的資料科學計算 BMR 和 TDEE
• 以運動營養學為依據，依體重設定巨量營養素目標
• 全新的引導流程，2 分鐘內完成設定
• 深色和淺色主題

7 種語言
英文、越南文、西班牙文、法文、德文、日文、中文

生活總有意外，也總有吃多的時候。Nutree 讓這些都不再是問題。別再猜該吃什麼，把科學的部分交給你的 AI 營養助理。

訂閱說明
• 上述所有功能均需訂閱自動續訂的 Nutree 方案。方案和價格會在購買前顯示於 App 內。
• 確認購買後，將從你的 Apple 帳號扣款。
• 除非在目前訂閱期結束前至少 24 小時關閉自動續訂，否則訂閱將自動續訂。續訂費用將在目前訂閱期結束前 24 小時內收取。
• 你可以隨時在 Apple 帳號設定中管理或取消訂閱。

注意：Nutree 提供一般性的營養指引，不能取代專業的醫療建議。

使用條款：https://nutreeai.com/terms
隱私權政策：https://nutreeai.com/privacy

‘Powered by fatsecret nutrition API’ (www.fatsecret.com)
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
