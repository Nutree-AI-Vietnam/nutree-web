import { ASIAN_ACTION_POINTS, calculateBmi, type BmiCategory } from './bmi';
import { BMI_KO } from './calculators/bmi/ko';

/** Adult heights shown on the Korean BMI page, in 5 cm steps. */
export const KO_BMI_HEIGHTS_CM = [150, 155, 160, 165, 170, 175, 180, 185] as const;

const WHO_CATEGORY_ORDER: BmiCategory[] = ['underweight', 'normal', 'overweight', 'obese1', 'obese2', 'obese3'];

/**
 * WHO adult cut-offs already used by `whoCategory` and the Korean BMI copy.
 * Display strings match that copy: 18.50, 24.99, 25.00, 29.99, 30.00, 34.99, 35.00, 39.99, 40.00.
 */
const WHO_BMI_RANGE: Record<BmiCategory, string> = {
  underweight: '18.50 미만',
  normal: '18.50~24.99',
  overweight: '25.00~29.99',
  obese1: '30.00~34.99',
  obese2: '35.00~39.99',
  obese3: '40.00 이상',
};

export interface KoBmiCategoryRow {
  category: BmiCategory;
  label: string;
  bmiRange: string;
}

export interface KoBmiAsianPointRow {
  point: (typeof ASIAN_ACTION_POINTS)[number];
  label: string;
}

export interface KoBmiHeightRow {
  heightCm: number;
  healthyLowKg: number;
  healthyHighKg: number;
}

export const KO_BMI_GUIDE = {
  categoriesHeadingId: 'bmi-categories',
  categoriesTitle: 'WHO BMI 분류와 아시아인 조치 기준점',
  categoriesIntro:
    '아래 표의 WHO 성인 BMI 기준은 계산기와 같은 기준값을 씁니다. 18.50 미만은 저체중, 18.50~24.99는 정상 범위, 25.00부터는 단계별로 과체중과 비만으로 나뉩니다. 아시아인을 위한 WHO 조치 기준점은 23.0, 27.5, 32.5, 37.5이며 WHO 분류 자체는 바꾸지 않습니다. 이 값은 여성과 남성에게 같습니다.',
  categoryHeaders: {
    group: 'WHO 분류',
    range: 'BMI (kg/m²)',
  },
  asianHeaders: {
    point: '아시아인을 위한 WHO 조치 기준점',
    meaning: '이 페이지에서의 의미',
  },
  asianMeaning: 'BMI가 이 기준점에 도달했음을 알려 줄 뿐, 위의 WHO 분류는 바꾸지 않아요.',
  categoryNote:
    'WHO는 성별과 나이에 관계없이 같은 절단값으로 성인을 분류해요. 아시아인 조치 기준점은 공중보건용 추가 지점이며, 위 표를 대체하는 새 분류가 아니에요.',
  heightHeadingId: 'healthy-weight-by-height',
  heightTitle: '키별 BMI 18.5~24.9 체중 범위',
  heightIntro:
    '아래 표는 키 150~185cm를 5cm 간격으로 두고, 각 키에서 BMI 18.5와 24.9에 해당하는 체중 범위를 보여 줍니다. 모든 칸은 계산기와 같은 함수에서 나온 값입니다. 이 범위는 성인용 참고치이며 개인 목표가 아니고 성별로 나누지 않습니다. 위 계산기에 본인 키를 넣으면 같은 범위를 확인할 수 있습니다.',
  heightHeaders: {
    height: '키',
    range: 'BMI 18.5~24.9 체중',
  },
  heightNote:
    '위 계산기도 키를 넣으면 같은 범위를 보여 줘요. 숫자는 도구 결과와 같이 소수점 한 자리로 맞추며, 체중을 늘리거나 줄이라는 안내가 아닌 일반 정보예요.',
} as const;

function healthyRangeAtHeight(heightCm: number): { healthyLowKg: number; healthyHighKg: number } {
  const result = calculateBmi({ age: 30, heightCm, weightKg: 65 });
  if (!result) {
    throw new Error(`Korean BMI height row out of range: ${heightCm} cm`);
  }
  return { healthyLowKg: result.healthyLowKg, healthyHighKg: result.healthyHighKg };
}

/** WHO category rows, labels taken from the Korean BMI copy. */
export function koBmiCategoryRows(): KoBmiCategoryRow[] {
  return WHO_CATEGORY_ORDER.map((category) => ({
    category,
    label: BMI_KO.categories[category],
    bmiRange: WHO_BMI_RANGE[category],
  }));
}

/** Asian action points from the same list the calculator uses. */
export function koBmiAsianPointRows(): KoBmiAsianPointRow[] {
  return ASIAN_ACTION_POINTS.map((point) => ({
    point,
    label: point.toFixed(1),
  }));
}

/** Height rows whose kilogram bounds come from `calculateBmi`. */
export function koBmiHeightRows(): KoBmiHeightRow[] {
  return KO_BMI_HEIGHTS_CM.map((heightCm) => ({
    heightCm,
    ...healthyRangeAtHeight(heightCm),
  }));
}

/** Worked lookup used in the Korean FAQ: 168 cm and 65 kg, from `calculateBmi`. */
export function koBmiLookup168cm65kg() {
  const result = calculateBmi({ age: 30, heightCm: 168, weightKg: 65 });
  if (!result) throw new Error('Korean BMI lookup 168 cm / 65 kg out of range');
  return result;
}
