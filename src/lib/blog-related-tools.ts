import type { BlogLocale } from './blog-locales';

/**
 * Contextual tool links for posts that already rank for a calorie or explainer query.
 * Anchor text is reused only when an older post already points that exact phrase at the same URL.
 */
export interface RelatedToolLink {
  href: string;
  anchor: string;
}

export interface RelatedToolBlockCopy {
  heading: string;
  links: RelatedToolLink[];
  /** Sentence around the links. `{0}` and `{1}` are replaced by the link anchors, in order. */
  template: string;
}

const TDEE_VI: RelatedToolLink = { href: '/tinh-tdee', anchor: 'tính TDEE' };
const SCAN_VI: RelatedToolLink = { href: '/app-scan-calo', anchor: 'app scan calo bằng hình ảnh của Nutree' };
const MACRO_VI: RelatedToolLink = { href: '/tinh-macro', anchor: 'công cụ tính macro' };
const DEFICIT_VI: RelatedToolLink = { href: '/tinh-tham-hut-calo', anchor: 'tính thâm hụt calo' };

const TDEE_EN: RelatedToolLink = { href: '/en/tdee-calculator', anchor: 'TDEE calculator' };
const SCAN_EN: RelatedToolLink = { href: '/en/ai-calorie-scanner', anchor: 'AI Calorie Scanner' };
const MACRO_EN: RelatedToolLink = { href: '/en/macro-calculator', anchor: 'macro calculator' };

const VI_FOOD_SLUGS = [
  'banh-bao-bao-nhieu-calo',
  'banh-canh-bao-nhieu-calo',
  'banh-cuon-bao-nhieu-calo',
  'banh-mi-thit-bao-nhieu-calo',
  'banh-xeo-bao-nhieu-calo',
  'bun-bo-hue-bao-nhieu-calo',
  'bun-cha-bao-nhieu-calo',
  'bun-cha-ca-bao-nhieu-calo',
  'bun-dau-mam-tom-bao-nhieu-calo',
  'bun-rieu-bao-nhieu-calo',
  'bun-thit-nuong-bao-nhieu-calo',
  'ca-phe-sua-da-bao-nhieu-calo',
  'cha-gio-bao-nhieu-calo',
  'com-chien-bao-nhieu-calo',
  'com-ga-bao-nhieu-calo',
  'com-tam-bao-nhieu-calo',
  'goi-cuon-bao-nhieu-calo',
  'hu-tieu-bao-nhieu-calo',
  'mi-quang-bao-nhieu-calo',
  'pho-bo-bao-nhieu-calo',
  'tra-sua-tran-chau-bao-nhieu-calo',
  'trung-vit-lon-bao-nhieu-calo',
  'xoi-bao-nhieu-calo',
] as const;

const VI_FOOD: RelatedToolBlockCopy = {
  heading: 'Công cụ đi cùng bài',
  links: [TDEE_VI, SCAN_VI],
  template: 'Đối chiếu suất trong bài với năng lượng bạn tiêu hao bằng công cụ {0}, hoặc ước tính một suất từ ảnh với {1}.',
};

const VI_EXPLAINER: Record<string, RelatedToolBlockCopy> = {
  'tdee-la-gi': {
    heading: 'Công cụ đi cùng bài',
    links: [TDEE_VI],
    template: 'Bài giải thích TDEE là gì. Muốn ra con số của bạn, mở công cụ {0}.',
  },
  'macro-la-gi': {
    heading: 'Công cụ đi cùng bài',
    links: [MACRO_VI],
    template: 'Cách chia protein, carb và chất béo từ mục tiêu calo nằm ở {0}.',
  },
  'tham-hut-calo-la-gi': {
    heading: 'Công cụ đi cùng bài',
    links: [DEFICIT_VI],
    template: 'Muốn thử một mức thiếu theo cân nặng và vận động của bạn, mở công cụ {0}.',
  },
  'app-tinh-calo-bang-hinh-anh': {
    heading: 'Công cụ đi cùng bài',
    links: [SCAN_VI],
    template: 'Trang {0} mô tả quét ảnh, mã vạch và nhãn trong ứng dụng Nutree.',
  },
};

const EN_BLOCKS: Record<string, RelatedToolBlockCopy> = {
  'pho-calories': {
    heading: 'Tool for this article',
    links: [TDEE_EN, SCAN_EN],
    template: 'Compare this bowl with the energy you use in a day using the {0}, or estimate a serving from a photo with the {1}.',
  },
  'banh-mi-calories': {
    heading: 'Tool for this article',
    links: [TDEE_EN, SCAN_EN],
    template: 'Compare this sandwich with the energy you use in a day using the {0}, or estimate a serving from a photo with the {1}.',
  },
  'calorie-banking': {
    heading: 'Tool for this article',
    links: [TDEE_EN],
    template: 'The weekly budget in this article starts from a daily target. The {0} estimates that target.',
  },
  'how-to-eat-more-fiber-without-bloating': {
    heading: 'Tool for this article',
    links: [MACRO_EN],
    template: 'To see fiber next to protein, carbohydrate and fat for your calories, use the {0}.',
  },
  'do-ai-calorie-counters-work': {
    heading: 'Tool for this article',
    links: [SCAN_EN],
    template: 'The {0} page describes photo, barcode and label capture in the Nutree app.',
  },
};

export function relatedToolBlock(locale: BlogLocale, slug: string): RelatedToolBlockCopy | undefined {
  if (locale === 'vi') {
    return VI_EXPLAINER[slug] ?? (VI_FOOD_SLUGS.includes(slug as (typeof VI_FOOD_SLUGS)[number]) ? VI_FOOD : undefined);
  }
  if (locale === 'en') return EN_BLOCKS[slug];
  return undefined;
}
