import type { CalculatorCard } from '../../calculators/types';
import type { CalculatorTool } from '../../calculator-tools';

// zh-tw: translation of the English source. See docs/adding-a-language.md.
export const cards: Record<CalculatorTool, CalculatorCard['zh']> = {
  'bmi': {
      name: "BMI 計算機",
      summary:
        "用身高和體重算出你的身體質量指數（BMI），並查看它在世界衛生組織成人分類中的級別。",
    },
  'bmr': {
      name: '基礎代謝率計算機',
      summary: '並排比較三種公式算出的身體靜止時能量消耗：Mifflin-St Jeor、修訂版 Harris-Benedict 和 Katch-McArdle。',
    },
  'body-fat': {
      name: '體脂率計算機',
      summary: '用美國海軍圍度法，從頸圍、腰圍和身高估算體脂率。',
    },
  'calorie-deficit': {
      name: '熱量赤字計算機',
      summary: '選擇減重速度，查看你的維持熱量、每日熱量赤字，以及扣除後的每日目標熱量。',
    },
  'calories-burned': {
      name: '運動消耗熱量計算機',
      summary:
        '輸入體重，選擇活動與分鐘數，即可依該活動的 MET 值算出這次運動及每小時消耗的熱量。',
    },
  'heart-rate-zones': {
      name: '心率區間計算機',
      summary:
        '輸入年齡，查看估算的最大心率，以及中等強度與高強度的目標範圍；如果你知道自己的安靜心率，還能看到儲備心率法的版本。',
    },
  'ideal-weight': {
      name: '健康體重範圍計算機',
      summary: '查看你的身高對應世界衛生組織健康 BMI 範圍的體重區間，並列出四個經典理想體重公式作為歷史估算。',
    },
  'macro': {
      name: '巨量營養素計算機',
      summary: '依你的目標，把每日熱量分配成蛋白質、碳水化合物和脂肪的公克數，並逐一對照成人建議範圍。',
    },
  'protein': {
      name: "蛋白質計算機",
      summary:
        "依體重與族群，根據有出處的每公斤公克數，查看你每日的蛋白質攝取範圍。",
    },
  'sleep': {
      name: '睡眠計算機',
      summary:
        '選擇年齡層並輸入起床或就寢時間，即可查看符合建議睡眠時數的時間點；成人還可選擇以 90 分鐘週期計算。',
    },
  'tdee': {
      name: 'TDEE 計算機',
      summary: '用 Mifflin-St Jeor 公式估算你一天消耗的熱量與每日目標熱量。',
    },
  'waist-to-height': {
      name: '腰高比計算機',
      summary: '用腰圍除以身高，查看比值與對應的 NICE 分級，並提醒你把腰圍維持在身高的一半以下。',
    },
  'water-intake': {
      name: '飲水量計算機',
      summary: '並排查看歐洲食品安全局（EFSA）與美國國家科學院的每日總水分足夠攝取量，以公升和杯數表示。',
    },
  micronutrients: {
      name: '微量營養素計算器',
      summary: '依年齡和性別查看每日鐵、膳食纖維和鉀，以及鈉和添加糖的上限，還有其他維生素和礦物質',
    },
};
