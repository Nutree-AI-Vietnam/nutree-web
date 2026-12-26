import { MEAL_PLAN_ADD_ONS, MEAL_PLAN_BREAKFASTS, MEAL_PLAN_MAINS } from './meal-plan';
import type { FaqItem } from './calculators/types';
import { SITE_CONFIG } from './constants';
import { ORGANIZATION_ID } from './structured-data';

export const VN_CALORIE_TABLE_PATH = '/bang-calo-mon-viet';

export type DishGroup = 'sang' | 'bun-pho' | 'com' | 'an-vat';

export interface CalorieTableEntry {
  id: string;
  name: string;
  serving: string;
  kcal: number;
  group: DishGroup;
  post: string;
}

export const DISH_GROUP_LABELS: Record<DishGroup | 'all', string> = {
  all: 'Tất cả món',
  sang: 'Bữa sáng & bánh',
  'bun-pho': 'Bún, phở & mì',
  com: 'Cơm & xôi',
  'an-vat': 'Ăn vặt & đồ uống',
};

const GROUP_BY_ID: Record<string, DishGroup> = {
  'xoi-trang': 'com',
  'xoi-ga': 'com',
  'banh-mi': 'sang',
  'banh-mi-bo': 'sang',
  'banh-bao': 'sang',
  'pho-bo': 'bun-pho',
  'com-chien': 'com',
  'banh-xeo': 'sang',
  'hu-tieu-heo': 'bun-pho',
  'bun-cha': 'bun-pho',
  'hu-tieu-nv': 'bun-pho',
  'com-ga-uc': 'com',
  'bun-rieu-cua': 'bun-pho',
  'bun-thit-mang-di': 'bun-pho',
  'mi-quang': 'bun-pho',
  'bun-rieu': 'bun-pho',
  'bun-bo': 'bun-pho',
  'com-ga-dui': 'com',
  'bun-thit-quan': 'bun-pho',
  'com-ga-xoi': 'com',
  'com-tam': 'com',
  'ca-phe': 'an-vat',
  'trung-vit-lon': 'an-vat',
};

/** Extra published calorie dishes beyond the meal-plan catalog; every number comes from its linked post. */
const EXTRA_DISHES: readonly CalorieTableEntry[] = [
  {
    id: 'goi-cuon-tom-thit',
    name: 'Gỏi cuốn tôm thịt',
    serving: '1 cuốn (chưa tính nước chấm)',
    kcal: 65,
    group: 'an-vat',
    post: '/blog/goi-cuon-bao-nhieu-calo',
  },
  {
    id: 'com-trang-100g',
    name: 'Cơm trắng',
    serving: '1 chén vừa (100 g cơm chín, USDA)',
    kcal: 130,
    group: 'com',
    post: '/blog/1-chen-com-trang-bao-nhieu-calo',
  },
  {
    id: 'com-trang-150g',
    name: 'Cơm trắng chén đầy',
    serving: '1 chén đầy (150 g cơm chín, USDA)',
    kcal: 195,
    group: 'com',
    post: '/blog/1-chen-com-trang-bao-nhieu-calo',
  },
  {
    id: 'tra-sua-size-m',
    name: 'Trà sữa trân châu size M',
    serving: '1 ly khoảng 500 ml (Mount Alvernia)',
    kcal: 335,
    group: 'an-vat',
    post: '/blog/tra-sua-tran-chau-bao-nhieu-calo',
  },
  {
    id: 'tra-sua-size-l',
    name: 'Trà sữa trân châu size L',
    serving: '1 ly khoảng 700 ml (Mount Alvernia)',
    kcal: 469,
    group: 'an-vat',
    post: '/blog/tra-sua-tran-chau-bao-nhieu-calo',
  },
];

export const VN_CALORIE_TABLE_ENTRIES: readonly CalorieTableEntry[] = [
  ...[...MEAL_PLAN_BREAKFASTS, ...MEAL_PLAN_MAINS, ...MEAL_PLAN_ADD_ONS].map((dish) => ({
    ...dish,
    group: GROUP_BY_ID[dish.id] ?? 'com',
  })),
  ...EXTRA_DISHES,
].sort((a, b) => a.kcal - b.kcal);

export const VN_CALORIE_TABLE_COPY = {
  metaTitle: 'Bảng calo món ăn Việt Nam: tra cứu nhanh theo khẩu phần | Nutree',
  metaDescription:
    'Tra cứu nhanh calo gần 30 món ăn Việt Nam phổ biến (phở, bún chả, cơm tấm, bánh mì, cơm trắng, trà sữa). Lọc theo bữa, sắp xếp theo calo và xem bài dẫn nguồn.',
  h1: 'Bảng tra cứu calo món ăn Việt Nam',
  intro:
    'Tổng hợp mức calo ước tính của các món ăn Việt Nam phổ biến từ cơ sở dữ liệu USDA, Viện Dinh dưỡng Quốc gia và các bài viết đã kiểm chứng nguồn trên Nutree. Bấm tên món để xem bảng tách nguyên liệu chi tiết.',
  faq: [
    {
      question: 'Số calo trong bảng này có chính xác tuyệt đối cho mọi quán ăn không?',
      answer:
        'Không. Mỗi quán dùng lượng cơm, bún, thịt, dầu mỡ và nước chấm khác nhau nên con số trong bảng là mức ước tính theo khẩu phần minh họa nêu trong bài viết chi tiết của từng món.',
    },
    {
      question: 'Món Việt nào ít calo nhất khi đang giảm cân?',
      answer:
        'Các lựa chọn nhẹ năng lượng hơn thường là gỏi cuốn tôm thịt (khoảng 65 kcal/cuốn chưa tính tương chấm), 1 chén cơm trắng vừa (130 kcal), hủ tiếu thịt heo hoặc phở bò thịt nạc ít bánh và bớt nước béo.',
    },
    {
      question: 'Làm sao biết tổng lượng calo mình nên ăn mỗi ngày?',
      answer:
        'Bạn có thể dùng công cụ tính TDEE hoặc tính thâm hụt calo của Nutree để ước lượng mức năng lượng mỗi ngày, sau đó ghép các món trong bảng này hoặc dùng công cụ xếp thực đơn 1 ngày.',
    },
  ] satisfies FaqItem[],
};

export function vnCalorieTableStructuredData() {
  const url = `${SITE_CONFIG.url}${VN_CALORIE_TABLE_PATH}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${url}#page`,
        url,
        name: VN_CALORIE_TABLE_COPY.h1,
        description: VN_CALORIE_TABLE_COPY.metaDescription,
        inLanguage: 'vi',
        publisher: { '@id': ORGANIZATION_ID },
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: VN_CALORIE_TABLE_ENTRIES.length,
          itemListElement: VN_CALORIE_TABLE_ENTRIES.map((dish, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: `${dish.name} (${dish.kcal} kcal)`,
            url: `${SITE_CONFIG.url}${dish.post}`,
          })),
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Nutree', item: `${SITE_CONFIG.url}/` },
          { '@type': 'ListItem', position: 2, name: VN_CALORIE_TABLE_COPY.h1, item: url },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        url,
        inLanguage: 'vi',
        mainEntity: VN_CALORIE_TABLE_COPY.faq.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: { '@type': 'Answer', text: item.answer },
        })),
      },
    ],
  };
}
