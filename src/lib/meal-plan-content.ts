import type { CalculatorSource, FaqItem } from './calculators/types';
import {
  MEAL_PLAN_ADD_ONS,
  MEAL_PLAN_BREAKFASTS,
  MEAL_PLAN_MAINS,
  MEAL_PLAN_PATH,
} from './meal-plan';
import { SITE_CONFIG } from './constants';
import { ORGANIZATION_ID } from './structured-data';

export const MEAL_PLAN_NAME = 'Thực đơn giảm cân';

export const MEAL_PLAN_COPY = {
  metaTitle: 'Thực đơn giảm cân: 1 ngày món Việt theo kcal | Nutree',
  metaDescription:
    'Nhập mức calo một ngày để xếp thực đơn món Việt gần mức đó. Mỗi suất dùng số kcal đã đăng trong bài calo trên Nutree và dẫn link bài.',
  h1: 'Thực đơn giảm cân',
  intro:
    'Nhập mức calo trong ngày để xem một thực đơn 1 ngày từ các món Việt, với số kcal lấy từ bài viết calo trên Nutree.',
  byline: 'Đội ngũ Nutree',
  form: {
    legend: 'Mức calo trong ngày',
    calories: 'Mức calo',
    caloriesUnit: 'kcal',
    helpBefore: 'Chưa có mức calo? Dùng ',
    helpTdee: 'tính TDEE',
    helpBetween: ' hoặc ',
    helpDeficit: 'tính thâm hụt calo',
    helpAfter: '.',
    outOfRange: 'Công cụ nhận mức từ 1.000 đến 6.000 kcal, là số nguyên.',
  },
  result: {
    title: 'Tổng thực đơn',
    perDay: 'kcal',
    targetLabel: 'Mức bạn nhập',
    gapOver: (kcal: string) => `cao hơn mức nhập ${kcal} kcal`,
    gapUnder: (kcal: string) => `thấp hơn mức nhập ${kcal} kcal`,
    gapExact: 'đúng mức bạn nhập',
    slots: {
      sang: 'Bữa sáng',
      trua: 'Bữa trưa',
      toi: 'Bữa tối',
      them: 'Thêm',
    },
  },
  how: {
    title: 'Cách tính',
    paragraphs: [
      'Mỗi suất trong danh mục giữ nguyên một số kcal mà bài calo tương ứng đã đăng. Công cụ không tính lại từ công thức nấu, không chia nhỏ suất và không sinh thực đơn bằng mô hình ngôn ngữ. Bấm tên món để mở bài và xem khẩu phần cùng nguồn của số đó.',
      'Một ngày luôn có một bữa sáng, một bữa trưa và một bữa tối. Nếu thêm cà phê sữa đá, một quả trứng vịt lộn, một suất chính nữa, hoặc cả ba, làm tổng gần mức bạn nhập hơn, công cụ thêm những món đó. Mỗi bài calo chỉ góp một suất, nên hai cỡ của cùng một món không xuất hiện cùng lúc.',
      'Trong các ngày hợp lệ, công cụ chọn ngày có |tổng kcal − mức bạn nhập| nhỏ nhất. Nếu hai ngày lệch bằng nhau, ngày ít món hơn được giữ. Nếu vẫn hoà, bữa trưa là suất không nhẹ hơn bữa tối. Nếu vẫn hoà, thứ tự mã món trong danh mục quyết định. Đây là quy tắc của trang này, không phải thực đơn mẫu của một cơ quan y tế.',
    ],
    hallBefore: 'Theo ',
    hallLink: 'Hall và cộng sự (2011)',
    hallAfter:
      ', cân nặng thay đổi theo sự chênh lệch năng lượng kéo dài giữa ăn vào và tiêu hao, không theo một ngày mẫu. Trang này chỉ xếp các suất cho gần một con số. Nó không tính TDEE và không nói bạn sẽ giảm bao nhiêu cân.',
  },
  limits: {
    title: 'Giới hạn của công cụ',
    text: 'Các suất là ví dụ đã đăng trong bài calo của Nutree, không phải khẩu phần của mọi quán. Công cụ chỉ cộng các số đó và chọn tổ hợp gần mức bạn nhập nhất; nó không đo bữa bạn ăn và không hứa hẹn thay đổi cân nặng. Kết quả chỉ là ước tính chung, không phải lời khuyên y tế, chẩn đoán hay chế độ ăn được kê. Nếu bạn đang mang thai, dưới 18 tuổi, có bệnh lý hoặc từng có rối loạn ăn uống, hãy hỏi bác sĩ hoặc chuyên gia dinh dưỡng.',
  },
  faqTitle: 'Câu hỏi thường gặp',
  faq: [
    {
      question: 'Thực đơn này có phải chế độ ăn được khuyến nghị không?',
      answer:
        'Không. Đây là cách xếp các suất đã có số kcal cho gần mức bạn nhập. Không có cơ quan nào trong phần nguồn công bố thực đơn này như một chế độ ăn.',
    },
    {
      question: 'Số kcal của từng món lấy từ đâu?',
      answer:
        'Từ bài calo tương ứng trên Nutree, mở bằng đường dẫn cạnh món. Bài đó nêu khẩu phần và nguồn của số liệu. Quán của bạn có thể cho phần ăn khác với suất trong bài.',
    },
    {
      question: 'Vì sao tổng không bằng đúng mức tôi nhập?',
      answer:
        'Vì mỗi suất có một số kcal cố định. Công cụ không chia nhỏ suất và không thêm món ngoài danh mục. Nó chọn tổ hợp lệch ít nhất, rồi ghi rõ tổng cao hơn hay thấp hơn mức bạn nhập.',
    },
    {
      question: 'Tôi nên nhập mức calo nào?',
      answer:
        'Mức bạn đang dùng. Nếu chưa có, công cụ tính TDEE ước tính năng lượng tiêu hao trong ngày, còn công cụ tính thâm hụt calo ước tính một mức thấp hơn theo tốc độ bạn chọn. Cả hai đều là ước tính.',
    },
  ] satisfies FaqItem[],
  sourcesTitle: 'Nguồn',
  cta: {
    title: 'Tải ứng dụng Nutree để ghi lại bữa này',
    text: 'Nutree đặt mục tiêu theo cơ thể bạn, ghi bữa từ ảnh và cân lại ngân sách calo của cả tuần khi một ngày lệch kế hoạch.',
    button: 'Tải ứng dụng Nutree',
  },
} as const;

const HALL: CalculatorSource = {
  label:
    'Hall KD et al. (2011). Quantification of the effect of energy imbalance on bodyweight. The Lancet, 378(9793):826–837.',
  href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3880593/',
  lang: 'en',
};

const POST_SOURCES: readonly CalculatorSource[] = [
  { label: 'Xôi bao nhiêu calo', href: '/blog/xoi-bao-nhieu-calo', lang: 'vi' },
  { label: 'Bánh mì thịt bao nhiêu calo', href: '/blog/banh-mi-thit-bao-nhieu-calo', lang: 'vi' },
  { label: 'Bánh bao bao nhiêu calo', href: '/blog/banh-bao-bao-nhieu-calo', lang: 'vi' },
  { label: 'Phở bò bao nhiêu calo', href: '/blog/pho-bo-bao-nhieu-calo', lang: 'vi' },
  { label: 'Cơm chiên bao nhiêu calo', href: '/blog/com-chien-bao-nhieu-calo', lang: 'vi' },
  { label: 'Bánh xèo bao nhiêu calo', href: '/blog/banh-xeo-bao-nhieu-calo', lang: 'vi' },
  { label: 'Hủ tiếu bao nhiêu calo', href: '/blog/hu-tieu-bao-nhieu-calo', lang: 'vi' },
  { label: 'Bún chả bao nhiêu calo', href: '/blog/bun-cha-bao-nhieu-calo', lang: 'vi' },
  { label: 'Cơm gà bao nhiêu calo', href: '/blog/com-ga-bao-nhieu-calo', lang: 'vi' },
  { label: 'Bún riêu bao nhiêu calo', href: '/blog/bun-rieu-bao-nhieu-calo', lang: 'vi' },
  { label: 'Bún thịt nướng bao nhiêu calo', href: '/blog/bun-thit-nuong-bao-nhieu-calo', lang: 'vi' },
  { label: 'Mì Quảng bao nhiêu calo', href: '/blog/mi-quang-bao-nhieu-calo', lang: 'vi' },
  { label: 'Bún bò Huế bao nhiêu calo', href: '/blog/bun-bo-hue-bao-nhieu-calo', lang: 'vi' },
  { label: 'Cơm tấm bao nhiêu calo', href: '/blog/com-tam-bao-nhieu-calo', lang: 'vi' },
  { label: 'Cà phê sữa đá bao nhiêu calo', href: '/blog/ca-phe-sua-da-bao-nhieu-calo', lang: 'vi' },
  { label: 'Trứng vịt lộn bao nhiêu calo', href: '/blog/trung-vit-lon-bao-nhieu-calo', lang: 'vi' },
];

export const MEAL_PLAN_SOURCES: readonly CalculatorSource[] = [HALL, ...POST_SOURCES];

export const MEAL_PLAN_HALL_HREF = HALL.href;

/** Every dish serving cites a post that is also in the source list. */
export function mealPlanDishPosts(): string[] {
  return [...MEAL_PLAN_BREAKFASTS, ...MEAL_PLAN_MAINS, ...MEAL_PLAN_ADD_ONS].map((dish) => dish.post);
}

export function mealPlanStructuredData() {
  const url = `${SITE_CONFIG.url}${MEAL_PLAN_PATH}`;
  const { h1, metaDescription, faq } = MEAL_PLAN_COPY;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        '@id': `${url}#tool`,
        name: h1,
        url,
        description: metaDescription,
        inLanguage: 'vi',
        applicationCategory: 'HealthApplication',
        operatingSystem: 'Any',
        browserRequirements: 'Requires JavaScript',
        publisher: { '@id': ORGANIZATION_ID },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Nutree', item: SITE_CONFIG.url },
          { '@type': 'ListItem', position: 2, name: h1, item: url },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        url,
        inLanguage: 'vi',
        mainEntity: faq.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: { '@type': 'Answer', text: item.answer },
        })),
      },
    ],
  };
}
