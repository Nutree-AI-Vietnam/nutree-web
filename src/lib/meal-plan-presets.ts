import { MEAL_PLAN_PATH } from './meal-plan';

/** Public indexable Vietnamese calorie meal-plan preset targets (pSEO). */
export const MEAL_PLAN_PRESETS = [1200, 1300, 1400, 1500, 1600, 1800, 2000] as const;
export type MealPlanPresetKcal = (typeof MEAL_PLAN_PRESETS)[number];

export interface MealPlanPresetGuide {
  whoFits: string;
  focusTip: string;
  swapTip: string;
}

/**
 * Distinct, tier-specific editorial guidance for each calorie preset so every page provides
 * genuine utility for that energy budget rather than boilerplate text.
 */
export const MEAL_PLAN_PRESET_GUIDES: Record<MealPlanPresetKcal, MealPlanPresetGuide> = {
  1200: {
    whoFits:
      'Thường chỉ phù hợp với nữ giới có vóc dáng nhỏ, ít vận động và có TDEE ước tính khoảng 1.450–1.550 kcal/ngày. Đây là mức năng lượng thấp, không nên tự ý cắt sâu hơn nữa.',
    focusTip:
      'Ở mốc 1.200 kcal, từng bữa ăn đều cần mật độ dinh dưỡng cao: ưu tiên đạm nạc và rau xanh để giữ no, tránh đồ uống nhiều đường như trà sữa vì một ly có thể chiếm tới gần một phần ba ngân sách cả ngày.',
    swapTip:
      'Nếu cảm thấy mệt, hoa mắt hoặc đói liên tục ở mức này, hãy nâng lên 1.300–1.400 kcal và tăng thêm 20–30 phút đi bộ mỗi ngày thay vì cố ép mức quá thấp.',
  },
  1300: {
    whoFits:
      'Thường gặp ở nữ giới làm việc văn phòng, chiều cao trung bình khoảng 150–160 cm và TDEE quanh mức 1.600–1.700 kcal đang muốn tạo thâm hụt vừa phải.',
    focusTip:
      'Chia đều đạm vào cả ba bữa sáng, trưa, tối để tránh tụt năng lượng buổi chiều. Các món nước ít béo như phở nạc, hủ tiếu thịt heo hoặc cơm gà ức luộc rất dễ khớp mức 1.300 kcal.',
    swapTip:
      'Nếu buổi chiều hay thèm đồ ngọt, bạn có thể bớt nửa chén cơm bữa trưa để dành khoảng 100 kcal cho 1 ly cà phê sữa ít sữa đặc hoặc trái cây tươi.',
  },
  1400: {
    whoFits:
      'Phù hợp với nhiều phụ nữ trưởng thành ít hoặc vận động nhẹ (TDEE khoảng 1.700–1.850 kcal) muốn giảm mỡ đều đặn mà vẫn ăn được các món Việt quen thuộc ngoài quán.',
    focusTip:
      'Mức 1.400 kcal đủ rộng cho 3 bữa chính trọn vẹn nếu hạn chế món chiên ngập dầu và nước sốt béo. Ưu tiên dặn quán lấy nửa cơm hoặc thêm rau luộc khi ăn cơm phần.',
    swapTip:
      'Với ngày có tiệc cuối tuần, bạn có thể áp dụng ngân sách calo tuần để bù trừ nhẹ 100–150 kcal ở các ngày còn lại thay vì bỏ luôn kế hoạch.',
  },
  1500: {
    whoFits:
      'Một trong những mốc phổ biến nhất cho người trưởng thành có TDEE khoảng 1.850–2.000 kcal (nữ vận động vừa hoặc nam giới ít vận động, vóc dáng nhỏ).',
    focusTip:
      'Ở mức 1.500 kcal, bạn có thể ăn đa dạng bún, phở, cơm gà hoặc cơm tấm mà vẫn giữ được thâm hụt ổn định nếu kiểm soát tốt dầu mỡ ẩn và đồ uống buổi chiều.',
    swapTip:
      'Nếu tập gym 3–4 buổi/tuần, hãy ưu tiên đổi một món nhiều tinh bột sang món giàu đạm (như ức gà luộc, cá kho nhạt, trứng) để bảo toàn khối cơ.',
  },
  1600: {
    whoFits:
      'Thường phù hợp với nữ giới tập luyện thường xuyên hoặc nam giới làm văn phòng có TDEE khoảng 1.950–2.150 kcal muốn giảm mỡ bền vững, ít cảm giác gò bó.',
    focusTip:
      'Mốc 1.600 kcal cho phép thêm một bữa phụ nhỏ (như trứng luộc, sữa chua không đường hoặc 1 ly cà phê sữa đá) mà vẫn ăn đủ 3 bữa chính cùng gia đình hoặc đồng nghiệp.',
    swapTip:
      'Theo dõi cân nặng trung bình theo tuần trong 2–3 tuần; nếu cân chưa giảm sau khi ghi chép trung thực, hãy tăng thêm bước đi bộ hằng ngày trước khi cắt tiếp calo.',
  },
  1800: {
    whoFits:
      'Phù hợp với nam giới trưởng thành có TDEE khoảng 2.200–2.400 kcal đang giảm mỡ, hoặc nữ giới vận động mạnh / tập thể thao đều đặn muốn giữ cân và cải thiện thể lực.',
    focusTip:
      'Với 1.800 kcal, ưu tiên đặt mục tiêu đạm tối thiểu trước (tính bằng công cụ tính protein), sau đó phân bổ tinh bột quanh khung giờ tập luyện để duy trì hiệu suất.',
    swapTip:
      'Bạn có thể thoải mái chọn các suất ăn đầy đặn hơn như bún bò Huế, cơm tấm sườn trứng hoặc mì Quảng miễn cân đối lại hai bữa còn lại nhẹ hơn.',
  },
  2000: {
    whoFits:
      'Thường là mức giảm mỡ nhẹ của nam giới có thể trạng cao lớn / tập nặng (TDEE từ 2.400 kcal trở lên), hoặc mức giữ cân tham chiếu của nhiều người trưởng thành vận động trung bình.',
    focusTip:
      'Dù ngân sách 2.000 kcal khá thoải mái, vẫn nên tránh dồn quá nhiều calo từ đồ chiên rán và nước ngọt để đảm bảo đủ chất xơ, vitamin và đạm cho phục hồi cơ bắp.',
    swapTip:
      'Nếu mục tiêu là tăng cơ (recomp hoặc bulk nhẹ), hãy kiểm tra lại TDEE hiện tại và tăng dần 150–250 kcal khi cân nặng đi ngang nhiều tuần.',
  },
};

export function mealPlanPresetSlug(kcal: number): string {
  return `${kcal}-calo`;
}

export function mealPlanPresetPath(kcal: number): string {
  return `${MEAL_PLAN_PATH}/${mealPlanPresetSlug(kcal)}`;
}

export function parseMealPlanPresetSlug(slug: string): MealPlanPresetKcal | null {
  const match = /^(\d+)-calo$/.exec(slug);
  if (!match) return null;
  const kcal = Number(match[1]);
  return MEAL_PLAN_PRESETS.find((item) => item === kcal) ?? null;
}
