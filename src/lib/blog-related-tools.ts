import type { BlogLocale } from './blog-locales';

/**
 * Contextual tool links for posts that already rank for a calorie or explainer query.
 * Each calorie post names its own dish and uses its own anchor text. An anchor is reused
 * only when an older post already points that exact phrase at the same URL.
 */
export interface RelatedToolLink {
  href: string;
  anchor: string;
}

export interface RelatedToolBlockCopy {
  heading: string;
  links: RelatedToolLink[];
  /** One or two sentences. `{0}` … `{n}` are replaced by the link anchors, in order. */
  template: string;
}

const TDEE_VI: RelatedToolLink = { href: '/tinh-tdee', anchor: 'tính TDEE' };
const SCAN_VI: RelatedToolLink = { href: '/app-scan-calo', anchor: 'app scan calo bằng hình ảnh của Nutree' };
const MACRO_VI: RelatedToolLink = { href: '/tinh-macro', anchor: 'công cụ tính macro' };
const DEFICIT_VI: RelatedToolLink = { href: '/tinh-tham-hut-calo', anchor: 'tính thâm hụt calo' };

const TDEE_EN: RelatedToolLink = { href: '/en/tdee-calculator', anchor: 'TDEE calculator' };
const SCAN_EN: RelatedToolLink = { href: '/en/ai-calorie-scanner', anchor: 'AI Calorie Scanner' };
const MACRO_EN: RelatedToolLink = { href: '/en/macro-calculator', anchor: 'macro calculator' };
const PROTEIN_EN: RelatedToolLink = { href: '/en/protein-calculator', anchor: 'protein calculator' };
const DEFICIT_EN: RelatedToolLink = { href: '/en/calorie-deficit-calculator', anchor: 'calorie deficit calculator' };
const SLEEP_EN: RelatedToolLink = { href: '/en/sleep-calculator', anchor: 'sleep calculator' };

const TDEE_ES: RelatedToolLink = { href: '/es/tdee-calculator', anchor: 'calculadora de TDEE' };
const PROTEIN_ES: RelatedToolLink = { href: '/es/protein-calculator', anchor: 'calculadora de proteínas' };
const MACRO_ES: RelatedToolLink = { href: '/es/macro-calculator', anchor: 'calculadora de macros' };
const BURNED_ES: RelatedToolLink = { href: '/es/calories-burned-calculator', anchor: 'calculadora de calorías quemadas' };

const BREAKFAST_VI: RelatedToolLink = { href: '/blog/mon-an-sang-it-calo', anchor: 'món ăn sáng ít calo' };
const MEAL_PLAN_VI: RelatedToolLink = {
  href: '/thuc-don-giam-can',
  anchor: 'thực đơn giảm cân 1 ngày từ món Việt',
};

const TDEE = '/tinh-tdee';
const SCAN = '/app-scan-calo';
const PROTEIN = '/tinh-protein';
const BMI = '/tinh-bmi';

function calorieBlock(template: string, links: RelatedToolLink[]): RelatedToolBlockCopy {
  return { heading: 'Công cụ đi cùng bài', links, template };
}

/**
 * One block per Vietnamese dish-calorie post. Every post links the daily energy tool and the
 * photo scanner. A third link is protein when the dish's protein is part of the article, or BMI
 * when the article is about a drink or a topping-heavy dish and body weight. A few posts also
 * link the one-day Vietnamese meal plan or the most-logged dishes roundup. At most four.
 */
const VI_CALORIE_POSTS: Record<string, RelatedToolBlockCopy> = {
  'pho-bo-bao-nhieu-calo': calorieBlock(
    'Tô phở trong bài nên đặt cạnh {0} để thấy nó chiếm bao nhiêu phần năng lượng cả ngày. Phần thịt bò thì đối chiếu với {1}; khi chỉ có ảnh tô phở, {2} ước tính từ ảnh. So tô với các món sáng khác ở {3}.',
    [
      { href: TDEE, anchor: 'nhu cầu calo mỗi ngày' },
      { href: PROTEIN, anchor: 'lượng đạm cần theo cân nặng' },
      { href: SCAN, anchor: 'quét calo từ ảnh món ăn' },
      BREAKFAST_VI,
    ]
  ),
  'bun-cha-bao-nhieu-calo': calorieBlock(
    'Suất bún chả rõ nghĩa hơn khi so với {0}. Nếu bạn đang ở quán và chỉ kịp chụp đĩa, {1} đọc calo từ ảnh. Suất đó có thể vào {2}. Xem thêm {3}.',
    [
      { href: TDEE, anchor: 'mức năng lượng tiêu hao trong ngày' },
      { href: SCAN, anchor: 'ước tính calo từ ảnh đĩa ăn' },
      { href: '/thuc-don-giam-can', anchor: 'thực đơn giảm cân 1 ngày từ món Việt' },
      { href: '/blog/mon-viet-duoc-log-nhieu-nhat', anchor: 'món Việt được log nhiều nhất' },
    ]
  ),
  'bun-bo-hue-bao-nhieu-calo': calorieBlock(
    'Tô bún bò Huế thường nặng hơn một bữa nhẹ, nên đối chiếu với {0}. Muốn tách phần đạm của thịt và chả, mở {1}. Ảnh tô ăn ngoài có thể đưa vào {2}. So tô với các món sáng khác ở {3}.',
    [
      { href: TDEE, anchor: 'calo cơ thể đốt mỗi ngày' },
      { href: PROTEIN, anchor: 'nhu cầu protein mỗi ngày' },
      { href: SCAN, anchor: 'chụp ảnh món để ước tính calo' },
      BREAKFAST_VI,
    ]
  ),
  'com-tam-bao-nhieu-calo': calorieBlock(
    'Đĩa cơm tấm gồm cơm, sườn và trứng, nên vừa xem {0} vừa xem {1} cho phần đạm. Khi gọi món ở quán, {2} giúp ước lượng từ ảnh đĩa. Đĩa đó có thể vào {3}.',
    [
      { href: TDEE, anchor: 'mục tiêu calo hằng ngày' },
      { href: PROTEIN, anchor: 'công cụ tính lượng đạm' },
      { href: SCAN, anchor: 'scan ảnh bữa ăn' },
      MEAL_PLAN_VI,
    ]
  ),
  'bun-thit-nuong-bao-nhieu-calo': calorieBlock(
    'Tô bún thịt nướng có thịt nướng và đôi khi cả chả giò. Đặt tô cạnh {0}, rồi xem phần đạm với {1}. Ảnh tô trên bàn ước tính được bằng {2}. Tô đó có thể vào {3}.',
    [
      { href: TDEE, anchor: 'ước tính calo cần trong ngày' },
      { href: PROTEIN, anchor: 'lượng protein theo cân nặng' },
      { href: SCAN, anchor: 'app quét calo bằng hình ảnh' },
      { href: '/thuc-don-giam-can', anchor: 'thực đơn giảm cân 1 ngày từ món Việt' },
    ]
  ),
  'com-ga-bao-nhieu-calo': calorieBlock(
    'Đĩa cơm gà đổi calo nhiều theo phần da và lượng cơm. So đĩa với {0}. Ảnh đĩa thì {1} ước tính nhanh. Đĩa đó có thể vào {2}. Xem thêm {3}.',
    [
      { href: TDEE, anchor: 'calo duy trì trong một ngày' },
      { href: SCAN, anchor: 'nhận diện calo từ ảnh món' },
      { href: '/thuc-don-giam-can', anchor: 'thực đơn giảm cân 1 ngày từ món Việt' },
      { href: '/blog/mon-viet-duoc-log-nhieu-nhat', anchor: 'món Việt được log nhiều nhất' },
    ]
  ),
  'banh-mi-thit-bao-nhieu-calo': calorieBlock(
    'Một ổ bánh mì thịt là bữa sáng gọn. Đối chiếu ổ với {0}, phần chả và thịt với {1}, và nếu chỉ có ảnh ổ bánh thì dùng {2}. So ổ với các món sáng khác ở {3}.',
    [
      { href: TDEE, anchor: 'nhu cầu năng lượng cả ngày' },
      { href: PROTEIN, anchor: 'mục tiêu protein hằng ngày' },
      { href: SCAN, anchor: 'scan ảnh ổ bánh mì' },
      BREAKFAST_VI,
    ]
  ),
  'goi-cuon-bao-nhieu-calo': calorieBlock(
    'Gỏi cuốn nhẹ hơn nhiều món cơm, nhưng nước chấm vẫn cộng thêm. So đĩa với {0}. Nhân tôm thịt thì xem {1}. Ảnh đĩa cuốn có thể đưa vào {2}. Xem thêm {3}.',
    [
      { href: TDEE, anchor: 'mức calo cơ thể dùng mỗi ngày' },
      { href: PROTEIN, anchor: 'tính đạm theo cân nặng' },
      { href: SCAN, anchor: 'ước lượng calo bằng ảnh món' },
      { href: '/blog/mon-viet-duoc-log-nhieu-nhat', anchor: 'món Việt được log nhiều nhất' },
    ]
  ),
  'bun-dau-mam-tom-bao-nhieu-calo': calorieBlock(
    'Mẹt bún đậu nặng chủ yếu vì đậu rán. Đặt mẹt cạnh {0}, phần đậu và thịt luộc cạnh {1}, và ảnh mẹt thì dùng {2}.',
    [
      { href: TDEE, anchor: 'tổng năng lượng tiêu hao mỗi ngày' },
      { href: PROTEIN, anchor: 'nhu cầu đạm của bạn' },
      { href: SCAN, anchor: 'chụp mẹt đồ ăn để xem calo' },
    ]
  ),
  'cha-gio-bao-nhieu-calo': calorieBlock(
    'Chả giò chiên đặc calo vì dầu. Vài cuốn vẫn nên tính vào {0}. Nhân thịt thì đối chiếu {1}. Ảnh đĩa cuốn có thể đưa vào {2}.',
    [
      { href: TDEE, anchor: 'calo tiêu hao của cả ngày' },
      { href: PROTEIN, anchor: 'lượng đạm cần mỗi ngày' },
      { href: SCAN, anchor: 'quét ảnh đĩa thức ăn' },
    ]
  ),
  'trung-vit-lon-bao-nhieu-calo': calorieBlock(
    'Một quả trứng vịt lộn có cả calo và đạm. Đặt quả trứng vào {0} và phần đạm vào {1}. Ảnh đĩa trứng thì {2} đọc giúp. So trứng với các món sáng khác ở {3}.',
    [
      { href: TDEE, anchor: 'nhu cầu calo theo vận động' },
      { href: PROTEIN, anchor: 'protein mỗi ký cân nặng' },
      { href: SCAN, anchor: 'app ước tính calo từ hình món' },
      BREAKFAST_VI,
    ]
  ),
  'banh-bao-bao-nhieu-calo': calorieBlock(
    'Chiếc bánh bao nhân thịt gói cả vỏ bột và phần nhân. So chiếc bánh với {0}, nhân thịt với {1}, và ảnh chiếc bánh với {2}. So bánh với các món sáng khác ở {3}.',
    [
      { href: TDEE, anchor: 'mục tiêu năng lượng mỗi ngày' },
      { href: PROTEIN, anchor: 'tính protein theo nhóm và cân nặng' },
      { href: SCAN, anchor: 'ước tính calo từ ảnh bánh' },
      BREAKFAST_VI,
    ]
  ),
  'banh-cuon-bao-nhieu-calo': calorieBlock(
    'Đĩa bánh cuốn nhân thịt chủ yếu là bột gạo; đạm nằm ở nhân và chả. Xem {0} cho cả ngày và {1} cho phần đạm. Ảnh đĩa bánh cuốn thì dùng {2}. So đĩa với các món sáng khác ở {3}.',
    [
      { href: TDEE, anchor: 'công cụ ước tính calo mỗi ngày' },
      { href: PROTEIN, anchor: 'nhu cầu protein theo cân nặng' },
      { href: SCAN, anchor: 'chụp ảnh đĩa ăn để tính calo' },
      BREAKFAST_VI,
    ]
  ),
  'bun-rieu-bao-nhieu-calo': calorieBlock(
    'Tô bún riêu có riêu cua, đậu và có khi cả giò. Đặt tô cạnh {0}, phần đạm cạnh {1}. Ảnh tô ở quán ước tính bằng {2}. Tô đó có thể vào {3}.',
    [
      { href: TDEE, anchor: 'năng lượng tiêu hao hằng ngày' },
      { href: PROTEIN, anchor: 'công cụ ước tính protein' },
      { href: SCAN, anchor: 'scan tô bún từ ảnh' },
      MEAL_PLAN_VI,
    ]
  ),
  'bun-cha-ca-bao-nhieu-calo': calorieBlock(
    'Tô bún chả cá có cả chả chiên và chả hấp. So tô với {0} và phần cá với {1}. Khi chỉ có ảnh tô, dùng {2}.',
    [
      { href: TDEE, anchor: 'mức calo duy trì theo cân nặng' },
      { href: PROTEIN, anchor: 'đạm cần mỗi ngày' },
      { href: SCAN, anchor: 'ước tính calo của tô ăn từ ảnh' },
    ]
  ),
  'mi-quang-bao-nhieu-calo': calorieBlock(
    'Tô mì Quảng nặng thêm ở đậu phộng và dầu, không chỉ ở sợi mì. Đối chiếu tô với {0}. Thịt và tôm thì xem {1}. Ảnh tô mì có thể đưa vào {2}.',
    [
      { href: TDEE, anchor: 'tính năng lượng tiêu hao mỗi ngày' },
      { href: PROTEIN, anchor: 'lượng protein phù hợp với cân nặng' },
      { href: SCAN, anchor: 'quét ảnh một tô mì' },
    ]
  ),
  'hu-tieu-bao-nhieu-calo': calorieBlock(
    'Tô hủ tiếu đổi calo theo phần thịt và theo kiểu nước hay khô. So tô với {0}, phần heo và tôm với {1}. Ảnh tô hủ tiếu ước tính bằng {2}. So tô với các món sáng khác ở {3}.',
    [
      { href: TDEE, anchor: 'calo cần dựa trên cân nặng và vận động' },
      { href: PROTEIN, anchor: 'mục tiêu đạm mỗi ngày' },
      { href: SCAN, anchor: 'app đọc calo từ ảnh món nước' },
      BREAKFAST_VI,
    ]
  ),
  'banh-canh-bao-nhieu-calo': calorieBlock(
    'Tô bánh canh cá thường nhẹ hơn mì Quảng hay bún bò, nhưng vẫn là một bữa. Đặt tô cạnh {0}. Phần chả cá thì xem {1}. Ảnh tô ước tính được với {2}. Tô đó có thể vào {3}.',
    [
      { href: TDEE, anchor: 'nhu cầu năng lượng theo ngày' },
      { href: PROTEIN, anchor: 'tính đạm từ cân nặng' },
      { href: SCAN, anchor: 'scan ảnh tô bánh canh' },
      MEAL_PLAN_VI,
    ]
  ),
  'tra-sua-tran-chau-bao-nhieu-calo': calorieBlock(
    'Ly trà sữa dễ uống ngoài bữa, nên cộng vào {0} chứ đừng để nó đứng riêng. Nếu bạn đang theo dõi cân nặng, {1} là một số đo khác với calo của ly. Ảnh ly trên tay ước tính bằng {2}. So ly với các món sáng khác ở {3}.',
    [
      { href: TDEE, anchor: 'ngân sách năng lượng mỗi ngày' },
      { href: BMI, anchor: 'chỉ số khối cơ thể' },
      { href: SCAN, anchor: 'ước tính calo từ ảnh đồ uống' },
      BREAKFAST_VI,
    ]
  ),
  'ca-phe-sua-da-bao-nhieu-calo': calorieBlock(
    'Phần lớn calo của ly cà phê sữa nằm ở sữa đặc. Đặt ly đó vào {0}. Cân nặng là chuyện khác, xem {1}. Ảnh ly chưa khuấy vẫn ước tính được với {2}. So ly với các món sáng khác ở {3}.',
    [
      { href: TDEE, anchor: 'công cụ tính năng lượng tiêu hao mỗi ngày' },
      { href: BMI, anchor: 'tính chỉ số BMI' },
      { href: SCAN, anchor: 'quét ảnh thức ăn và đồ uống' },
      BREAKFAST_VI,
    ]
  ),
  'xoi-bao-nhieu-calo': calorieBlock(
    'Gói xôi đổi calo theo topping hơn là theo nếp. So gói với {0}. Nếu bạn đang xem cân nặng chứ không chỉ một bữa, {1} tính từ chiều cao và cân. Ảnh gói xôi ước tính bằng {2}. So gói với các món sáng khác ở {3}.',
    [
      { href: TDEE, anchor: 'calo bạn đốt trong ngày' },
      { href: BMI, anchor: 'công cụ tính BMI' },
      { href: SCAN, anchor: 'quét calo của món ăn từ ảnh' },
      BREAKFAST_VI,
    ]
  ),
  'com-chien-bao-nhieu-calo': calorieBlock(
    'Cơm chiên nhiều dầu hơn cơm trắng, nên một đĩa quán dễ vượt một bữa. Đối chiếu đĩa với {0}. Cân nặng theo chiều cao là {1}. Ảnh đĩa cơm chiên thì dùng {2}.',
    [
      { href: TDEE, anchor: 'năng lượng cần cho cả ngày' },
      { href: BMI, anchor: 'tính BMI từ chiều cao và cân nặng' },
      { href: SCAN, anchor: 'ước tính calo bằng cách chụp đĩa' },
    ]
  ),
  'banh-xeo-bao-nhieu-calo': calorieBlock(
    'Một cái bánh xèo đã gần một bữa nhỏ, hai cái là bữa nặng. So với {0}. Nếu câu hỏi là cân nặng chứ không phải một cái bánh, xem {1}. Ảnh cái bánh giòn ước tính bằng {2}.',
    [
      { href: TDEE, anchor: 'mức tiêu hao năng lượng hằng ngày' },
      { href: BMI, anchor: 'chỉ số BMI' },
      { href: SCAN, anchor: 'scan ảnh món chiên' },
    ]
  ),
};

export const VI_CALORIE_POST_SLUGS: readonly string[] = Object.keys(VI_CALORIE_POSTS);

const VI_EXPLAINER: Record<string, RelatedToolBlockCopy> = {
  'tdee-la-gi': {
    heading: 'Công cụ đi cùng bài',
    links: [TDEE_VI, MACRO_VI],
    template: 'Bài giải thích TDEE là gì. Muốn ra con số của bạn, mở công cụ {0}. Để chia protein, carb và chất béo từ mục tiêu calo, dùng {1}.',
  },
  'macro-la-gi': {
    heading: 'Công cụ đi cùng bài',
    links: [MACRO_VI],
    template: 'Cách chia protein, carb và chất béo từ mục tiêu calo nằm ở {0}.',
  },
  'tham-hut-calo-la-gi': {
    heading: 'Công cụ đi cùng bài',
    links: [DEFICIT_VI, MACRO_VI],
    template: 'Muốn thử một mức thiếu theo cân nặng và vận động của bạn, mở công cụ {0}. Khi đã có mục tiêu calo, chia gram bằng {1}.',
  },
  'app-tinh-calo-bang-hinh-anh': {
    heading: 'Công cụ đi cùng bài',
    links: [SCAN_VI],
    template: 'Trang {0} mô tả quét ảnh, mã vạch và nhãn trong ứng dụng Nutree.',
  },
  'an-bao-nhieu-protein-de-giam-mo': {
    heading: 'Công cụ đi cùng bài',
    links: [
      { href: PROTEIN, anchor: 'tính protein' },
      MACRO_VI,
      TDEE_VI,
    ],
    template: 'Khoảng g/kg trong bài tính được bằng {0}. Gram cả ngày nằm cạnh carb và chất béo ở {1}. Mục tiêu calo để chia số đó lấy từ {2}.',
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
  'does-lack-of-sleep-make-you-hungry': {
    heading: 'Tool for this article',
    links: [SLEEP_EN, DEFICIT_EN],
    template: 'To pick a bedtime that fits the hour you need to wake, use the {0}. If a short night is followed by a lighter eating day, the {1} turns a chosen pace into a daily target.',
  },
  'how-much-protein-per-day-to-lose-weight': {
    heading: 'Tool for this article',
    links: [PROTEIN_EN, MACRO_EN, DEFICIT_EN],
    template: 'The {0} turns body weight into a daily gram range. To see those grams next to carbohydrate and fat, use the {1}. For a daily calorie target at a chosen pace, use the {2}.',
  },
};

function esBlock(template: string, links: RelatedToolLink[]): RelatedToolBlockCopy {
  return { heading: 'Herramientas para este artículo', links, template };
}

/**
 * Spanish posts already link some calculators in the article body. Each block only adds
 * calculator URLs that the same post does not already link inline.
 */
const ES_BLOCKS: Record<string, RelatedToolBlockCopy> = {
  'como-calcular-deficit-calorico': esBlock(
    'Para un rango de proteína según el peso, usa la {0}. Si también anotas el gasto de caminar o entrenar, la {1} estima esas calorías.',
    [PROTEIN_ES, BURNED_ES]
  ),
  'que-es-el-tdee-y-como-calcularlo': esBlock(
    'El TDEE es el gasto del día. Para un rango de proteína según el peso, usa la {0}. El gasto de una sesión concreta está en la {1}.',
    [PROTEIN_ES, BURNED_ES]
  ),
  'perder-grasa-y-perder-peso-es-lo-mismo': esBlock(
    'Antes de restar calorías, estima el gasto con la {0}. El rango de proteína según el peso está en la {1}. Para repartir ese objetivo en gramos, usa la {2}. El gasto de caminar o entrenar se estima con la {3}.',
    [TDEE_ES, PROTEIN_ES, MACRO_ES, BURNED_ES]
  ),
  'cuantas-calorias-tiene-una-taza-de-arroz-cocido': esBlock(
    'Los hidratos de esa taza encajan en el día con la {0}. Si anotas el gasto de una caminata o un entrenamiento, usa la {1}.',
    [MACRO_ES, BURNED_ES]
  ),
  'cuanto-aceite-absorben-las-papas-fritas': esBlock(
    'El aceite suma al total del día: estima el gasto con la {0} y un rango de proteína con la {1}. Para ver grasa junto a proteína e hidratos, usa la {2}. El gasto de moverte está en la {3}.',
    [TDEE_ES, PROTEIN_ES, MACRO_ES, BURNED_ES]
  ),
};

export function relatedToolBlock(locale: BlogLocale, slug: string): RelatedToolBlockCopy | undefined {
  if (locale === 'vi') return VI_EXPLAINER[slug] ?? VI_CALORIE_POSTS[slug];
  if (locale === 'en') return EN_BLOCKS[slug];
  if (locale === 'es') return ES_BLOCKS[slug];
  return undefined;
}
