import { ASIAN_ACTION_POINTS, calculateBmi, type BmiCategory } from './bmi';
import { BMI_TH } from './calculators/bmi/th';

/** Adult heights shown on the Thai BMI page, in 5 cm steps. */
export const TH_BMI_HEIGHTS_CM = [150, 155, 160, 165, 170, 175, 180, 185] as const;

const WHO_CATEGORY_ORDER: BmiCategory[] = ['underweight', 'normal', 'overweight', 'obese1', 'obese2', 'obese3'];

/**
 * WHO adult cut-offs already used by `whoCategory` and the Thai BMI copy.
 * Display strings match that copy: 18.50, 24.99, 25.00, 29.99, 30.00, 34.99, 35.00, 39.99, 40.00.
 */
const WHO_BMI_RANGE: Record<BmiCategory, string> = {
  underweight: 'ต่ำกว่า 18.50',
  normal: '18.50–24.99',
  overweight: '25.00–29.99',
  obese1: '30.00–34.99',
  obese2: '35.00–39.99',
  obese3: '40.00 ขึ้นไป',
};

export interface ThBmiCategoryRow {
  category: BmiCategory;
  label: string;
  bmiRange: string;
}

export interface ThBmiAsianPointRow {
  point: (typeof ASIAN_ACTION_POINTS)[number];
  label: string;
}

export interface ThBmiHeightRow {
  heightCm: number;
  healthyLowKg: number;
  healthyHighKg: number;
}

export const TH_BMI_GUIDE = {
  categoriesHeadingId: 'bmi-categories',
  categoriesTitle: 'ตารางเกณฑ์ BMI ตาม WHO และจุดเฝ้าระวังชาวเอเชีย',
  categoriesIntro:
    'เกณฑ์ BMI ผู้ใหญ่ของ WHO ในตารางด้านล่างใช้ค่าตัดชุดเดียวกับเครื่องคำนวณ คือต่ำกว่า 18.50 น้ำหนักน้อย 18.50–24.99 ช่วงปกติ และตั้งแต่ 25.00 ขึ้นไปตามระดับ จุดเฝ้าระวังชาวเอเชียคือ 23.0, 27.5, 32.5 และ 37.5 โดยไม่เปลี่ยนกลุ่ม WHO ค่าเหล่านี้ใช้กับผู้หญิงและผู้ชายเหมือนกัน',
  categoryHeaders: {
    group: 'กลุ่มตาม WHO',
    range: 'ค่า BMI (kg/m²)',
  },
  asianHeaders: {
    point: 'จุดเฝ้าระวังของ WHO สำหรับชาวเอเชีย',
    meaning: 'ความหมายในหน้านี้',
  },
  asianMeaning: 'บอกว่า BMI ถึงจุดนี้แล้ว ไม่เปลี่ยนกลุ่ม WHO ด้านบน',
  categoryNote:
    'WHO จัดกลุ่มผู้ใหญ่ด้วยค่าตัดชุดเดียวกันทุกเพศและทุกช่วงอายุ จุดเฝ้าระวังชาวเอเชียเป็นจุดเพิ่มด้านสาธารณสุข ไม่ใช่เกณฑ์ใหม่แทนตารางด้านบน',
  heightHeadingId: 'healthy-weight-by-height',
  heightTitle: 'ช่วงน้ำหนักตามส่วนสูงที่ BMI 18.5–24.9',
  heightIntro:
    'ตารางด้านล่างแสดงช่วงน้ำหนักที่ BMI 18.5 ถึง 24.9 ตามส่วนสูง 150 ถึง 185 ซม. ทีละ 5 ซม. ตัวเลขทุกช่องมาจากฟังก์ชันเดียวกับเครื่องคำนวณ คือน้ำหนักที่ BMI 18.5 และ 24.9 ของส่วนสูงนั้น ช่วงนี้เป็นค่าอ้างอิงสำหรับผู้ใหญ่ ไม่ใช่เป้าเฉพาะบุคคล และไม่แยกตามเพศ',
  heightHeaders: {
    height: 'ส่วนสูง',
    range: 'น้ำหนักที่ BMI 18.5–24.9',
  },
  heightNote:
    'เครื่องคำนวณด้านบนใช้ช่วงเดียวกันเมื่อคุณกรอกส่วนสูงของตัวเอง ตัวเลขปัดทศนิยมหนึ่งตำแหน่งเหมือนผลลัพธ์ของเครื่องมือ และเป็นข้อมูลทั่วไป ไม่ใช่คำแนะนำให้เพิ่มหรือลดน้ำหนัก',
} as const;

function healthyRangeAtHeight(heightCm: number): { healthyLowKg: number; healthyHighKg: number } {
  const result = calculateBmi({ age: 30, heightCm, weightKg: 65 });
  if (!result) {
    throw new Error(`Thai BMI height row out of range: ${heightCm} cm`);
  }
  return { healthyLowKg: result.healthyLowKg, healthyHighKg: result.healthyHighKg };
}

/** WHO category rows, labels taken from the Thai BMI copy. */
export function thBmiCategoryRows(): ThBmiCategoryRow[] {
  return WHO_CATEGORY_ORDER.map((category) => ({
    category,
    label: BMI_TH.categories[category],
    bmiRange: WHO_BMI_RANGE[category],
  }));
}

/** Asian action points from the same list the calculator uses. */
export function thBmiAsianPointRows(): ThBmiAsianPointRow[] {
  return ASIAN_ACTION_POINTS.map((point) => ({
    point,
    label: point.toFixed(1),
  }));
}

/** Height rows whose kilogram bounds come from `calculateBmi`. */
export function thBmiHeightRows(): ThBmiHeightRow[] {
  return TH_BMI_HEIGHTS_CM.map((heightCm) => ({
    heightCm,
    ...healthyRangeAtHeight(heightCm),
  }));
}
