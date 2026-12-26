import type { CompareLanguage, FactKey, OptionalFactKey, StatusLabels } from './types';

/**
 * Wording every comparison page shares, in seven languages: section headings, the table labels,
 * the "what Nutree does differently" section (only what `nutree-facts.ts` supports), how Nutree's
 * plan is described, and the index page. A new competitor writes only what is specific to it.
 * Same rules as the pages: no price, no "free" (it is allowed only for a competitor's own plan,
 * in that competitor's copy), no "best".
 */
export interface CompareLabels {
  status: StatusLabels;
  featureHeading: string;
  rows: Record<FactKey | OptionalFactKey, string>;
  plansRow: string;
  appColumn: (name: string) => string;
  answerTitle: string;
  glanceTitle: string;
  glanceCaption: string;
  strongerTitle: (name: string) => string;
  differentTitle: string;
  differentIntro: string;
  differentPoints: Array<{ title: string; text: string }>;
  priceTitle: string;
  nutreePlanCell: string;
  nutreePlan: string;
  pricePointer: (name: string) => string;
  nutreeStoresLabel: string;
  suitsTitle: string;
  suitsCompetitor: (name: string) => string;
  suitsNutree: string;
  faqTitle: string;
  sourcesTitle: string;
  sourcesIntro: string;
  checked: (date: string) => string;
  moreTitle: string;
  allComparisons: string;
  calculatorsIntro: string;
  healthNote: string;
  readComparison: string;
  /** Anchor text of the breadcrumb's middle step. */
  breadcrumb: string;
  index: { metaTitle: string; metaDescription: string; h1: string; intro: string; note: string };
}

const DATE_LOCALE: Record<CompareLanguage, string> = {
  vi: 'vi-VN',
  en: 'en-US',
  es: 'es-ES',
  fr: 'fr-FR',
  de: 'de-DE',
  ja: 'ja-JP',
  zh: 'zh-CN',
};

/** `2026-12-03` as a long date in the page's language. */
export function formatCheckedDate(language: CompareLanguage, isoDate: string): string {
  const date = new Date(`${isoDate}T00:00:00Z`);
  return new Intl.DateTimeFormat(DATE_LOCALE[language], { dateStyle: 'long', timeZone: 'UTC' }).format(date);
}

export const COMPARE_LABELS: Record<CompareLanguage, CompareLabels> = {
  vi: {
    status: { yes: 'Có', no: 'Không', unknown: 'Chưa nêu', yesPaid: 'Có, trong gói trả phí' },
    featureHeading: 'Tính năng',
    rows: {
      platforms: 'Nền tảng',
      photoLogging: 'Ghi bữa ăn từ ảnh chụp',
      barcodeScan: 'Quét mã vạch',
      textLogging: 'Mô tả bữa ăn bằng chữ',
      voiceLogging: 'Ghi bằng giọng nói',
      foodSearch: 'Tìm trong cơ sở dữ liệu món ăn',
      macros: 'Calo và macro',
      micronutrients: 'Vitamin và khoáng chất',
      weeklyBudget: 'Ngân sách calo tuần tự cân bằng lại',
      mealIdeas: 'Gợi ý hoặc lên kế hoạch bữa ăn',
      exerciseLogging: 'Ghi bài tập và số bước chân',
      waterTracking: 'Theo dõi lượng nước uống',
      integrations: 'Kết nối với thiết bị và ứng dụng khác',
      languages: 'Ngôn ngữ ứng dụng (mã)',
      webApp: 'Có bản web',
      fasting: 'Công cụ theo dõi nhịn ăn gián đoạn',
    },
    plansRow: 'Gói dùng',
    appColumn: (name) => name,
    answerTitle: 'Trả lời ngắn',
    glanceTitle: 'So sánh nhanh',
    glanceCaption:
      'Thông tin về mỗi ứng dụng lấy từ chính các trang của ứng dụng đó (với đối thủ, xem danh sách nguồn bên dưới). “Chưa nêu” nghĩa là các trang ấy không nói tới, không có nghĩa ứng dụng thiếu tính năng.',
    strongerTitle: (name) => `Những điểm ${name} mạnh hơn`,
    differentTitle: 'Nutree làm khác ở đâu',
    differentIntro:
      'Phần này chỉ gồm những gì chính trang của Nutree nêu. Điều gì các trang ấy không nói tới thì bảng trên ghi “chưa nêu” thay vì đoán.',
    differentPoints: [
      {
        title: 'Ghi bữa ăn bằng ảnh, mã vạch, giọng nói hoặc một câu',
        text: 'Bạn có thể chụp ảnh bữa ăn, quét mã vạch, đọc bằng giọng nói hoặc mô tả món bằng chữ, và cũng có thể tìm món theo tên trong cơ sở dữ liệu. AI tách bữa ăn thành từng nguyên liệu rồi tính macro; sau đó bạn vẫn sửa được nguyên liệu và khẩu phần.',
      },
      {
        title: 'Ngân sách calo theo tuần',
        text: 'Nutree lập kế hoạch theo ngân sách cả tuần thay vì bảy ngày giống hệt nhau. Calo ăn thừa hoặc chưa dùng được chia cho những ngày còn lại trong tuần, có giới hạn mức dao động mỗi ngày. Đạm giữ nguyên, tinh bột và chất béo thay đổi. Kế hoạch ngày ban đầu là mốc gốc, không phải điểm “đặt lại” cho hôm sau.',
      },
      {
        title: 'Mục tiêu dựa trên cơ thể và mục đích của bạn',
        text: 'Mục tiêu xuất phát từ số đo cơ thể, mức vận động và mục đích (giảm mỡ, tăng cơ hoặc tái cấu trúc cơ thể), dùng TDEE và macro tính theo cân nặng (g/kg).',
      },
      {
        title: 'Gợi ý bữa ăn, trợ lý AI và 16 ngôn ngữ',
        text: 'Món gợi ý có khẩu phần cụ thể và công thức từng bước, và bạn có thể trò chuyện với một trợ lý AI. Ứng dụng dùng được bằng 16 ngôn ngữ: tiếng Anh, Việt, Tây Ban Nha, Pháp, Đức, Nhật, Trung giản thể, Trung phồn thể, Hàn, Thái, Indonesia, Mã Lai, Nga, Khmer, Miến Điện và Ả Rập. Đây là ứng dụng điện thoại, không có bản web.',
      },
    ],
    priceTitle: 'Cách tính giá',
    nutreePlanCell: 'Ứng dụng trả phí, bán theo gói đăng ký',
    nutreePlan:
      'Nutree là ứng dụng trả phí, bán theo gói đăng ký, và các tính năng của ứng dụng cần có gói này.',
    pricePointer: (name) =>
      `Giá thay đổi theo thời gian nên trang này không nêu con số nào. Gói và giá hiện tại của Nutree hiển thị trên trang cửa hàng ứng dụng (liên kết bên dưới); trang cửa hàng của ${name} nằm trong danh sách nguồn.`,
    nutreeStoresLabel: 'Nutree trên cửa hàng ứng dụng',
    suitsTitle: 'Ai hợp với ứng dụng nào',
    suitsCompetitor: (name) => `Hợp với ${name} nếu bạn…`,
    suitsNutree: 'Có thể hợp với Nutree nếu bạn…',
    faqTitle: 'Câu hỏi thường gặp',
    sourcesTitle: 'Nguồn',
    sourcesIntro: 'Mọi thông tin về đối thủ trên trang này đến từ các trang chính thức sau.',
    checked: (date) => `Kiểm tra ngày ${date}`,
    moreTitle: 'Xem thêm',
    allComparisons: 'Tất cả trang so sánh',
    calculatorsIntro: 'Chưa biết mục tiêu mỗi ngày của mình? Các công cụ tính này chạy ngay trên trình duyệt:',
    healthNote:
      'Số calo và macro từ bất kỳ ứng dụng nào cũng chỉ là ước tính, không phải lời khuyên y tế. Nếu bạn đang mang thai, dưới 18 tuổi, có bệnh lý hoặc từng có rối loạn ăn uống, hãy hỏi bác sĩ hoặc chuyên gia dinh dưỡng trước khi thay đổi cách ăn.',
    readComparison: 'Xem so sánh',
    breadcrumb: 'So sánh ứng dụng',
    index: {
      metaTitle: 'So sánh Nutree với các ứng dụng khác (2026) | Nutree',
      metaDescription:
        'Các trang so sánh Nutree với ứng dụng theo dõi dinh dưỡng khác. Mỗi trang nêu rõ điểm đối thủ mạnh hơn, dẫn nguồn chính thức và ngày kiểm tra.',
      h1: 'So sánh Nutree với các ứng dụng khác',
      intro:
        'Mỗi trang giúp bạn chọn, không phải để tuyên bố ai thắng. Thông tin về đối thủ chỉ lấy từ trang chính thức của họ, kèm ngày kiểm tra, và mỗi trang đều nêu những điểm đối thủ mạnh hơn.',
      note: 'Trang chỉ ghi lại những gì chính các ứng dụng nêu ra tại thời điểm kiểm tra. Hãy xem lại trang cửa hàng ứng dụng để biết thông tin mới nhất.',
    },
  },
  en: {
    status: { yes: 'Yes', no: 'No', unknown: 'Not stated', yesPaid: 'Yes, in a paid plan' },
    featureHeading: 'Feature',
    rows: {
      platforms: 'Platforms',
      photoLogging: 'Log a meal from a photo',
      barcodeScan: 'Barcode scan',
      textLogging: 'Describe a meal in words',
      voiceLogging: 'Log by voice',
      foodSearch: 'Search a food database',
      macros: 'Calories and macros',
      micronutrients: 'Vitamins and minerals',
      weeklyBudget: 'Weekly calorie budget that rebalances',
      mealIdeas: 'Meal ideas or planning',
      exerciseLogging: 'Workout and step logging',
      waterTracking: 'Water tracking',
      integrations: 'Connections to devices and other apps',
      languages: 'App languages (codes)',
      webApp: 'Web version',
      fasting: 'Intermittent-fasting tracker',
    },
    plansRow: 'Plans',
    appColumn: (name) => name,
    answerTitle: 'The short answer',
    glanceTitle: 'At a glance',
    glanceCaption:
      'Facts about each app come from its own pages (for the competitor, see the sources below). “Not stated” means those pages do not say, not that the app lacks the feature.',
    strongerTitle: (name) => `Where ${name} is stronger`,
    differentTitle: 'What Nutree does differently',
    differentIntro:
      'This section holds only what Nutree’s own pages state. Where they do not say whether the app does something, the table reads “not stated” instead of guessing.',
    differentPoints: [
      {
        title: 'Log from a photo, a barcode, your voice or a sentence',
        text: 'You can log a meal by taking a photo, scanning a barcode, speaking it or describing it in plain text, and you can also search the food database by name. The AI breaks the meal into ingredients and works out the macros, and you can edit the ingredients and portions afterwards.',
      },
      {
        title: 'A weekly calorie budget',
        text: 'Nutree plans with a weekly budget instead of seven identical days. Extra or unused calories are spread across the days still left in the week, with limits on how far a day can swing. Protein stays fixed while carbs and fat move. The original daily plan is a baseline, not a next-day reset.',
      },
      {
        title: 'Targets from your body and goal',
        text: 'Targets start from your body measurements, activity level and goal (cut, bulk or recomposition), using TDEE and weight-based macros (g per kg).',
      },
      {
        title: 'Meal suggestions, an AI assistant and 16 languages',
        text: 'Suggested meals come with portions and step-by-step recipes, and you can chat with an AI assistant. The app runs in 16 languages: English, Vietnamese, Spanish, French, German, Japanese, Simplified Chinese, Traditional Chinese, Korean, Thai, Indonesian, Malay, Russian, Khmer, Burmese and Arabic. It is a phone app only, with no web version.',
      },
    ],
    priceTitle: 'How the price model differs',
    nutreePlanCell: 'Paid app, sold by subscription',
    nutreePlan: 'Nutree is a paid app sold by subscription, and the app’s features need one.',
    pricePointer: (name) =>
      `Prices change, so this page quotes none. Nutree’s current plans are shown in its store listings (links below); ${name}’s listings are in the sources list.`,
    nutreeStoresLabel: 'Nutree in the stores',
    suitsTitle: 'Who each one suits',
    suitsCompetitor: (name) => `${name} may suit you if you…`,
    suitsNutree: 'Nutree may suit you if you…',
    faqTitle: 'Frequently asked questions',
    sourcesTitle: 'Sources',
    sourcesIntro: 'Everything said about the competitor on this page comes from these official pages.',
    checked: (date) => `Checked on ${date}`,
    moreTitle: 'More to read',
    allComparisons: 'All comparisons',
    calculatorsIntro: 'Not sure what your daily target should be? These calculators run in your browser:',
    healthNote:
      'Calorie and macro figures from any app are estimates, not medical advice. If you are pregnant, under 18, have a medical condition or a history of an eating disorder, ask a doctor or a registered dietitian before changing how you eat.',
    readComparison: 'Read the comparison',
    breadcrumb: 'App comparisons',
    index: {
      metaTitle: 'Nutree compared with other nutrition apps (2026)',
      metaDescription:
        'Pages that compare Nutree with other nutrition apps. Each says where the other app is stronger, cites its official pages and shows the date checked.',
      h1: 'Nutree compared with other nutrition apps',
      intro:
        'Each page is there to help you choose, not to declare a winner. What we say about another app comes only from its own pages, with the date we checked, and every page says where that app is stronger.',
      note: 'These pages record what the apps themselves state on the day checked. Open the store listings for the latest information.',
    },
  },
  es: {
    status: { yes: 'Sí', no: 'No', unknown: 'No indicado', yesPaid: 'Sí, en un plan de pago' },
    featureHeading: 'Función',
    rows: {
      platforms: 'Plataformas',
      photoLogging: 'Registrar una comida con una foto',
      barcodeScan: 'Escáner de códigos de barras',
      textLogging: 'Describir una comida con palabras',
      voiceLogging: 'Registro por voz',
      foodSearch: 'Buscar en una base de datos de alimentos',
      macros: 'Calorías y macros',
      micronutrients: 'Vitaminas y minerales',
      weeklyBudget: 'Presupuesto calórico semanal que se reequilibra',
      mealIdeas: 'Ideas o planificación de comidas',
      exerciseLogging: 'Registro de ejercicio y pasos',
      waterTracking: 'Control del agua',
      integrations: 'Conexión con dispositivos y otras apps',
      languages: 'Idiomas de la app (códigos)',
      webApp: 'Versión web',
      fasting: 'Registro de ayuno intermitente',
    },
    plansRow: 'Planes',
    appColumn: (name) => name,
    answerTitle: 'La respuesta corta',
    glanceTitle: 'De un vistazo',
    glanceCaption:
      'Los datos de cada app salen de sus propias páginas (para la competidora, consulta las fuentes más abajo). «No indicado» significa que esas páginas no lo dicen, no que la app carezca de la función.',
    strongerTitle: (name) => `En qué es más fuerte ${name}`,
    differentTitle: 'Qué hace Nutree de otra manera',
    differentIntro:
      'Esta sección recoge solo lo que dicen las propias páginas de Nutree. Cuando no indican si la app hace algo, la tabla pone «no indicado» en lugar de suponerlo.',
    differentPoints: [
      {
        title: 'Registrar con una foto, un código de barras, la voz o una frase',
        text: 'Puedes registrar una comida haciendo una foto, escaneando un código de barras, dictándola o describiéndola con texto, y también buscar en la base de datos de alimentos por nombre. La IA separa la comida en ingredientes y calcula los macros, y después puedes editar ingredientes y raciones.',
      },
      {
        title: 'Un presupuesto calórico semanal',
        text: 'Nutree planifica con un presupuesto para la semana en lugar de siete días idénticos. Las calorías de más o las que no usaste se reparten entre los días que quedan, con límites a cuánto puede variar un día. La proteína se mantiene fija y cambian los hidratos y las grasas. El plan diario original es una base, no un reinicio para el día siguiente.',
      },
      {
        title: 'Objetivos a partir de tu cuerpo y tu meta',
        text: 'Los objetivos parten de tus medidas, tu nivel de actividad y tu meta (definir, ganar volumen o recomposición), con TDEE y macros según el peso (g por kg).',
      },
      {
        title: 'Sugerencias de comidas, un asistente de IA y 16 idiomas',
        text: 'Las comidas sugeridas incluyen raciones y recetas paso a paso, y puedes conversar con un asistente de IA. La app funciona en 16 idiomas: inglés, vietnamita, español, francés, alemán, japonés, chino simplificado, chino tradicional, coreano, tailandés, indonesio, malayo, ruso, jemer, birmano y árabe. Es solo una app para el móvil, sin versión web.',
      },
    ],
    priceTitle: 'Cómo se plantea el precio',
    nutreePlanCell: 'App de pago, con suscripción',
    nutreePlan: 'Nutree es una app de pago que se vende por suscripción, y sus funciones requieren una.',
    pricePointer: (name) =>
      `Los precios cambian, así que esta página no cita ninguno. Los planes actuales de Nutree aparecen en sus fichas de las tiendas (enlaces abajo); las de ${name} están en la lista de fuentes.`,
    nutreeStoresLabel: 'Nutree en las tiendas',
    suitsTitle: 'A quién le conviene cada una',
    suitsCompetitor: (name) => `${name} puede irte bien si…`,
    suitsNutree: 'Nutree puede irte bien si…',
    faqTitle: 'Preguntas frecuentes',
    sourcesTitle: 'Fuentes',
    sourcesIntro: 'Todo lo que se dice de la competidora en esta página sale de estas páginas oficiales.',
    checked: (date) => `Consultado el ${date}`,
    moreTitle: 'Sigue leyendo',
    allComparisons: 'Todas las comparativas',
    calculatorsIntro: '¿No sabes cuál debería ser tu objetivo diario? Estas calculadoras funcionan en tu navegador:',
    healthNote:
      'Las cifras de calorías y macros de cualquier app son estimaciones, no consejo médico. Si estás embarazada, eres menor de 18 años, tienes una enfermedad o has tenido un trastorno de la conducta alimentaria, consulta con un médico o un dietista-nutricionista antes de cambiar tu forma de comer.',
    readComparison: 'Leer la comparativa',
    breadcrumb: 'Comparativas de apps',
    index: {
      metaTitle: 'Nutree frente a otras apps de nutrición (2026)',
      metaDescription:
        'Páginas que comparan Nutree con otras apps de nutrición. Cada una dice en qué es más fuerte la otra app, cita sus páginas oficiales y la fecha de consulta.',
      h1: 'Nutree frente a otras apps de nutrición',
      intro:
        'Cada página sirve para ayudarte a elegir, no para declarar un ganador. Lo que decimos de otra app sale solo de sus propias páginas, con la fecha en que las consultamos, y cada página señala en qué es más fuerte esa app.',
      note: 'Estas páginas recogen lo que las propias apps indican el día de la consulta. Abre las fichas de las tiendas para ver la información más reciente.',
    },
  },
  fr: {
    status: { yes: 'Oui', no: 'Non', unknown: 'Non précisé', yesPaid: 'Oui, dans une offre payante' },
    featureHeading: 'Fonction',
    rows: {
      platforms: 'Plateformes',
      photoLogging: 'Enregistrer un repas à partir d’une photo',
      barcodeScan: 'Scan de code-barres',
      textLogging: 'Décrire un repas avec des mots',
      voiceLogging: 'Saisie vocale',
      foodSearch: 'Recherche dans une base d’aliments',
      macros: 'Calories et macros',
      micronutrients: 'Vitamines et minéraux',
      weeklyBudget: 'Budget calorique hebdomadaire qui se rééquilibre',
      mealIdeas: 'Idées ou planification de repas',
      exerciseLogging: 'Suivi des séances et des pas',
      waterTracking: 'Suivi de l’eau',
      integrations: 'Connexion à des appareils et à d’autres applis',
      languages: 'Langues de l’appli (codes)',
      webApp: 'Version web',
      fasting: 'Suivi du jeûne intermittent',
    },
    plansRow: 'Offres',
    appColumn: (name) => name,
    answerTitle: 'La réponse courte',
    glanceTitle: 'En un coup d’œil',
    glanceCaption:
      'Les informations sur chaque appli viennent de ses propres pages (pour la concurrente, voir les sources plus bas). « Non précisé » signifie que ces pages n’en parlent pas, pas que l’appli n’a pas la fonction.',
    strongerTitle: (name) => `Là où ${name} est plus solide`,
    differentTitle: 'Ce que Nutree fait autrement',
    differentIntro:
      'Cette section ne reprend que ce que disent les pages de Nutree elles-mêmes. Quand elles ne disent pas si l’appli fait quelque chose, le tableau indique « non précisé » plutôt que de deviner.',
    differentPoints: [
      {
        title: 'Noter un repas avec une photo, un code-barres, la voix ou une phrase',
        text: 'Vous pouvez enregistrer un repas en le photographiant, en scannant un code-barres, en le dictant ou en le décrivant par écrit, et aussi chercher un aliment par son nom dans la base. L’IA découpe le repas en ingrédients et calcule les macros ; vous pouvez ensuite modifier les ingrédients et les portions.',
      },
      {
        title: 'Un budget calorique hebdomadaire',
        text: 'Nutree planifie avec un budget pour la semaine plutôt que sept jours identiques. Les calories en trop ou non utilisées sont réparties sur les jours restants, avec des limites à l’écart d’un jour à l’autre. Les protéines restent fixes, les glucides et les lipides bougent. Le plan quotidien d’origine est une base, pas une remise à zéro le lendemain.',
      },
      {
        title: 'Des objectifs construits sur votre corps et votre but',
        text: 'Les objectifs partent de vos mensurations, de votre niveau d’activité et de votre but (sèche, prise de masse ou recomposition), avec le TDEE et des macros calculées selon le poids (g par kg).',
      },
      {
        title: 'Des idées de repas, un assistant IA et 16 langues',
        text: 'Les repas suggérés viennent avec les portions et des recettes pas à pas, et vous pouvez discuter avec un assistant IA. L’appli fonctionne en 16 langues : anglais, vietnamien, espagnol, français, allemand, japonais, chinois simplifié, chinois traditionnel, coréen, thaï, indonésien, malais, russe, khmer, birman et arabe. C’est une appli pour téléphone uniquement, sans version web.',
      },
    ],
    priceTitle: 'Le modèle de prix en mots',
    nutreePlanCell: 'Appli payante, vendue par abonnement',
    nutreePlan: 'Nutree est une appli payante vendue par abonnement, et ses fonctions en demandent un.',
    pricePointer: (name) =>
      `Les prix changent, cette page n’en cite donc aucun. Les offres actuelles de Nutree figurent sur ses fiches des stores (liens ci-dessous) ; celles de ${name} sont dans la liste des sources.`,
    nutreeStoresLabel: 'Nutree dans les stores',
    suitsTitle: 'À qui convient chacune',
    suitsCompetitor: (name) => `${name} peut vous convenir si vous…`,
    suitsNutree: 'Nutree peut vous convenir si vous…',
    faqTitle: 'Questions fréquentes',
    sourcesTitle: 'Sources',
    sourcesIntro: 'Tout ce que cette page dit de la concurrente vient de ces pages officielles.',
    checked: (date) => `Consulté le ${date}`,
    moreTitle: 'À lire aussi',
    allComparisons: 'Tous les comparatifs',
    calculatorsIntro: 'Vous ne savez pas quel objectif viser chaque jour ? Ces calculateurs fonctionnent dans votre navigateur :',
    healthNote:
      'Les chiffres de calories et de macros de n’importe quelle appli sont des estimations, pas un avis médical. Si vous êtes enceinte, si vous avez moins de 18 ans, une maladie ou des antécédents de trouble du comportement alimentaire, demandez l’avis d’un médecin ou d’un diététicien avant de changer votre alimentation.',
    readComparison: 'Lire le comparatif',
    breadcrumb: 'Comparatifs d’applis',
    index: {
      metaTitle: 'Nutree face aux autres applis de nutrition (2026)',
      metaDescription:
        'Des pages qui comparent Nutree à d’autres applis de nutrition. Chacune dit où l’autre appli est plus solide, cite ses pages officielles et la date.',
      h1: 'Nutree face aux autres applis de nutrition',
      intro:
        'Chaque page sert à vous aider à choisir, pas à désigner un gagnant. Ce que nous disons d’une autre appli vient uniquement de ses propres pages, avec la date de consultation, et chaque page indique où cette appli est plus solide.',
      note: 'Ces pages reprennent ce que les applis indiquent elles-mêmes le jour de la consultation. Ouvrez les fiches des stores pour les informations les plus récentes.',
    },
  },
  de: {
    status: { yes: 'Ja', no: 'Nein', unknown: 'Nicht angegeben', yesPaid: 'Ja, in einem kostenpflichtigen Tarif' },
    featureHeading: 'Funktion',
    rows: {
      platforms: 'Plattformen',
      photoLogging: 'Mahlzeit per Foto erfassen',
      barcodeScan: 'Barcode-Scan',
      textLogging: 'Mahlzeit in Worten beschreiben',
      voiceLogging: 'Eingabe per Sprache',
      foodSearch: 'Suche in einer Lebensmitteldatenbank',
      macros: 'Kalorien und Makros',
      micronutrients: 'Vitamine und Mineralstoffe',
      weeklyBudget: 'Wochenbudget für Kalorien, das sich ausgleicht',
      mealIdeas: 'Mahlzeitenideen oder Planung',
      exerciseLogging: 'Training und Schritte erfassen',
      waterTracking: 'Wasser protokollieren',
      integrations: 'Verbindung mit Geräten und anderen Apps',
      languages: 'App-Sprachen (Kürzel)',
      webApp: 'Web-Version',
      fasting: 'Tracker für intermittierendes Fasten',
    },
    plansRow: 'Tarife',
    appColumn: (name) => name,
    answerTitle: 'Die kurze Antwort',
    glanceTitle: 'Auf einen Blick',
    glanceCaption:
      'Die Angaben zu jeder App stammen von ihren eigenen Seiten (beim Mitbewerber siehe die Quellen unten). „Nicht angegeben“ heißt, dass diese Seiten dazu nichts sagen, nicht, dass die App die Funktion nicht hat.',
    strongerTitle: (name) => `Wo ${name} stärker ist`,
    differentTitle: 'Was Nutree anders macht',
    differentIntro:
      'Dieser Abschnitt enthält nur, was die eigenen Seiten von Nutree angeben. Wo sie nicht sagen, ob die App etwas kann, steht in der Tabelle „nicht angegeben“, statt zu raten.',
    differentPoints: [
      {
        title: 'Erfassen per Foto, Barcode, Stimme oder Satz',
        text: 'Du kannst eine Mahlzeit per Foto, Barcode-Scan, Spracheingabe oder als Text beschreiben erfassen und außerdem die Lebensmitteldatenbank nach Namen durchsuchen. Die KI zerlegt die Mahlzeit in Zutaten und berechnet die Makros; Zutaten und Portionen kannst du danach anpassen.',
      },
      {
        title: 'Ein Kalorienbudget für die Woche',
        text: 'Nutree plant mit einem Wochenbudget statt mit sieben gleichen Tagen. Zu viele oder nicht genutzte Kalorien werden auf die restlichen Tage der Woche verteilt, mit Grenzen dafür, wie weit ein Tag abweichen darf. Protein bleibt fest, Kohlenhydrate und Fett bewegen sich. Der ursprüngliche Tagesplan ist eine Basis, kein Neustart am nächsten Tag.',
      },
      {
        title: 'Ziele aus deinem Körper und deinem Vorhaben',
        text: 'Die Ziele gehen von deinen Körperdaten, deinem Aktivitätsniveau und deinem Vorhaben aus (Definition, Aufbau oder Rekomposition) und nutzen TDEE sowie gewichtsbezogene Makros (g pro kg).',
      },
      {
        title: 'Mahlzeitenvorschläge, ein KI-Assistent und 16 Sprachen',
        text: 'Vorgeschlagene Mahlzeiten kommen mit Portionen und Rezepten Schritt für Schritt, und mit einem KI-Assistenten kannst du chatten. Die App läuft in 16 Sprachen: Englisch, Vietnamesisch, Spanisch, Französisch, Deutsch, Japanisch, vereinfachtes Chinesisch, traditionelles Chinesisch, Koreanisch, Thai, Indonesisch, Malaiisch, Russisch, Khmer, Birmanisch und Arabisch. Sie ist nur eine Handy-App, ohne Web-Version.',
      },
    ],
    priceTitle: 'Das Preismodell in Worten',
    nutreePlanCell: 'Kostenpflichtige App, im Abo',
    nutreePlan: 'Nutree ist eine kostenpflichtige App, die im Abo verkauft wird, und ihre Funktionen setzen eines voraus.',
    pricePointer: (name) =>
      `Preise ändern sich, deshalb nennt diese Seite keine. Die aktuellen Tarife von Nutree stehen in den Store-Einträgen (Links unten); die Einträge von ${name} findest du in der Quellenliste.`,
    nutreeStoresLabel: 'Nutree in den Stores',
    suitsTitle: 'Für wen was passt',
    suitsCompetitor: (name) => `${name} kann passen, wenn du …`,
    suitsNutree: 'Nutree kann passen, wenn du …',
    faqTitle: 'Häufige Fragen',
    sourcesTitle: 'Quellen',
    sourcesIntro: 'Alles, was diese Seite über den Mitbewerber sagt, stammt von diesen offiziellen Seiten.',
    checked: (date) => `Geprüft am ${date}`,
    moreTitle: 'Weiterlesen',
    allComparisons: 'Alle Vergleiche',
    calculatorsIntro: 'Du weißt noch nicht, wie dein Tagesziel aussehen soll? Diese Rechner laufen in deinem Browser:',
    healthNote:
      'Kalorien- und Makroangaben jeder App sind Schätzungen, keine medizinische Beratung. Wenn du schwanger bist, unter 18 bist, eine Erkrankung hast oder schon einmal eine Essstörung hattest, sprich vor einer Umstellung deiner Ernährung mit einer Ärztin, einem Arzt oder einer Ernährungsfachkraft.',
    readComparison: 'Zum Vergleich',
    breadcrumb: 'App-Vergleiche',
    index: {
      metaTitle: 'Nutree im Vergleich mit anderen Ernährungs-Apps (2026)',
      metaDescription:
        'Seiten, die Nutree mit anderen Ernährungs-Apps vergleichen. Jede nennt, wo die andere App stärker ist, belegt es mit offiziellen Seiten und zeigt das Prüfdatum.',
      h1: 'Nutree im Vergleich mit anderen Ernährungs-Apps',
      intro:
        'Jede Seite soll dir bei der Wahl helfen, nicht einen Sieger küren. Was wir über eine andere App sagen, stammt nur von ihren eigenen Seiten, mit dem Datum der Prüfung, und jede Seite nennt, wo diese App stärker ist.',
      note: 'Diese Seiten halten fest, was die Apps selbst am Prüftag angeben. Die aktuellsten Informationen findest du in den Store-Einträgen.',
    },
  },
  ja: {
    status: { yes: 'あり', no: 'なし', unknown: '記載なし', yesPaid: 'あり(有料プラン)' },
    featureHeading: '機能',
    rows: {
      platforms: '対応プラットフォーム',
      photoLogging: '写真から食事を記録',
      barcodeScan: 'バーコードスキャン',
      textLogging: '食事を文章で入力',
      voiceLogging: '音声で記録',
      foodSearch: '食品データベースの検索',
      macros: 'カロリーとPFC',
      micronutrients: 'ビタミン・ミネラル',
      weeklyBudget: '自動で調整される週間カロリー予算',
      mealIdeas: '食事の提案・献立',
      exerciseLogging: '運動と歩数の記録',
      waterTracking: '水分の記録',
      integrations: '機器や他のアプリとの連携',
      languages: 'アプリの対応言語(コード)',
      webApp: 'Web版',
      fasting: '断食(ファスティング)の記録',
    },
    plansRow: 'プラン',
    appColumn: (name) => name,
    answerTitle: '結論から',
    glanceTitle: 'ひと目で比較',
    glanceCaption:
      '各アプリの情報は、そのアプリ自身のページに書かれていることだけに基づいています(競合アプリについては下の出典を参照)。「記載なし」は、そのページに書かれていないという意味で、機能がないという意味ではありません。',
    strongerTitle: (name) => `${name}が優れている点`,
    differentTitle: 'Nutreeの違い',
    differentIntro:
      'ここではNutree自身のページに書かれていることだけを挙げています。アプリができるかどうかが書かれていない項目は、推測せず表で「記載なし」としています。',
    differentPoints: [
      {
        title: '写真・バーコード・音声・一文で記録',
        text: '食事は、写真を撮る、バーコードをスキャンする、声で入力する、文章で説明する、のいずれかで記録でき、食品データベースを名前で検索することもできます。AIが食事を食材ごとに分けてPFCを計算し、あとから食材や量を修正できます。',
      },
      {
        title: '1週間単位のカロリー予算',
        text: 'Nutreeは同じ7日間ではなく、1週間の予算で計画します。食べすぎた分や使わなかった分は残りの日に配分され、1日あたりの変動幅には上限があります。たんぱく質は固定で、炭水化物と脂質が動きます。最初の1日の計画は基準であり、翌日にリセットされるわけではありません。',
      },
      {
        title: '体と目的から決まる目標',
        text: '目標は、体の数値、活動量、目的(減量・増量・リコンプ)から出発し、TDEEと体重あたりのPFC(g/kg)を使います。',
      },
      {
        title: '食事の提案、AIアシスタント、16言語',
        text: '提案される食事には分量と手順つきのレシピがあり、AIアシスタントとチャットもできます。アプリは16言語で使えます。英語、ベトナム語、スペイン語、フランス語、ドイツ語、日本語、簡体字中国語、繁体字中国語、韓国語、タイ語、インドネシア語、マレー語、ロシア語、クメール語、ビルマ語、アラビア語です。スマートフォン専用のアプリで、Web版はありません。',
      },
    ],
    priceTitle: '料金の考え方',
    nutreePlanCell: '有料アプリ(サブスクリプション制)',
    nutreePlan: 'Nutreeはサブスクリプションで提供される有料アプリで、アプリの機能を使うには登録が必要です。',
    pricePointer: (name) =>
      `価格は変わるため、このページでは金額を載せていません。Nutreeの現在のプランはストアのページ(下のリンク)に表示されます。${name}のストアページは出典の一覧にあります。`,
    nutreeStoresLabel: 'ストアのNutree',
    suitsTitle: 'それぞれが向いている人',
    suitsCompetitor: (name) => `${name}が向いている人`,
    suitsNutree: 'Nutreeが向いているかもしれない人',
    faqTitle: 'よくある質問',
    sourcesTitle: '出典',
    sourcesIntro: 'このページで競合アプリについて述べていることは、すべて次の公式ページに基づいています。',
    checked: (date) => `${date}に確認`,
    moreTitle: '関連ページ',
    allComparisons: '比較ページの一覧',
    calculatorsIntro: '1日の目標がわからない方へ。次の計算ツールはブラウザ上で使えます。',
    healthNote:
      'どのアプリが示すカロリーやPFCの数値も目安であり、医療上のアドバイスではありません。妊娠中の方、18歳未満の方、持病のある方、摂食障害の経験がある方は、食事を変える前に医師や管理栄養士に相談してください。',
    readComparison: '比較を読む',
    breadcrumb: 'アプリの比較',
    index: {
      metaTitle: 'Nutreeと他の栄養管理アプリの比較(2026年)',
      metaDescription:
        'Nutreeと他の栄養管理アプリを比べるページです。相手のアプリが優れている点も明記し、公式ページを出典として確認日を示します。',
      h1: 'Nutreeと他の栄養管理アプリの比較',
      intro:
        'どのページも、勝ち負けを決めるためではなく、選ぶ助けになるためのものです。他のアプリについて書くことは、そのアプリ自身のページと確認日に基づき、各ページで相手が優れている点も挙げます。',
      note: 'これらのページは、確認した日にアプリ自身が示していた内容を記録したものです。最新の情報はストアのページでご確認ください。',
    },
  },
  zh: {
    status: { yes: '有', no: '没有', unknown: '未说明', yesPaid: '有(付费方案)' },
    featureHeading: '功能',
    rows: {
      platforms: '平台',
      photoLogging: '拍照记录饮食',
      barcodeScan: '扫描条形码',
      textLogging: '用文字描述一餐',
      voiceLogging: '语音记录',
      foodSearch: '搜索食物数据库',
      macros: '热量与宏量营养素',
      micronutrients: '维生素与矿物质',
      weeklyBudget: '自动重新平衡的每周热量预算',
      mealIdeas: '饮食建议或计划',
      exerciseLogging: '运动与步数记录',
      waterTracking: '饮水记录',
      integrations: '与设备和其他应用连接',
      languages: '应用语言(代码)',
      webApp: '网页版',
      fasting: '间歇性断食记录',
    },
    plansRow: '方案',
    appColumn: (name) => name,
    answerTitle: '简短回答',
    glanceTitle: '一表看懂',
    glanceCaption:
      '每款应用的信息都来自它自己的页面(竞品请见下方来源)。“未说明”表示这些页面没有提到,并不表示应用没有这项功能。',
    strongerTitle: (name) => `${name} 更强的地方`,
    differentTitle: 'Nutree 的不同之处',
    differentIntro: '这一部分只写 Nutree 自己的页面明确说明的内容。页面没有说明某项功能时,表格里写“未说明”,而不是猜测。',
    differentPoints: [
      {
        title: '用照片、条形码、语音或一句话记录',
        text: '你可以拍照、扫描条形码、用语音或文字描述来记录一餐,也可以按名称搜索食物数据库。AI 会把这一餐拆成各种食材并算出宏量营养素,之后你还可以修改食材和份量。',
      },
      {
        title: '按周计算的热量预算',
        text: 'Nutree 按一周的预算来规划,而不是七天一模一样。吃多了或没吃完的热量会分摊到本周剩下的日子,每天的浮动也有上限。蛋白质保持不变,碳水和脂肪会调整。最初的每日计划只是基准,不是第二天的重置点。',
      },
      {
        title: '根据你的身体和目标设定',
        text: '目标从你的身体数据、活动量和目的(减脂、增肌或体重重组)出发,使用 TDEE 和按体重计算的宏量营养素(每公斤克数)。',
      },
      {
        title: '饮食建议、AI 助手与 16 种语言',
        text: '推荐的餐食附带份量和分步食谱,你还可以和 AI 助手聊天。应用支持 16 种语言:英语、越南语、西班牙语、法语、德语、日语、简体中文、繁体中文、韩语、泰语、印尼语、马来语、俄语、高棉语、缅甸语和阿拉伯语。它只有手机应用,没有网页版。',
      },
    ],
    priceTitle: '收费方式',
    nutreePlanCell: '付费应用,订阅制',
    nutreePlan: 'Nutree 是以订阅方式销售的付费应用,使用应用的功能需要订阅。',
    pricePointer: (name) =>
      `价格会变动,所以本页不列出任何金额。Nutree 当前的方案显示在它的应用商店页面(见下方链接);${name} 的商店页面在来源列表中。`,
    nutreeStoresLabel: '应用商店里的 Nutree',
    suitsTitle: '各适合哪类人',
    suitsCompetitor: (name) => `${name} 可能适合你,如果你……`,
    suitsNutree: 'Nutree 可能适合你,如果你……',
    faqTitle: '常见问题',
    sourcesTitle: '来源',
    sourcesIntro: '本页对竞品的所有说明,都来自下列官方页面。',
    checked: (date) => `查阅于 ${date}`,
    moreTitle: '延伸阅读',
    allComparisons: '全部对比页面',
    calculatorsIntro: '不知道自己每天的目标该是多少?下面这些计算器直接在浏览器里运行:',
    healthNote:
      '任何应用给出的热量和宏量营养素数字都只是估算,不是医疗建议。如果你正在怀孕、未满 18 岁、患有疾病或曾有进食障碍,请在改变饮食方式前咨询医生或注册营养师。',
    readComparison: '阅读对比',
    breadcrumb: '应用对比',
    index: {
      metaTitle: 'Nutree 与其他营养应用对比(2026)',
      metaDescription: '把 Nutree 与其他营养管理应用放在一起比较的页面。每页都会写出对方更强的地方,引用官方页面并标明查阅日期。',
      h1: 'Nutree 与其他营养应用对比',
      intro:
        '每个页面都是为了帮你做选择,而不是宣布谁赢。我们对其他应用的说明只来自它们自己的页面,并标明查阅日期,每页也都会写出对方更强的地方。',
      note: '这些页面记录的是各应用在查阅当天自己写明的内容。最新信息请以应用商店页面为准。',
    },
  },
};
