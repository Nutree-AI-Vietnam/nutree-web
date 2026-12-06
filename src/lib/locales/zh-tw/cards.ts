import type { CalculatorCard } from '../../calculators/types';
import type { CalculatorTool } from '../../calculator-tools';

// zh-tw: translation of the English source. See docs/adding-a-language.md.
export const cards: Record<CalculatorTool, CalculatorCard['zh']> = {
  'bmi': {
      name: "BMI 计算器",
      summary:
        "根据身高和体重计算体质指数（BMI），并查看世卫组织的成人分类。",
    },
  'bmr': {
      name: '基础代谢率计算器',
      summary: '用三种公式并排查看身体静息时消耗的能量：Mifflin-St Jeor、修订版 Harris-Benedict 和 Katch-McArdle。',
    },
  'body-fat': {
      name: '体脂率计算器',
      summary: '根据颈围、腰围和身高，用美国海军围度法估算体脂率。',
    },
  'calorie-deficit': {
      name: '热量缺口计算器',
      summary: '选择减重速度，查看维持热量、每日热量缺口和由此得到的每日目标热量。',
    },
  'calories-burned': {
      name: '运动消耗热量计算器',
      summary: '输入体重，选择运动项目和时长，即可根据该运动的 MET 值算出这次运动和每小时的消耗热量。',
    },
  'heart-rate-zones': {
      name: '心率区间计算器',
      summary: '输入年龄，查看估算最大心率以及中等强度和高强度的目标范围；如果知道静息心率，还会给出心率储备法的结果。',
    },
  'ideal-weight': {
      name: '健康体重范围计算器',
      summary: '按身高查看对应 BMI 正常范围的体重范围，并列出四个经典理想体重公式作为历史估算。',
    },
  'macro': {
      name: '宏量营养素计算器',
      summary: '按目标把每日热量分成蛋白质、碳水化合物和脂肪的克数，并与成年人的参考范围对照。',
    },
  'protein': {
      name: "蛋白质计算器",
      summary:
        "根据体重和人群类别，用有出处的每公斤克数参考值，查看每日蛋白质范围。",
    },
  'sleep': {
      name: '睡眠时间计算器',
      summary: '选择年龄段并输入起床时间或入睡时间，即可看到符合推荐睡眠时长的时间点，成年人还可选择按约 90 分钟周期查看。',
    },
  'tdee': {
      name: 'TDEE 计算器',
      summary: '用 Mifflin-St Jeor 公式估算每日消耗的热量和目标热量。',
    },
  'waist-to-height': {
      name: '腰高比计算器',
      summary: '用腰围除以身高，查看比值及其对应的 NICE 分档，并给出把腰围保持在身高一半以下的提示。',
    },
  'water-intake': {
      name: '饮水量计算器',
      summary: '并排查看欧洲食品安全局和美国国家科学院给出的每日总水分适宜摄入量，并换算成升和杯数。',
    },
};
