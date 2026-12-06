import type { CalculatorCard } from '../../calculators/types';
import type { CalculatorTool } from '../../calculator-tools';

// km: translation of the English source. See docs/adding-a-language.md.
export const cards: Record<CalculatorTool, CalculatorCard['ja']> = {
  'bmi': {
      name: "BMI計算",
      summary:
        "身長と体重からBMIを計算し、WHOの成人区分を確認できます。",
    },
  'bmr': {
      name: '基礎代謝計算',
      summary: '安静時に使うエネルギーを、ミフリン・セントジョール式、改訂ハリス・ベネディクト式、ケッチ・マカードル式の3つで並べて確認できます。',
    },
  'body-fat': {
      name: '体脂肪率の計算',
      summary: '首回り・ウエスト・身長から、米海軍の周囲径法で体脂肪率を推定します。',
    },
  'calorie-deficit': {
      name: '減量カロリー計算',
      summary: 'ペースを選ぶと、維持カロリー、1日の不足分、そこから得られる1日の目標カロリーが分かります。',
    },
  'calories-burned': {
      name: '消費カロリー計算',
      summary: '体重を入力し、運動の種類と時間を選ぶと、その運動の MET 値をもとに、1回分と1時間あたりの消費カロリーが分かります。',
    },
  'heart-rate-zones': {
      name: '心拍ゾーン計算',
      summary: '年齢を入力すると、推定最大心拍数と中強度・高強度の目標範囲が分かり、安静時心拍数が分かれば予備心拍数を使った結果も表示します。',
    },
  'ideal-weight': {
      name: '適正体重の範囲の計算',
      summary: '身長からBMIの正常範囲に当たる体重の範囲を示し、昔から使われる4つの標準体重式を歴史的な推定値として並べます。',
    },
  'macro': {
      name: 'マクロ計算',
      summary: '1日のカロリーを目的に合わせてタンパク質・炭水化物・脂質のグラム数に分け、成人向けの範囲と照らし合わせます。',
    },
  'protein': {
      name: "タンパク質計算",
      summary:
        "体重とグループに応じた1日のタンパク質の目安を、出典付きのg/kgの値から確認できます。",
    },
  'sleep': {
      name: '睡眠時間計算',
      summary: '年齢区分と起床時刻または就寝時刻を入力すると、推奨される睡眠時間に合う時刻が分かり、成人では約90分の周期での表示もできます。',
    },
  'tdee': {
      name: 'TDEE計算',
      summary: 'ミフリン・セントジョール式で、1日の消費カロリーと目標カロリーの目安を計算します。',
    },
  'waist-to-height': {
      name: 'ウエスト身長比の計算',
      summary: 'ウエストを身長で割って比とNICEの区分を確認し、ウエストを身長の半分未満に保つという目安も示します。',
    },
  'water-intake': {
      name: '水分摂取量計算',
      summary: 'EFSAと米国ナショナル・アカデミーズが示す1日の水分の目安量（総水分）を並べて、リットルとコップ数で確認できます。',
    },
};
