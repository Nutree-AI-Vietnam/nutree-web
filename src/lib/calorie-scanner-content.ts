import { SITE_CONFIG } from './constants';
import { HOME_APP_FEATURE_LIST } from './home-faq-content';
import { CALORIE_SCANNER_ES } from './calorie-scanner-es';
import { ORGANIZATION_ID, organization } from './structured-data';

/** The scanner exists in Vietnamese, English and Spanish. It is not a calculator in CALCULATOR_PATHS. */
export type ScannerLocale = 'vi' | 'en' | 'es';

export const CALORIE_SCANNER_PATH: Record<ScannerLocale, string> = {
  vi: '/app-scan-calo',
  en: '/en/ai-calorie-scanner',
  es: '/es/ai-calorie-scanner',
};

/** Name and one-line description on the tools index. The name is an existing anchor for this URL. */
export const CALORIE_SCANNER_HUB: Record<ScannerLocale, { name: string; summary: string }> = {
  vi: {
    name: 'App scan calo bằng hình ảnh của Nutree',
    summary: 'Chụp ảnh món ăn, quét mã vạch hoặc nhãn dinh dưỡng để ước tính calo và macro.',
  },
  en: {
    name: 'AI Calorie Scanner',
    summary: 'Scan a meal photo, a barcode, or a nutrition label to estimate calories and macros.',
  },
  es: {
    name: 'Escáner de calorías con IA',
    summary: 'Haz una foto del plato, escanea un código de barras o una etiqueta para estimar calorías y macros.',
  },
};

export const CALORIE_SCANNER_ALTERNATES: Record<string, string> = {
  vi: CALORIE_SCANNER_PATH.vi,
  en: CALORIE_SCANNER_PATH.en,
  es: CALORIE_SCANNER_PATH.es,
  'x-default': CALORIE_SCANNER_PATH.en,
};

export function isScannerLocale(language: string): language is ScannerLocale {
  return language === 'vi' || language === 'en' || language === 'es';
}

export function calorieScannerFromPath(pathname: string | null | undefined): ScannerLocale | undefined {
  if (!pathname) return undefined;
  const path = pathname.split('?')[0].split('#')[0].replace(/\/$/, '') || '/';
  if (path === CALORIE_SCANNER_PATH.vi) return 'vi';
  if (path === CALORIE_SCANNER_PATH.en) return 'en';
  if (path === CALORIE_SCANNER_PATH.es) return 'es';
  return undefined;
}

export interface ScannerModeCard {
  id: 'photo' | 'barcode' | 'label' | 'voice';
  title: string;
  tagline: string;
  description: string;
  bestFor: string;
}

export interface ScannerTableRow {
  scenario: string;
  mode: string;
  why: string;
}

export interface ScannerFaqItem {
  question: string;
  answer: string;
}

export interface CalorieScannerContent {
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  breadcrumbHome: string;
  breadcrumbCurrent: string;
  badge: string;
  h1: string;
  lead: string;
  primaryCta: string;
  orDownload: string;
  highlights: readonly string[];
  modesEyebrow: string;
  modesTitle: string;
  modesSubtitle: string;
  modes: readonly ScannerModeCard[];
  tableTitle: string;
  tableHeaders: { scenario: string; mode: string; why: string };
  tableRows: readonly ScannerTableRow[];
  editEyebrow: string;
  editTitle: string;
  editBody: readonly string[];
  editPoints: readonly string[];
  editDeepLinkLabel: string;
  editDeepLinkHref: string;
  weekEyebrow: string;
  weekTitle: string;
  weekBody: readonly string[];
  weekPoints: readonly string[];
  howToName: string;
  howToDescription: string;
  howToSteps: readonly { name: string; text: string }[];
  faqEyebrow: string;
  faqTitle: string;
  faqSubtitle: string;
  faqItems: readonly ScannerFaqItem[];
  relatedTitle: string;
  relatedLinks: readonly { label: string; href: string; kind: 'blog' | 'tools' | 'compare' | 'faq' }[];
}

export const CALORIE_SCANNER_CONTENT: Record<ScannerLocale, CalorieScannerContent> = {
  vi: {
    metaTitle: 'App Đếm Calo Bằng Hình Ảnh AI & Quét Mã Vạch | Nutree',
    metaDescription:
      'Quét ảnh món ăn, mã vạch và nhãn dinh dưỡng bằng AI với Nutree. Tách nguyên liệu, ước tính calo, đạm, tinh bột, chất béo, vi chất và tự cân bằng ngân sách tuần.',
    keywords: [
      'app scan calo',
      'app đếm calo bằng hình ảnh',
      'app tính calo bằng hình ảnh',
      'quét calo AI',
      'scan mã vạch thực phẩm',
      'đọc nhãn dinh dưỡng AI',
      'đếm calo món Việt',
      'track macro AI',
    ],
    breadcrumbHome: 'Trang chủ',
    breadcrumbCurrent: 'App scan calo AI',
    badge: 'Chụp ảnh · Mã vạch · Nhãn dinh dưỡng · Giọng nói',
    h1: 'App đếm calo bằng hình ảnh AI',
    lead: 'Chụp đĩa cơm, quét mã vạch hay chụp bảng thành phần: Nutree tách từng nguyên liệu, ước tính calo, macro cùng vi chất và kết nối thẳng vào ngân sách tuần của bạn.',
    primaryCta: 'Tạo kế hoạch cho tôi',
    orDownload: 'hoặc tải trực tiếp trên iOS và Android',
    highlights: [
      'Nhận diện món Việt và món quốc tế trên 7 ngôn ngữ',
      'Chỉnh nhanh khẩu phần 0,5x đến 2x và từng nguyên liệu',
      'Đồng bộ vận động với Apple Health và Health Connect',
    ],
    modesEyebrow: 'Đa phương thức ghi bữa',
    modesTitle: '4 cách scan calo trong một màn hình camera',
    modesSubtitle: 'Mỗi bữa ăn có hoàn cảnh khác nhau. Chọn chế độ nhanh và sát nhất thay vì phải nhập tay từng dòng.',
    modes: [
      {
        id: 'photo',
        title: 'Chụp ảnh món ăn AI',
        tagline: 'Tách từng thành phần trên đĩa',
        description:
          'Nhận diện thịt, cơm, rau, trứng hay nước sốt trong một khung hình để ước tính calo, đạm, tinh bột, chất béo và vi chất.',
        bestFor: 'Cơm nhà, cơm văn phòng, ăn ngoài quán',
      },
      {
        id: 'barcode',
        title: 'Quét mã vạch sản phẩm',
        tagline: 'Lấy số liệu chuẩn theo bao bì',
        description:
          'Quét nhanh mã vạch trên sữa chua, sữa hộp, thanh đạm hoặc đồ ăn vặt đóng gói mà không cần gõ tên thương hiệu.',
        bestFor: 'Thực phẩm đóng gói và đồ uống đóng chai',
      },
      {
        id: 'label',
        title: 'Chụp nhãn dinh dưỡng',
        tagline: 'Đọc thẳng bảng Nutrition Facts',
        description:
          'Gặp sản phẩm mới chưa có trong danh bạ mã vạch? Chỉ cần chụp bảng thành phần dinh dưỡng, AI sẽ đọc và điền số liệu giúp bạn.',
        bestFor: 'Sản phẩm nhập khẩu, hàng mới ra mắt',
      },
      {
        id: 'voice',
        title: 'Giọng nói & văn bản',
        tagline: 'Nói hoặc gõ tự nhiên như nhắn tin',
        description:
          'Nhập “1 tô phở bò tái ít bánh, 1 ly cà phê sữa ít đường” hoặc tìm trực tiếp trong cơ sở dữ liệu thực phẩm khi không tiện chụp ảnh.',
        bestFor: 'Món nước, đồ uống pha sẵn, món đã ăn xong',
      },
    ],
    tableTitle: 'Khi nào nên chụp ảnh, quét mã vạch hay mô tả bằng chữ?',
    tableHeaders: {
      scenario: 'Tình huống thực tế',
      mode: 'Chế độ khuyên dùng',
      why: 'Lý do giúp số liệu sát hơn',
    },
    tableRows: [
      {
        scenario: 'Cơm tấm, cơm ức gà, salad, đĩa đồ ăn bày rõ trên đĩa',
        mode: 'Chụp ảnh món ăn AI',
        why: 'AI nhìn rõ tỷ lệ từng phần cơm, thịt và rau để tách nguyên liệu nhanh.',
      },
      {
        scenario: 'Sữa chua Hy Lạp, sữa hạt, bánh protein, đồ đóng gói có mã vạch',
        mode: 'Quét mã vạch',
        why: 'Khớp đúng khẩu phần theo dữ liệu nhà sản xuất công bố.',
      },
      {
        scenario: 'Gói snack, gia vị hoặc sản phẩm địa phương chưa có mã vạch chung',
        mode: 'Chụp nhãn dinh dưỡng',
        why: 'Đọc trực tiếp calo, đạm, đường và chất béo in trên bao bì.',
      },
      {
        scenario: 'Tô phở, bún bò, trà sữa hoặc món nấu có nhiều dầu mỡ ẩn',
        mode: 'Giọng nói / văn bản + chỉnh nhẹ',
        why: 'Bạn nói rõ lượng bánh, mức đường hoặc dầu ăn mà camera khó thấy dưới nước dùng.',
      },
    ],
    editEyebrow: 'Kiểm soát hoàn toàn trước khi lưu',
    editTitle: 'AI ước tính nhanh, bạn tinh chỉnh khẩu phần trong một chạm',
    editBody: [
      'Ảnh chụp 2D luôn là một ước tính, nhất là với lượng dầu ăn, nước sốt hay phần cơm đầy lưng. Vì vậy Nutree không biến kết quả thành hộp đen đóng kín.',
      'Ngay sau khi quét, bạn thấy đầy đủ từng nguyên liệu AI nhận diện, điểm cân bằng dinh dưỡng và thanh nhân khẩu phần từ 0,5x đến 2x để chỉnh sát bữa ăn thật.',
    ],
    editPoints: [
      'Hiển thị rõ từng nguyên liệu cùng khối lượng gam và lượng calo riêng lẻ',
      'Thanh chọn khẩu phần 0,5x, 0,75x, 1x, 1,5x và 2x cập nhật macro ngay lập tức',
      'Bổ sung hoặc chỉnh phần ẩn như mỡ hành, sốt chấm và đồ uống kèm bữa',
    ],
    editDeepLinkLabel: 'Đọc bài phân tích khoa học về app tính calo bằng hình ảnh',
    editDeepLinkHref: '/blog/app-tinh-calo-bang-hinh-anh',
    weekEyebrow: 'Không dừng ở việc đếm từng bữa',
    weekTitle: 'Mỗi lần quét đều nuôi ngân sách calo tuần thích ứng',
    weekBody: [
      'Nhiều app quét calo chỉ dừng lại ở việc hiện một con số đỏ khi bạn ăn vượt mục tiêu ngày. Nutree biến dữ liệu sau mỗi lần scan thành kế hoạch linh hoạt cho cả tuần.',
      'Nếu tối thứ Tư bạn có tiệc vượt vài trăm kcal, phần dư được chia nhẹ sang những ngày còn lại. Mục tiêu chất đạm vẫn giữ ổn định, chỉ tinh bột và chất béo tự co giãn hợp lý.',
    ],
    weekPoints: [
      'Ngân sách calo tuần tự tái cân bằng theo thực tế ăn uống hằng ngày',
      'Cập nhật mục tiêu định kỳ mỗi thứ Hai dựa trên xu hướng cân nặng và lượng ăn đã ghi',
      'Gợi ý bữa ăn tiếp theo cùng công thức nấu vừa khít lượng đạm và calo còn lại',
    ],
    howToName: 'Cách quét calo bằng hình ảnh AI với Nutree',
    howToDescription: 'Ba bước ghi bữa ăn bằng camera AI, tinh chỉnh khẩu phần và đồng bộ ngân sách calo tuần trên Nutree.',
    howToSteps: [
      {
        name: 'Chụp món ăn hoặc chọn chế độ quét',
        text: 'Mở camera Nutree và chọn Chụp món ăn, Quét mã vạch, Chụp nhãn dinh dưỡng hoặc nhập giọng nói và văn bản.',
      },
      {
        name: 'Kiểm tra nguyên liệu và chỉnh khẩu phần',
        text: 'Xem danh sách nguyên liệu AI tách sẵn cùng ước tính calo, đạm, tinh bột, chất béo và chọn nhanh khẩu phần từ 0,5x đến 2x nếu cần.',
      },
      {
        name: 'Lưu bữa ăn vào ngân sách tuần',
        text: 'Xác nhận lưu để cập nhật ngay các cốc macro trong ngày, cân bằng ngân sách tuần và nhận gợi ý cho bữa tiếp theo.',
      },
    ],
    faqEyebrow: 'Giải đáp chi tiết',
    faqTitle: 'Câu hỏi thường gặp về app scan calo AI',
    faqSubtitle: 'Thông tin thẳng thắn về cách nhận diện, độ sát thực tế và các tính năng có mặt trong Nutree.',
    faqItems: [
      {
        question: 'Quét calo bằng ảnh trên Nutree có chính xác tuyệt đối không?',
        answer:
          'Mọi công cụ nhận diện từ ảnh 2D đều đưa ra giá trị ước tính dựa trên hình ảnh và khẩu phần quan sát được. Nutree tách rõ từng nguyên liệu để bạn kiểm tra, đổi khẩu phần từ 0,5x đến 2x hoặc thêm phần dầu mỡ và nước sốt trước khi lưu.',
      },
      {
        question: 'Nutree có quét được các món ăn Việt Nam như phở, cơm tấm, bún bò không?',
        answer:
          'Có. Nutree hỗ trợ nhận diện món ăn Việt quen thuộc và ẩm thực quốc tế trên 7 ngôn ngữ. Với các món nước có nguyên liệu chìm dưới tô, bạn có thể chụp ảnh rồi tinh chỉnh nhẹ hoặc mô tả nhanh bằng giọng nói và văn bản.',
      },
      {
        question: 'Ngoài chụp ảnh món ăn, Nutree có quét mã vạch và nhãn dinh dưỡng không?',
        answer:
          'Có. Bạn có thể chuyển ngay sang chế độ Quét mã vạch cho đồ đóng gói hoặc Chụp nhãn thành phần dinh dưỡng để AI đọc trực tiếp thông số trên bao bì.',
      },
      {
        question: 'Nutree chỉ đếm calo hay có theo dõi macro và vi chất dinh dưỡng?',
        answer:
          'Mỗi bữa ăn được ghi nhận đầy đủ tổng calo, chất đạm, tinh bột, chất béo cùng các vi chất như vitamin và khoáng chất, bên cạnh theo dõi nước uống và vận động hằng ngày.',
      },
      {
        question: 'Chụp ảnh như thế nào để AI ước tính calo sát hơn?',
        answer:
          'Hãy chụp trước khi ăn ở góc nghiêng khoảng 45 độ, đủ ánh sáng, lấy trọn viền bát đĩa trong khung hình và nhớ ghi thêm đồ uống hoặc nước sốt đi kèm.',
      },
      {
        question: 'Nutree có đồng bộ dữ liệu vận động với Apple Health và Health Connect không?',
        answer:
          'Có. Nutree đồng bộ số bước chân, buổi tập và năng lượng vận động với Apple Health trên iOS và Health Connect trên Android, đồng thời hỗ trợ kết nối đồng hồ thông minh.',
      },
    ],
    relatedTitle: 'Khám phá thêm công cụ và tài liệu dinh dưỡng',
    relatedLinks: [
      { label: 'Khoa học đằng sau app tính calo bằng hình ảnh', href: '/blog/app-tinh-calo-bang-hinh-anh', kind: 'blog' },
      { label: 'Bộ công cụ tính TDEE, BMI & macro', href: '/cong-cu', kind: 'tools' },
      { label: 'So sánh Nutree với các app khác', href: '/so-sanh', kind: 'compare' },
      { label: 'Toàn bộ câu hỏi thường gặp', href: '/faq', kind: 'faq' },
    ],
  },
  en: {
    metaTitle: 'AI Calorie Scanner App for Food Photos & Barcodes | Nutree',
    metaDescription:
      'Scan meal photos, barcodes, and nutrition labels with Nutree AI. Break down ingredients, estimate calories, macros, and micronutrients, and adapt your weekly calorie budget.',
    keywords: [
      'AI calorie scanner app',
      'food photo calorie scanner',
      'calorie scanner app',
      'barcode calorie scanner',
      'nutrition label scanner',
      'AI macro tracker',
      'photo food logger',
      'adaptive weekly calorie budget',
    ],
    breadcrumbHome: 'Home',
    breadcrumbCurrent: 'AI Calorie Scanner',
    badge: 'Food Photo · Barcode · Nutrition Label · Voice',
    h1: 'AI Calorie Scanner App',
    lead: 'Snap a meal photo, scan a barcode, or capture a printed nutrition label. Nutree breaks down ingredients, estimates calories, macros, and micronutrients, and syncs every log into an adaptive weekly budget.',
    primaryCta: 'Build my plan',
    orDownload: 'or install directly on iOS and Android',
    highlights: [
      'Food photo, barcode, nutrition label, voice, and text logging',
      'One-tap 0.5x to 2x portion strip and ingredient-level edits',
      'Syncs steps and workouts with Apple Health and Health Connect',
    ],
    modesEyebrow: 'Multi-mode meal capture',
    modesTitle: 'Four ways to scan calories in one camera flow',
    modesSubtitle: 'Not every meal belongs in a photo. Switch capture modes in a tap so logging stays fast and realistic.',
    modes: [
      {
        id: 'photo',
        title: 'AI Food Photo Scanner',
        tagline: 'Ingredient-by-ingredient plate breakdown',
        description:
          'Point your camera at a home-cooked plate or restaurant meal to estimate calories, protein, carbs, fat, and key micronutrients.',
        bestFor: 'Home cooking, restaurant plates, meal prep bowls',
      },
      {
        id: 'barcode',
        title: 'Barcode Scanner',
        tagline: 'Instant packaged product lookup',
        description:
          'Scan packaged yogurts, protein bars, snacks, and drinks straight from the shelf without typing brand names.',
        bestFor: 'Packaged groceries and bottled beverages',
      },
      {
        id: 'label',
        title: 'Nutrition Label Reader',
        tagline: 'Reads printed Nutrition Facts tables',
        description:
          'Picked up a local or newly launched item without a barcode match? Capture the printed label and let AI parse the numbers.',
        bestFor: 'Imported snacks, specialty goods, new products',
      },
      {
        id: 'voice',
        title: 'Voice, Text & Database Search',
        tagline: 'Speak or type naturally in seconds',
        description:
          'Say or type “two scrambled eggs, sourdough toast, and an iced latte” or search the food database when a photo is not handy.',
        bestFor: 'Soups, smoothies, coffees, already-eaten meals',
      },
    ],
    tableTitle: 'Photo vs. barcode vs. label vs. text: which scanner mode fits best?',
    tableHeaders: {
      scenario: 'Everyday situation',
      mode: 'Recommended mode',
      why: 'Why it produces cleaner numbers',
    },
    tableRows: [
      {
        scenario: 'Chicken rice bowls, plated dinners, salads with visible items',
        mode: 'AI Food Photo Scanner',
        why: 'Clear visual separation lets AI segment each food and estimate portions rapidly.',
      },
      {
        scenario: 'Greek yogurt, protein shakes, packaged snacks with UPC/EAN codes',
        mode: 'Barcode Scanner',
        why: 'Pulls manufacturer-published serving calories and macros directly.',
      },
      {
        scenario: 'Regional items or new releases missing from barcode registries',
        mode: 'Nutrition Label Reader',
        why: 'Parses calories, protein, carbs, sugar, and fat straight from the printed panel.',
      },
      {
        scenario: 'Broth-heavy soups, smoothies, lattes, or dishes with hidden cooking oil',
        mode: 'Voice or text + quick edit',
        why: 'Lets you specify milk, syrup, or oil amounts a 2D camera cannot see inside a cup or bowl.',
      },
    ],
    editEyebrow: 'Full control before you log',
    editTitle: 'Fast AI estimates with one-tap portion and ingredient edits',
    editBody: [
      'A 2D photo always gives an estimate rather than a lab measurement, especially for cooking oils, dressings, and bowl depth. Nutree keeps every scan transparent instead of hiding a single black-box number.',
      'Before logging, review each detected ingredient, check the meal nutrition score, and tap the 0.5x to 2x portion strip so your numbers match what you actually ate.',
    ],
    editPoints: [
      'Transparent ingredient list with individual gram weights and calorie estimates',
      'Interactive 0.5x, 0.75x, 1x, 1.5x, and 2x portion multipliers with instant macro updates',
      'Easy tweaks for hidden oils, sauces, toppings, and side beverages',
    ],
    editDeepLinkLabel: 'Explore the nutrition science and sources behind Nutree',
    editDeepLinkHref: '/en/research',
    weekEyebrow: 'Built for what happens after the scan',
    weekTitle: 'Every meal scan feeds an adaptive weekly calorie budget',
    weekBody: [
      'Scanning a meal is only half the story. Static calorie counters punish you with a red bar after one social dinner and expect you to start over tomorrow.',
      'Nutree spreads a heavier day gently across the remaining days of the week. Your protein target stays fixed while carbs and fat rebalance automatically, and Monday check-ins adjust targets from your real progress.',
    ],
    weekPoints: [
      'Weekly calorie budget rebalances remaining days without harsh next-day restriction',
      'Weekly Monday target adjustments calibrated to logged weight and intake trends',
      'Personalized next-meal suggestions and recipes matched to your remaining macros',
    ],
    howToName: 'How to scan meal calories with Nutree AI',
    howToDescription: 'Three steps to scan a meal by photo, barcode, or nutrition label, refine portions, and sync into your weekly budget.',
    howToSteps: [
      {
        name: 'Capture your meal in any mode',
        text: 'Open Nutree and pick Food Photo, Barcode, Nutrition Label, or Voice and Text logging.',
      },
      {
        name: 'Review ingredients and fine-tune portions',
        text: 'Inspect the AI ingredient breakdown with calories, macros, and micronutrients, and tap 0.5x to 2x if your serving differs.',
      },
      {
        name: 'Log into your adaptive weekly budget',
        text: 'Save the meal to update live macro beakers, rebalance your weekly calorie budget, and get tailored next-meal ideas.',
      },
    ],
    faqEyebrow: 'Detailed answers',
    faqTitle: 'AI calorie scanner frequently asked questions',
    faqSubtitle: 'Honest details on how photo scanning works, multi-mode capture, and wearable sync.',
    faqItems: [
      {
        question: 'How accurate is an AI food photo calorie scanner?',
        answer:
          'Photo scanning produces a practical estimate from visual ingredients and portion cues rather than a scale measurement. Nutree breaks every dish into editable ingredients and portion multipliers so you can quickly refine hidden oils, sauces, or serving sizes.',
      },
      {
        question: 'Does Nutree scan barcodes and printed nutrition labels too?',
        answer:
          'Yes. Inside the same capture flow you can switch between Food Photo scanning, Barcode lookup for packaged groceries, Nutrition Label camera parsing, voice and text entry, and food database search.',
      },
      {
        question: 'What nutrition details does Nutree track beyond calories?',
        answer:
          'Nutree tracks calories, protein, carbs, fat, and micronutrients such as vitamins and minerals, alongside hydration, daily steps, and workout logs.',
      },
      {
        question: 'How should I take a meal photo for better AI estimates?',
        answer:
          'Shoot before eating from a roughly 45-degree angle in clear lighting, keep the whole plate inside the frame, and log drinks or sauces separately when they are not visible.',
      },
      {
        question: 'Does Nutree work with international cuisines and multiple languages?',
        answer:
          'Yes. Nutree recognizes everyday home cooking, Asian and Vietnamese dishes, and international meals across 7 supported languages with metric or imperial units.',
      },
      {
        question: 'Can Nutree sync activity with Apple Health and Health Connect?',
        answer:
          'Yes. Nutree connects with Apple Health on iOS, Health Connect on Android, and compatible smartwatches to factor daily movement into your nutrition dashboard.',
      },
    ],
    relatedTitle: 'Explore calculators, comparisons, and full FAQ',
    relatedLinks: [
      { label: 'Science & nutrition sources', href: '/en/research', kind: 'blog' },
      { label: 'TDEE, macro & calorie deficit calculators', href: '/en/tools', kind: 'tools' },
      { label: 'Compare calorie tracking apps', href: '/en/compare', kind: 'compare' },
      { label: 'Read the full FAQ', href: '/en/faq', kind: 'faq' },
    ],
  },
  es: CALORIE_SCANNER_ES,
};

export function calorieScannerStructuredData(locale: ScannerLocale) {
  const content = CALORIE_SCANNER_CONTENT[locale];
  const path = CALORIE_SCANNER_PATH[locale];
  const url = `${SITE_CONFIG.url}${path}`;
  const homeUrl = locale === 'vi' ? SITE_CONFIG.url : `${SITE_CONFIG.url}/${locale}`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      organization,
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: content.breadcrumbHome,
            item: homeUrl,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: content.breadcrumbCurrent,
            item: url,
          },
        ],
      },
      {
        '@type': 'MobileApplication',
        name: SITE_CONFIG.name,
        alternateName: 'Nutree: Eat With Science',
        description: content.metaDescription,
        url,
        image: `${SITE_CONFIG.url}/logo-512.png`,
        screenshot: [
          `${SITE_CONFIG.url}/images/dart/scan-grilled-chicken-bowl.webp`,
          `${SITE_CONFIG.url}/images/dart/suggest-salmon-avocado.webp`,
        ],
        operatingSystem: 'iOS, Android',
        applicationCategory: 'HealthApplication',
        applicationSubCategory: 'AI Calorie Scanner & Nutrition Assistant',
        inLanguage: ['vi', 'en', 'es', 'fr', 'de', 'ja', 'zh-Hans'],
        featureList: [...HOME_APP_FEATURE_LIST[locale]],
        downloadUrl: [SITE_CONFIG.stores.appStore, SITE_CONFIG.stores.googlePlay],
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: locale === 'vi' ? 'VND' : 'USD',
        },
        publisher: { '@id': ORGANIZATION_ID },
      },
      {
        '@type': 'HowTo',
        name: content.howToName,
        description: content.howToDescription,
        inLanguage: locale,
        step: content.howToSteps.map((step, index) => ({
          '@type': 'HowToStep',
          position: index + 1,
          name: step.name,
          text: step.text,
        })),
      },
      {
        '@type': 'FAQPage',
        inLanguage: locale,
        mainEntity: content.faqItems.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      },
    ],
  };
}
