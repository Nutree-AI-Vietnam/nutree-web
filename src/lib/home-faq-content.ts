import type { HomeLanguage } from './intl-languages';
import { homeFaq as zhTwHomeFaq } from './locales/zh-tw/home-faq';
import { homeFaq as koHomeFaq } from './locales/ko/home-faq';
import { homeFaq as thHomeFaq } from './locales/th/home-faq';
import { homeFaq as idHomeFaq } from './locales/id/home-faq';
import { homeFaq as msHomeFaq } from './locales/ms/home-faq';
import { homeFaq as ruHomeFaq } from './locales/ru/home-faq';
import { homeFaq as kmHomeFaq } from './locales/km/home-faq';
import { homeFaq as myHomeFaq } from './locales/my/home-faq';
import { homeFaq as arHomeFaq } from './locales/ar/home-faq';
import { homeFeatures as zhTwHomeFeatures } from './locales/zh-tw/home-features';
import { homeFeatures as koHomeFeatures } from './locales/ko/home-features';
import { homeFeatures as thHomeFeatures } from './locales/th/home-features';
import { homeFeatures as idHomeFeatures } from './locales/id/home-features';
import { homeFeatures as msHomeFeatures } from './locales/ms/home-features';
import { homeFeatures as ruHomeFeatures } from './locales/ru/home-features';
import { homeFeatures as kmHomeFeatures } from './locales/km/home-features';
import { homeFeatures as myHomeFeatures } from './locales/my/home-features';
import { homeFeatures as arHomeFeatures } from './locales/ar/home-features';

export interface HomeFaqItem {
  question: string;
  answer: string;
}

export interface HomeFaqLocaleContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  items: readonly HomeFaqItem[];
  allFaqLabel: string;
  toolsHubLabel: string;
}

/**
 * High-intent calorie scanner FAQ rendered visibly on the homepage and mirrored 1:1
 * in the homepage FAQPage JSON-LD graph. Only references confirmed Nutree app features.
 */
export const HOME_FAQ_CONTENT: Record<HomeLanguage, HomeFaqLocaleContent> = {
  vi: {
    eyebrow: 'Câu hỏi thường gặp',
    title: 'Về tính năng quét calo bằng hình ảnh AI',
    subtitle: 'Cách Nutree nhận diện món ăn, ước tính macro và tự cân bằng ngân sách tuần trong thực tế.',
    allFaqLabel: 'Xem toàn bộ câu hỏi thường gặp',
    toolsHubLabel: 'Khám phá bộ công cụ tính TDEE & calo',
    items: [
      {
        question: 'App đếm calo bằng hình ảnh Nutree hoạt động như thế nào?',
        answer:
          'Bạn chỉ cần chụp ảnh bữa ăn, AI của Nutree sẽ tách từng nguyên liệu trên đĩa, ước tính lượng calo, chất đạm, tinh bột, chất béo cùng các vi chất dinh dưỡng. Trước khi lưu, bạn có thể chỉnh nhanh khẩu phần từ 0,5x đến 2x hoặc sửa từng nguyên liệu.',
      },
      {
        question: 'Ngoài chụp ảnh món ăn, Nutree còn hỗ trợ cách ghi bữa nào khác?',
        answer:
          'Nutree hỗ trợ quét mã vạch sản phẩm đóng gói, chụp nhãn thành phần dinh dưỡng, mô tả bữa ăn bằng giọng nói hoặc văn bản, và tìm kiếm trực tiếp trong cơ sở dữ liệu thực phẩm.',
      },
      {
        question: 'Nếu một bữa lỡ ăn vượt mức calo trong ngày thì sao?',
        answer:
          'Ngân sách calo tuần thích ứng của Nutree sẽ tự phân bổ nhẹ phần dư sang các ngày còn lại trong tuần. Lượng chất đạm vẫn giữ ổn định, còn tinh bột và chất béo được điều chỉnh nhẹ để bạn không phải ăn bù khắc nghiệt.',
      },
      {
        question: 'Nutree có nhận diện được món ăn Việt Nam và đồng bộ Apple Health không?',
        answer:
          'Có. Nutree nhận diện tốt các món ăn quen thuộc như phở, bún bò, cơm tấm, bánh mì cùng nhiều món quốc tế trên 16 ngôn ngữ, đồng thời đồng bộ vận động và số bước chân với Apple Health và Health Connect.',
      },
    ],
  },
  en: {
    eyebrow: 'Frequently asked questions',
    title: 'How the AI calorie scanner works in daily life',
    subtitle: 'Straight answers on photo food scanning, barcode lookup, weekly calorie rebalancing, and wearable sync.',
    allFaqLabel: 'Read the full FAQ',
    toolsHubLabel: 'Explore TDEE & calorie calculators',
    items: [
      {
        question: 'How does the Nutree AI photo calorie scanner estimate a meal?',
        answer:
          'Snap a photo of your plate and Nutree breaks the meal down into individual ingredients, estimating calories, protein, carbs, fat, and key micronutrients. You can fine-tune portion multipliers or edit any ingredient before logging.',
      },
      {
        question: 'Can I scan barcodes, nutrition labels, or log by voice and text?',
        answer:
          'Yes. Alongside food photo scanning, Nutree reads packaged barcodes, parses printed nutrition labels, accepts natural voice or text descriptions, and includes direct food database search.',
      },
      {
        question: 'What happens when one dinner goes over my daily calorie target?',
        answer:
          'Nutree tracks a weekly calorie budget instead of punishing single days. Your protein target stays fixed while carbs and fat rebalance gently across the remaining days of the week, with Monday check-ins adjusting targets to your trend.',
      },
      {
        question: 'Does Nutree support international cuisines and Apple Health or Health Connect?',
        answer:
          'Yes. Nutree recognizes everyday home cooking, Vietnamese dishes, and international meals across 16 languages, and syncs steps and workout activity with Apple Health and Android Health Connect.',
      },
    ],
  },
  es: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Cómo funciona el escáner de calorías con IA',
    subtitle: 'Respuestas claras sobre escaneo por foto, códigos de barras, presupuesto semanal y sincronización.',
    allFaqLabel: 'Ver todas las preguntas frecuentes',
    toolsHubLabel: 'Explorar calculadoras de TDEE y calorías',
    items: [
      {
        question: '¿Cómo calcula Nutree las calorías a partir de una foto?',
        answer:
          'Haz una foto a tu plato y la IA de Nutree separa los ingredientes para estimar calorías, proteína, carbohidratos, grasa y micronutrientes. Puedes ajustar la porción o editar cada ingrediente antes de guardar.',
      },
      {
        question: '¿Además de fotos, puedo escanear códigos de barras o etiquetas?',
        answer:
          'Sí. Nutree también escanea códigos de barras, lee etiquetas nutricionales, registra comidas por voz o texto y permite buscar alimentos directamente en la base de datos.',
      },
      {
        question: '¿Qué pasa si una comida supera mi objetivo diario de calorías?',
        answer:
          'El presupuesto calórico semanal reparte el exceso con suavidad entre los días restantes. Tu objetivo de proteína se mantiene estable mientras carbohidratos y grasas se reajustan.',
      },
      {
        question: '¿Reconoce platos locales y se sincroniza con Apple Health o Health Connect?',
        answer:
          'Sí. Nutree trabaja en 16 idiomas con cocina cotidiana e internacional, y sincroniza actividad y pasos con Apple Health y Health Connect.',
      },
    ],
  },
  fr: {
    eyebrow: 'Questions fréquentes',
    title: 'Comment fonctionne le scanner de calories IA',
    subtitle: 'Des réponses précises sur le scan photo, les codes-barres, le budget hebdomadaire et la synchronisation.',
    allFaqLabel: 'Consulter la FAQ complète',
    toolsHubLabel: 'Découvrir les calculateurs TDEE et calories',
    items: [
      {
        question: 'Comment Nutree estime-t-il les calories à partir d’une photo ?',
        answer:
          'Prenez votre assiette en photo : l’IA de Nutree décompose les ingrédients pour estimer calories, protéines, glucides, lipides et micronutriments. Vous pouvez ajuster la portion ou modifier un ingrédient avant d’enregistrer.',
      },
      {
        question: 'Peut-on aussi scanner des codes-barres, des étiquettes ou dicter un repas ?',
        answer:
          'Oui. En plus du scan photo, Nutree lit les codes-barres, analyse les étiquettes nutritionnelles, accepte la saisie par voix ou texte et propose une recherche directe dans la base alimentaire.',
      },
      {
        question: 'Que se passe-t-il si un dîner dépasse mon objectif calorique du jour ?',
        answer:
          'Le budget calorique hebdomadaire répartit doucement l’excédent sur les jours restants de la semaine. Votre objectif de protéines reste fixe tandis que glucides et lipides s’adaptent.',
      },
      {
        question: 'Nutree reconnaît-il les plats du quotidien et se synchronise-t-il avec Apple Health ?',
        answer:
          'Oui. Nutree prend en charge 16 langues et des cuisines variées, tout en synchronisant vos pas et séances avec Apple Health et Health Connect.',
      },
    ],
  },
  de: {
    eyebrow: 'Häufige Fragen',
    title: 'So funktioniert der KI-Kalorienscanner im Alltag',
    subtitle: 'Klare Antworten zu Foto-Scan, Barcode-Erkennung, Wochenbudget und Fitness-Sync.',
    allFaqLabel: 'Alle häufigen Fragen lesen',
    toolsHubLabel: 'TDEE- und Kalorienrechner entdecken',
    items: [
      {
        question: 'Wie schätzt der Nutree KI-Kalorienscanner eine Mahlzeit per Foto?',
        answer:
          'Fotografiere deinen Teller und die KI zerlegt das Gericht in einzelne Zutaten mit Schätzwerten für Kalorien, Protein, Kohlenhydrate, Fett und Mikronährstoffe. Portionen und Zutaten lassen sich vor dem Speichern anpassen.',
      },
      {
        question: 'Kann ich auch Barcodes, Nährwerttabellen oder per Sprache erfassen?',
        answer:
          'Ja. Neben dem Foto-Scan liest Nutree Barcodes und Nährwertetiketten, erkennt Spracheingaben sowie Textbeschreibungen und bietet eine direkte Lebensmittelsuche.',
      },
      {
        question: 'Was passiert, wenn ein Abendessen über meinem Tagesziel liegt?',
        answer:
          'Das adaptive Wochenbudget verteilt das Plus gleichmäßig auf die übrigen Tage der Woche. Dein Proteinziel bleibt stabil, während Kohlenhydrate und Fett sanft ausgeglichen werden.',
      },
      {
        question: 'Synchronisiert Nutree mit Apple Health und Health Connect?',
        answer:
          'Ja. Nutree unterstützt 16 Sprachen inklusive internationaler Gerichte und synchronisiert Schritte sowie Trainings mit Apple Health und Health Connect.',
      },
    ],
  },
  ja: {
    eyebrow: 'よくある質問',
    title: 'AIカロリースキャナーの仕組みと使い方',
    subtitle: '写真スキャン、バーコード読取、週間カロリー調整、ヘルスケア連携について解説します。',
    allFaqLabel: 'よくある質問をすべて見る',
    toolsHubLabel: 'TDEE・カロリー計算ツールを見る',
    items: [
      {
        question: '写真からAIがどのようにカロリーとPFCを推定しますか？',
        answer:
          '食事を撮影すると、NutreeのAIが料理を食材ごとに分解し、カロリー・たんぱく質・炭水化物・脂質・微量栄養素を推定します。記録前に分量倍率や個別食材を手軽に微調整できます。',
      },
      {
        question: '写真以外にバーコードや栄養成分表示のスキャンにも対応していますか？',
        answer:
          'はい。料理写真のスキャンに加え、バーコード読み取り、栄養成分表示ラベルの撮影、音声・テキスト入力、食品データベース検索に対応しています。',
      },
      {
        question: '1日だけカロリー目標を超えてしまった場合はどうなりますか？',
        answer:
          'Nutreeの週間カロリー予算が超過分を残りの曜日にゆるやかに配分します。たんぱく質目標は維持しつつ、炭水化物と脂質を自動で調整します。',
      },
      {
        question: 'Apple HealthやHealth Connectとの連携はできますか？',
        answer:
          'はい。16言語と幅広い日常食に対応し、歩数やワークアウト消費カロリーをApple HealthおよびHealth Connectと同期できます。',
      },
    ],
  },
  zh: {
    eyebrow: '常见问题',
    title: '关于 AI 拍照识别热量与营养追踪',
    subtitle: '了解拍照识餐、条形码扫描、每周热量动态平衡及运动健康数据同步。',
    allFaqLabel: '查看完整常见问题',
    toolsHubLabel: '浏览 TDEE 与热量计算工具',
    items: [
      {
        question: 'Nutree 的 AI 拍照算热量是如何识别一顿饭的？',
        answer:
          '拍下餐盘照片后，Nutree AI 会拆解其中的食材，估算总热量、蛋白质、碳水、脂肪及关键微量营养素。保存前可按份量倍率或单项食材快速微调。',
      },
      {
        question: '除了拍照识餐，还支持条形码、营养标签或语音记录吗？',
        answer:
          '支持。除拍照扫描外，Nutree 还支持扫描包装条形码、识别营养成分表标签、语音与文字描述记餐以及食物数据库直接搜索。',
      },
      {
        question: '如果某一餐热量超标了怎么办？',
        answer:
          'Nutree 采用每周热量预算机制，将超出的热量平缓分摊到本周剩余几天。蛋白质目标保持稳定，仅微调碳水与脂肪额度。',
      },
      {
        question: '是否支持多国日常饮食，并同步 Apple Health 或 Health Connect？',
        answer:
          '支持。Nutree 支持 16 种语言及多样化日常家常菜与国际餐食，并可与 Apple Health 和 Health Connect 同步步数与运动消耗。',
      },
    ],
  },
  'zh-tw': zhTwHomeFaq,
  ko: koHomeFaq,
  th: thHomeFaq,
  id: idHomeFaq,
  ms: msHomeFaq,
  ru: ruHomeFaq,
  km: kmHomeFaq,
  my: myHomeFaq,
  ar: arHomeFaq,
};

export const HOME_APP_FEATURE_LIST: Record<HomeLanguage, readonly string[]> = {
  vi: [
    'Quét ảnh món ăn AI tách nguyên liệu, calo, macro và vi chất',
    'Quét mã vạch sản phẩm và đọc nhãn thành phần dinh dưỡng',
    'Ghi bữa ăn bằng giọng nói, văn bản hoặc tìm kiếm cơ sở dữ liệu',
    'Ngân sách calo tuần thích ứng giữ vững mục tiêu đạm',
    'Gợi ý bữa ăn tiếp theo và công thức theo macro còn lại',
    'Đồng bộ vận động với Apple Health và Health Connect',
  ],
  en: [
    'AI food photo calorie scanner with ingredient, macro, and micronutrient breakdown',
    'Barcode scanner and printed nutrition label reader',
    'Voice, text, and food database meal logging',
    'Adaptive weekly calorie budget with steady protein targets',
    'Personalized next-meal suggestions and recipes',
    'Apple Health and Health Connect activity sync',
  ],
  es: [
    'Escáner de calorías por foto con IA y desglose de ingredientes y macros',
    'Escáner de códigos de barras y etiquetas nutricionales',
    'Registro de comidas por voz, texto y base de datos',
    'Presupuesto calórico semanal adaptable con proteína estable',
    'Sugerencias personalizadas para la próxima comida y recetas',
    'Sincronización con Apple Health y Health Connect',
  ],
  fr: [
    'Scanner de calories photo par IA avec détail des ingrédients et macros',
    'Scanner de codes-barres et lecture d’étiquettes nutritionnelles',
    'Journal alimentaire par voix, texte ou base de données',
    'Budget calorique hebdomadaire adaptatif avec protéines stables',
    'Suggestions personnalisées du prochain repas et recettes',
    'Synchronisation Apple Health et Health Connect',
  ],
  de: [
    'KI-Foto-Kalorienscanner mit Zutaten-, Makro- und Mikronährstoffanalyse',
    'Barcode-Scanner und Nährwertetiketten-Erkennung',
    'Mahlzeiten per Sprache, Text oder Datenbank erfassen',
    'Adaptives Wochen-Kalorienbudget mit stabilem Proteinziel',
    'Personalisierte Mahlzeitenvorschläge und Rezepte',
    'Synchronisation mit Apple Health und Health Connect',
  ],
  ja: [
    '料理写真AIカロリースキャナー（食材・PFC・微量栄養素分解）',
    'バーコードおよび栄養成分表示ラベル読み取り',
    '音声・テキスト・食品データベースからの食事記録',
    'たんぱく質目標を保つ週間カロリー予算の自動調整',
    '残りの栄養枠に合わせた次の食事とレシピ提案',
    'Apple Health・Health Connect 運動データ連携',
  ],
  zh: [
    'AI 拍照识餐与热量扫描（拆解食材、宏量与微量营养素）',
    '包装条形码扫描与营养成分表标签识别',
    '语音、文字及食物数据库快捷记餐',
    '保持蛋白质目标稳定的每周动态热量预算',
    '按剩余营养额度定制下一餐推荐与食谱',
    'Apple Health 与 Health Connect 运动步数同步',
  ],
  'zh-tw': zhTwHomeFeatures,
  ko: koHomeFeatures,
  th: thHomeFeatures,
  id: idHomeFeatures,
  ms: msHomeFeatures,
  ru: ruHomeFeatures,
  km: kmHomeFeatures,
  my: myHomeFeatures,
  ar: arHomeFeatures,
};
