import type { FoodCategory, FoodItem, FoodLocale } from './types';

export interface FoodLocaleCopy {
  langTag: string;
  hubTitle: string;
  hubMetaTitle: string;
  hubMetaDescription: string;
  hubIntro: string;
  searchPlaceholder: string;
  allCategories: string;
  categories: Record<FoodCategory, string>;
  perServing: string;
  per100g: string;
  customGramsLabel: string;
  servingMultiplierLabel: string;
  caloriesLabel: string;
  proteinLabel: string;
  carbsLabel: string;
  fatLabel: string;
  fiberLabel: string;
  dailyBudgetPct: (pct: number) => string;
  activityHeading: string;
  walkingLabel: (mins: number) => string;
  runningLabel: (mins: number) => string;
  activityFootnote: string;
  nutritionTableHeading: string;
  nutrientCol: string;
  sourceLabel: string;
  tipHeading: string;
  relatedHeading: string;
  readDeepDive: string;
  ctaHeading: string;
  ctaBody: string;
  tdeeLinkLabel: string;
  tdeePath: string;
  breadcrumbHome: string;
  breadcrumbHub: string;
  itemMetaTitle: (item: FoodItem) => string;
  itemMetaDescription: (item: FoodItem) => string;
  itemH1: (item: FoodItem) => string;
  itemFaq: (item: FoodItem) => Array<{ question: string; answer: string }>;
}

function per100(val: number, grams: number): number {
  return Math.round((val / grams) * 100);
}

export const FOOD_LOCALE_COPY: Record<FoodLocale, FoodLocaleCopy> = {
  vi: {
    langTag: 'vi',
    hubTitle: 'Tra cứu calo thực phẩm & món ăn Việt Nam',
    hubMetaTitle: 'Tra cứu calo thực phẩm: 50+ món Việt, đạm & macro | Nutree',
    hubMetaDescription:
      'Tra cứu nhanh calo, đạm, tinh bột, chất béo của 50+ món Việt và thực phẩm phổ biến. Tự đổi khẩu phần theo gram, nguồn USDA & Viện Dinh dưỡng.',
    hubIntro:
      'Chọn bất kỳ món ăn hoặc thực phẩm nào bên dưới để tính calo, protein, carb, chất béo theo khẩu phần thực tế hoặc số gram tùy chỉnh. Dữ liệu tổng hợp từ USDA FoodData Central, Viện Dinh dưỡng Quốc gia và tập dữ liệu ẩn danh 340.000+ bữa ăn trên Nutree.',
    searchPlaceholder: 'Tìm món ăn (phở bò, cơm tấm, ức gà, trà sữa...)',
    allCategories: 'Tất cả',
    categories: {
      dishes: 'Món Việt ăn hằng ngày',
      protein: 'Thịt, cá, trứng & đạm',
      carbs: 'Cơm, khoai & tinh bột',
      'fruits-veg': 'Trái cây & rau củ',
      'drinks-snacks': 'Đồ uống & ăn vặt',
    },
    perServing: '1 khẩu phần',
    per100g: 'Mỗi 100 g',
    customGramsLabel: 'Tùy chỉnh khối lượng (g)',
    servingMultiplierLabel: 'Chọn nhanh khẩu phần',
    caloriesLabel: 'Năng lượng',
    proteinLabel: 'Đạm (Protein)',
    carbsLabel: 'Tinh bột (Carb)',
    fatLabel: 'Chất béo (Fat)',
    fiberLabel: 'Chất xơ',
    dailyBudgetPct: (pct) => `Chiếm khoảng ${pct}% mức 2.000 kcal/ngày`,
    activityHeading: 'Thời gian vận động ước tính để tiêu hao',
    walkingLabel: (mins) => `Đi bộ nhanh (~5 km/h): ~${mins} phút`,
    runningLabel: (mins) => `Chạy bộ nhẹ (~8 km/h): ~${mins} phút`,
    activityFootnote: 'Ước tính theo hệ số MET chuẩn (Ainsworth) cho người trưởng thành 65 kg.',
    nutritionTableHeading: 'Bảng thành phần dinh dưỡng chi tiết',
    nutrientCol: 'Thành phần',
    sourceLabel: 'Nguồn tham chiếu',
    tipHeading: 'Góc nhìn dinh dưỡng thực tế',
    relatedHeading: 'Các món cùng nhóm để so sánh nhanh',
    readDeepDive: 'Đọc bài phân tích chi tiết khẩu phần →',
    ctaHeading: 'Chụp ảnh bữa ăn — biết calo trong 3 giây',
    ctaBody:
      'Nutree nhận diện hàng nghìn món ăn từ khắp nơi trên thế giới và cân đối Ngân sách Calo Tuần để bạn ăn ngon mà vẫn giữ đúng tiến độ.',
    tdeeLinkLabel: 'Tính hạn mức calo ngày (TDEE) →',
    tdeePath: '/tinh-tdee',
    breadcrumbHome: 'Nutree',
    breadcrumbHub: 'Tra cứu calo',
    itemMetaTitle: (item) => `${item.name} bao nhiêu calo? (${item.kcal} kcal) | Nutree`,
    itemMetaDescription: (item) =>
      `${item.name} (${item.servingLabel}) có khoảng ${item.kcal} kcal, ${item.proteinG}g đạm, ${item.carbsG}g carb và ${item.fatG}g chất béo. Đổi số gram tính calo ngay.`,
    itemH1: (item) => `${item.name} bao nhiêu calo?`,
    itemFaq: (item) => [
      {
        question: `1 phần ${item.name.toLowerCase()} bao nhiêu calo?`,
        answer: `1 khẩu phần ${item.name.toLowerCase()} (${item.servingLabel}) cung cấp khoảng ${item.kcal} kcal, gồm ${item.proteinG} g đạm, ${item.carbsG} g tinh bột và ${item.fatG} g chất béo (nguồn: ${item.source}).`,
      },
      {
        question: `100 g ${item.name.toLowerCase()} có bao nhiêu calo?`,
        answer: `Quy đổi theo 100 g, ${item.name.toLowerCase()} chứa khoảng ${per100(item.kcal, item.servingGrams)} kcal. Con số thực tế có thể dao động tùy cách chế biến, dầu mỡ và nước chấm.`,
      },
      {
        question: `Đang giảm cân có ăn được ${item.name.toLowerCase()} không?`,
        answer: `Hoàn toàn được nếu tổng năng lượng cả tuần vẫn nằm trong mức thâm hụt phù hợp. ${item.tip}`,
      },
    ],
  },
  en: {
    langTag: 'en',
    hubTitle: 'Food Calorie & Macro Database',
    hubMetaTitle: 'Food Calorie Database: Macros & Grams Calculator | Nutree',
    hubMetaDescription:
      'Look up calories, protein, carbs, fat, and fiber for everyday foods. Adjust serving size or grams instantly with USDA FoodData Central references.',
    hubIntro:
      'Select any food below to check calories, protein, carbs, fat, and fiber by serving or custom gram weight. Values are sourced from USDA FoodData Central and Nutree anonymized food references.',
    searchPlaceholder: 'Search foods (chicken breast, egg, rice, pho...)',
    allCategories: 'All',
    categories: {
      dishes: 'Popular Meals',
      protein: 'Protein & Meats',
      carbs: 'Grains & Carbs',
      'fruits-veg': 'Fruits & Veggies',
      'drinks-snacks': 'Drinks & Snacks',
    },
    perServing: '1 serving',
    per100g: 'Per 100 g',
    customGramsLabel: 'Custom weight (g)',
    servingMultiplierLabel: 'Quick serving size',
    caloriesLabel: 'Calories',
    proteinLabel: 'Protein',
    carbsLabel: 'Carbs',
    fatLabel: 'Fat',
    fiberLabel: 'Fiber',
    dailyBudgetPct: (pct) => `About ${pct}% of a 2,000 kcal daily reference`,
    activityHeading: 'Estimated activity time to burn',
    walkingLabel: (mins) => `Brisk walking (5 km/h): ~${mins} min`,
    runningLabel: (mins) => `Light jogging (8 km/h): ~${mins} min`,
    activityFootnote: 'Estimated using standard Ainsworth MET values for a 65 kg adult.',
    nutritionTableHeading: 'Detailed Nutrition Facts',
    nutrientCol: 'Nutrient',
    sourceLabel: 'Reference source',
    tipHeading: 'Practical nutrition note',
    relatedHeading: 'Compare similar foods',
    readDeepDive: 'Read full portion breakdown →',
    ctaHeading: 'Snap a photo to log calories in 3 seconds',
    ctaBody:
      'Track everyday meals and balance your Weekly Calorie Budget with Nutree — built for real life, not crash diets.',
    tdeeLinkLabel: 'Calculate your daily TDEE →',
    tdeePath: '/en/tdee-calculator',
    breadcrumbHome: 'Nutree',
    breadcrumbHub: 'Food Calories',
    itemMetaTitle: (item) => `${item.name} Calories: ${item.kcal} kcal & Macros | Nutree`,
    itemMetaDescription: (item) =>
      `${item.name} (${item.servingLabel}) has ${item.kcal} kcal, ${item.proteinG}g protein, ${item.carbsG}g carbs, and ${item.fatG}g fat. Adjust grams to calculate macros.`,
    itemH1: (item) => `Calories in ${item.name}`,
    itemFaq: (item) => [
      {
        question: `How many calories are in ${item.name.toLowerCase()}?`,
        answer: `One serving of ${item.name.toLowerCase()} (${item.servingLabel}) contains about ${item.kcal} kcal, with ${item.proteinG} g protein, ${item.carbsG} g carbs, and ${item.fatG} g fat (source: ${item.source}).`,
      },
      {
        question: `How many calories are in 100 g of ${item.name.toLowerCase()}?`,
        answer: `Per 100 g, ${item.name.toLowerCase()} provides approximately ${per100(item.kcal, item.servingGrams)} kcal. Actual values vary with cooking oil, sauces, and preparation.`,
      },
      {
        question: `Is ${item.name.toLowerCase()} good for weight loss?`,
        answer: `Yes, it can fit a calorie-deficit plan when portioned within your weekly calorie budget. ${item.tip}`,
      },
    ],
  },
  ja: {
    langTag: 'ja',
    hubTitle: '食品カロリー・PFCデータベース',
    hubMetaTitle: '食品カロリー・PFC一覧：グラム計算ツール | Nutree',
    hubMetaDescription:
      '定番の日本食・食材のカロリー、タンパク質、脂質、炭水化物を即座に計算。100g・1人前換算、文部科学省食品成分表・USDA参照。',
    hubIntro:
      '食品を選ぶだけで、1人前または好きなグラム数でのカロリー・PFCバランス（タンパク質・脂質・炭水化物）を瞬時に計算できます。',
    searchPlaceholder: '食品を検索（白米、鶏むね肉、ラーメン、納豆...）',
    allCategories: 'すべて',
    categories: {
      dishes: '定番メニュー',
      protein: '肉・魚・卵・大豆',
      carbs: 'ご飯・麺・いも',
      'fruits-veg': '果物・野菜',
      'drinks-snacks': '飲み物・間食',
    },
    perServing: '1食分',
    per100g: '100gあたり',
    customGramsLabel: 'グラム数を指定 (g)',
    servingMultiplierLabel: '量の目安',
    caloriesLabel: 'カロリー',
    proteinLabel: 'タンパク質 (P)',
    carbsLabel: '炭水化物 (C)',
    fatLabel: '脂質 (F)',
    fiberLabel: '食物繊維',
    dailyBudgetPct: (pct) => `1日2,000 kcal目安の約${pct}%`,
    activityHeading: '消費に必要な運動時間の目安',
    walkingLabel: (mins) => `早歩き (5 km/h)：約${mins}分`,
    runningLabel: (mins) => `軽いジョギング (8 km/h)：約${mins}分`,
    activityFootnote: '体重65 kgの成人を基準とした標準METs値による推計です。',
    nutritionTableHeading: '栄養成分の詳細',
    nutrientCol: '栄養素',
    sourceLabel: '参照データ',
    tipHeading: '実践的な栄養ポイント',
    relatedHeading: '近いカテゴリの食品を比較',
    readDeepDive: '詳しい解説記事を見る →',
    ctaHeading: '写真を撮るだけで3秒カロリー記録',
    ctaBody: 'Nutreeなら毎日の食事を写真で自動記録。1週間単位のカロリー予算で無理なく続けられます。',
    tdeeLinkLabel: '1日の消費カロリー（TDEE）を計算 →',
    tdeePath: '/ja/tdee-calculator',
    breadcrumbHome: 'Nutree',
    breadcrumbHub: '食品カロリー',
    itemMetaTitle: (item) => `${item.name}のカロリーは${item.kcal} kcal｜PFC・グラム計算 | Nutree`,
    itemMetaDescription: (item) =>
      `${item.name}（${item.servingLabel}）は${item.kcal} kcal、タンパク質${item.proteinG}g、脂質${item.fatG}g、炭水化物${item.carbsG}g。グラム変更で即計算。`,
    itemH1: (item) => `${item.name}のカロリーとPFCバランス`,
    itemFaq: (item) => [
      {
        question: `${item.name}1食あたりのカロリーは？`,
        answer: `${item.name}（${item.servingLabel}）は約${item.kcal} kcalで、タンパク質${item.proteinG} g、炭水化物${item.carbsG} g、脂質${item.fatG} gを含みます（参照：${item.source}）。`,
      },
      {
        question: `${item.name}100gあたり何kcalですか？`,
        answer: `100g換算では約${per100(item.kcal, item.servingGrams)} kcalです。調理油やトッピングにより変動します。`,
      },
      {
        question: `ダイエット中に${item.name}を食べても大丈夫？`,
        answer: `週間カロリー予算の範囲内であれば問題ありません。${item.tip}`,
      },
    ],
  },
  ko: {
    langTag: 'ko',
    hubTitle: '음식 칼로리 & 탄단지 데이터베이스',
    hubMetaTitle: '음식 칼로리·탄단지 계산기: 100g·1인분 조회 | Nutree',
    hubMetaDescription:
      '한국인이 자주 먹는 음식과 식재료의 칼로리, 단백질, 탄수화물, 지방을 1인분·그램 단위로 바로 계산하세요. 식약처·USDA 기준.',
    hubIntro:
      '음식을 선택하면 1인분 또는 원하는 그램(g) 수에 맞춰 칼로리와 탄단지(탄수화물·단백질·지방)를 즉시 계산합니다.',
    searchPlaceholder: '음식 검색 (닭가슴살, 흰쌀밥, 김치찌개, 고구마...)',
    allCategories: '전체',
    categories: {
      dishes: '한식·외식 메뉴',
      protein: '단백질·육류·계란',
      carbs: '밥·면·탄수화물',
      'fruits-veg': '과일·채소',
      'drinks-snacks': '음료·간식',
    },
    perServing: '1인분 기준',
    per100g: '100g 기준',
    customGramsLabel: '직접 그램 입력 (g)',
    servingMultiplierLabel: '빠른 분량 선택',
    caloriesLabel: '칼로리',
    proteinLabel: '단백질',
    carbsLabel: '탄수화물',
    fatLabel: '지방',
    fiberLabel: '식이섬유',
    dailyBudgetPct: (pct) => `하루 2,000 kcal 기준 약 ${pct}%`,
    activityHeading: '소모에 필요한 예상 운동 시간',
    walkingLabel: (mins) => `빠르게 걷기 (5 km/h): 약 ${mins}분`,
    runningLabel: (mins) => `가벼운 러닝 (8 km/h): 약 ${mins}분`,
    activityFootnote: '체중 65 kg 성인 기준 표준 MET 계수로 계산한 추정치입니다.',
    nutritionTableHeading: '상세 영양성분표',
    nutrientCol: '영양소',
    sourceLabel: '참고 출처',
    tipHeading: '실전 식단 포인트',
    relatedHeading: '비슷한 음식 칼로리 비교',
    readDeepDive: '상세 가이드 보기 →',
    ctaHeading: '사진 한 장으로 3초 만에 칼로리 기록',
    ctaBody: 'Nutree로 일상 식단과 주간 칼로리 예산을 편하게 관리해 보세요.',
    tdeeLinkLabel: '내 하루 권장 칼로리(TDEE) 계산 →',
    tdeePath: '/ko/tdee-calculator',
    breadcrumbHome: 'Nutree',
    breadcrumbHub: '음식 칼로리',
    itemMetaTitle: (item) => `${item.name} 칼로리 ${item.kcal} kcal · 탄단지 계산 | Nutree`,
    itemMetaDescription: (item) =>
      `${item.name} (${item.servingLabel}) 칼로리는 ${item.kcal} kcal, 단백질 ${item.proteinG}g, 탄수화물 ${item.carbsG}g, 지방 ${item.fatG}g입니다. 그램별 즉시 계산.`,
    itemH1: (item) => `${item.name} 칼로리와 영양성분`,
    itemFaq: (item) => [
      {
        question: `${item.name} 1인분은 몇 칼로리인가요?`,
        answer: `${item.name} (${item.servingLabel})은 약 ${item.kcal} kcal이며 단백질 ${item.proteinG} g, 탄수화물 ${item.carbsG} g, 지방 ${item.fatG} g을 포함합니다 (출처: ${item.source}).`,
      },
      {
        question: `${item.name} 100g당 칼로리는 얼마인가요?`,
        answer: `100g 기준으로 환산하면 약 ${per100(item.kcal, item.servingGrams)} kcal이며 조리 기름과 양념에 따라 달라질 수 있습니다.`,
      },
      {
        question: `다이어트할 때 ${item.name} 먹어도 되나요?`,
        answer: `주간 칼로리 예산 안에서 분량을 조절하면 충분히 즐길 수 있습니다. ${item.tip}`,
      },
    ],
  },
  es: {
    langTag: 'es',
    hubTitle: 'Base de Datos de Calorías y Macros',
    hubMetaTitle: 'Tabla de Calorías y Macros: Calculadora por Gramos | Nutree',
    hubMetaDescription:
      'Consulta calorías, proteína, carbohidratos y grasas de alimentos diarios. Ajusta gramos o porciones al instante con datos de USDA.',
    hubIntro:
      'Selecciona cualquier alimento para calcular calorías, proteína, carbohidratos, grasa y fibra por porción o por gramos personalizados.',
    searchPlaceholder: 'Buscar alimento (pollo, huevo, arroz, aguacate...)',
    allCategories: 'Todos',
    categories: {
      dishes: 'Platos populares',
      protein: 'Proteínas y carnes',
      carbs: 'Granos y carbohidratos',
      'fruits-veg': 'Frutas y verduras',
      'drinks-snacks': 'Bebidas y snacks',
    },
    perServing: '1 porción',
    per100g: 'Por 100 g',
    customGramsLabel: 'Peso personalizado (g)',
    servingMultiplierLabel: 'Porción rápida',
    caloriesLabel: 'Calorías',
    proteinLabel: 'Proteína',
    carbsLabel: 'Carbohidratos',
    fatLabel: 'Grasas',
    fiberLabel: 'Fibra',
    dailyBudgetPct: (pct) => `Aprox. ${pct}% de una referencia diaria de 2.000 kcal`,
    activityHeading: 'Tiempo estimado de actividad para quemarlo',
    walkingLabel: (mins) => `Caminata rápida (5 km/h): ~${mins} min`,
    runningLabel: (mins) => `Trote ligero (8 km/h): ~${mins} min`,
    activityFootnote: 'Estimación basada en valores MET estándar (Ainsworth) para un adulto de 65 kg.',
    nutritionTableHeading: 'Información nutricional detallada',
    nutrientCol: 'Nutriente',
    sourceLabel: 'Fuente de referencia',
    tipHeading: 'Nota práctica de nutrición',
    relatedHeading: 'Comparar alimentos similares',
    readDeepDive: 'Ver análisis detallado →',
    ctaHeading: 'Escanea tu comida y calcula calorías en 3 segundos',
    ctaBody:
      'Lleva tu presupuesto semanal de calorías con Nutree sin dietas extremas ni culpa.',
    tdeeLinkLabel: 'Calcula tu gasto calórico diario (TDEE) →',
    tdeePath: '/es/tdee-calculator',
    breadcrumbHome: 'Nutree',
    breadcrumbHub: 'Calorías de alimentos',
    itemMetaTitle: (item) => `Calorías de ${item.name}: ${item.kcal} kcal y macros | Nutree`,
    itemMetaDescription: (item) =>
      `${item.name} (${item.servingLabel}) aporta ${item.kcal} kcal, ${item.proteinG}g proteína, ${item.carbsG}g carbohidratos y ${item.fatG}g grasa. Ajusta gramos aquí.`,
    itemH1: (item) => `¿Cuántas calorías tiene ${item.name.toLowerCase()}?`,
    itemFaq: (item) => [
      {
        question: `¿Cuántas calorías tiene ${item.name.toLowerCase()}?`,
        answer: `Una porción de ${item.name.toLowerCase()} (${item.servingLabel}) aporta aproximadamente ${item.kcal} kcal, con ${item.proteinG} g de proteína, ${item.carbsG} g de carbohidratos y ${item.fatG} g de grasa (fuente: ${item.source}).`,
      },
      {
        question: `¿Cuántas calorías tiene 100 g de ${item.name.toLowerCase()}?`,
        answer: `Por cada 100 g aporta cerca de ${per100(item.kcal, item.servingGrams)} kcal. El valor exacto varía según el aceite y la preparación.`,
      },
      {
        question: `¿Puedo comer ${item.name.toLowerCase()} si quiero bajar de peso?`,
        answer: `Sí, siempre que encaje dentro de tu presupuesto semanal de calorías. ${item.tip}`,
      },
    ],
  },
};
