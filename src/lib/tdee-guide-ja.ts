import type { TdeeGuide, TdeeReferenceRow } from './tdee-content';
import { calculateTdee, type Sex } from './tdee';

function referenceRow(sex: Sex, heightCm: number, weightKg: number): TdeeReferenceRow {
  const light = calculateTdee({
    sex,
    age: 30,
    heightCm,
    weightKg,
    activity: 'light',
    goal: 'cut',
  });
  const moderate = calculateTdee({
    sex,
    age: 30,
    heightCm,
    weightKg,
    activity: 'moderate',
    goal: 'recomp',
  });
  if (!light || !moderate) {
    throw new Error(`TDEE reference row out of range: ${sex} ${weightKg} kg`);
  }
  return {
    weightKg,
    bmr: light.bmr,
    tdeeLight: light.tdee,
    cut: light.target,
    tdeeModerate: moderate.tdee,
    proteinLow: light.proteinLow,
    proteinHigh: light.proteinHigh,
  };
}

const FEMALE_WEIGHTS = [45, 50, 55, 60, 65] as const;
const MALE_WEIGHTS = [55, 60, 70, 80, 90] as const;

function femaleRows(): TdeeReferenceRow[] {
  return FEMALE_WEIGHTS.map((weightKg) => referenceRow('female', 160, weightKg));
}

function maleRows(): TdeeReferenceRow[] {
  return MALE_WEIGHTS.map((weightKg) => referenceRow('male', 170, weightKg));
}

/**
 * Japanese explainer. Worked-example figures and every reference-table cell come from
 * `calculateTdee` (nearest 10 kcal), written with a comma for thousands and a period for decimals.
 */
export const TDEE_JA_GUIDE: TdeeGuide = {
  meaningTitle: 'TDEE計算とは？',
  meaning:
    'TDEE計算は基礎代謝に身体活動レベルを掛け、1日の総消費カロリーを出します。このページはMifflin-St Jeor式のBMRにFAO/WHO/UNUのPAL中央値を掛け、結果を10kcal単位に丸めます。食事計画の参考であり、診断ではありません。',
  activityTitle: '身体活動レベル（PAL）の表',
  activityIntro:
    'PALはTDEEが基礎代謝の何倍かを示します。NutreeはFAO/WHO/UNUの3区分を使い、中央値1.55、1.85、2.20をBMRに掛け、区分の両端も表示します。1回の運動ではなく、1週間の過ごし方に近い区分を選んでください。',
  activityHeaders: {
    level: 'このページの区分',
    band: 'PALの範囲',
    midpoint: '計算に使う中央値',
    examples: '生活の例',
  },
  activityRows: [
    {
      level: '低い（座りがち、軽い活動）',
      band: '1.40〜1.69',
      midpoint: '1.55',
      examples: 'デスクワーク中心、運動は少なめ、週を通して軽い歩行程度',
    },
    {
      level: 'ふつう',
      band: '1.70〜1.99',
      midpoint: '1.85',
      examples: '建設作業、立ち仕事が多い、または1日1時間ほどのランニング',
    },
    {
      level: '高い',
      band: '2.00〜2.40',
      midpoint: '2.20',
      examples: '機械を使わない農作業、一日中の肉体労働、または1日2時間ほどの水泳',
    },
  ],
  activityNote:
    '1.55、1.85、2.20は3区分の中央値を小数第2位に丸めた値です。(1.40 + 1.69) / 2 = 1.545、(1.70 + 1.99) / 2 = 1.845、(2.00 + 2.40) / 2 = 2.20。このページは別の活動係数は使いません。',
  exampleTitle: '女性と男性のTDEE計算例',
  example: [
    '下の2例は上の計算ツールと同じ式で、10kcal単位に丸めています。30歳女性・160cm・58kgと30歳男性・170cm・70kgは、どちらも軽い活動PAL 1.55で減量を選ぶと、TDEEはそれぞれ約1,970kcalと2,510kcalです。300kcalを引くと目標は1日1,670kcalと2,210kcalです。',
    '30歳女性、160cm、58kg、軽い活動（PAL 1.55、目的は減量）：女性のMifflin-St Jeor式は 10 × 体重(kg) + 6.25 × 身長(cm) − 5 × 年齢 − 161、つまり 10 × 58 + 6.25 × 160 − 5 × 30 − 161 = 1,269kcalです。ページはエネルギーを10kcal単位に丸めるので、基礎代謝は1,270kcalと表示されます。軽い区分の中央値は1.55で、1,269 × 1.55 = 1,966.95、TDEEは1,970kcal（約1,780〜2,140kcal）です。減量目標（−300kcal）は1日1,670kcal、週間予算は11,690kcal、たんぱく質は81〜116g/日です。',
    '30歳男性、170cm、70kg、軽い活動（PAL 1.55、目的は減量）：男性のMifflin-St Jeor式は−161ではなく+5なので、10 × 70 + 6.25 × 170 − 5 × 30 + 5 = 1,617.5kcalです。基礎代謝は1,620kcalと表示されます。1,617.5 × 1.55 = 2,507.125、TDEEは2,510kcal（約2,260〜2,730kcal）です。減量目標（−300kcal）は1日2,210kcal、週間予算は15,470kcal、たんぱく質は98〜140g/日です。300kcalの差はNutreeの取り決めであり、Mifflin-St Jeor式やFAO/WHO/UNUの数値ではなく、医療上の助言でもありません。',
  ],
  referenceTables: {
    headingId: 'tdee-sanko',
    title: 'TDEE参考表',
    intro:
      '下の表は年齢30歳と軽い活動PAL 1.55を固定し、体重だけを変えます。女性は身長160cmで45〜65kg、男性は身長170cmで55〜90kgです。各マスは同じ計算から出した基礎代謝、軽い活動のTDEE、減量目標、ふつうの活動のTDEE、たんぱく質の範囲です。',
    note: '各マスは推定値で、10kcal単位に丸めています。たんぱく質は体重1kgあたり1.4〜2.0gです。自分の数値は上のツールに入力してください。',
    headers: {
      weight: '体重',
      bmr: '基礎代謝',
      tdeeLight: '軽い活動のTDEE（PAL 1.55）',
      cut: '減量（−300kcal）',
      tdeeModerate: 'ふつうの活動のTDEE（PAL 1.85）',
      protein: 'たんぱく質の目安（g/日）',
    },
    tables: [
      {
        caption: '女性（30歳、160cm）',
        sex: 'female',
        age: 30,
        heightCm: 160,
        rows: femaleRows(),
      },
      {
        caption: '男性（30歳、170cm）',
        sex: 'male',
        age: 30,
        heightCm: 170,
        rows: maleRows(),
      },
    ],
  },
  useTitle: '減量・維持・増量でのTDEEの使い方',
  use: [
    '減量ではTDEEから300kcalを引きますが、基礎代謝、または女性1,200kcal・男性1,500kcalは下回りません。維持やリコンプはTDEEと同じ量、増量は300kcalを足します。体重は2〜3週間見て、1日の値ではなく傾向で調整してください。',
    'TDEEと減量・増量目標のあいだの300kcalはNutreeの取り決めであり、医療上の規則ではありません。維持やリコンプでは目標をTDEEと同じにします。数字は計算の理解用です。妊娠中、持病がある、摂食障害の経験がある、体重に影響する薬を服用している場合は医師に相談してください。',
  ],
  faqTitle: 'TDEE計算のよくある質問',
  faqIntro:
    '下の回答はTDEE計算と基礎代謝の違い、減量で300kcalを引く理由、下限より少なく食べない理由、このページが3つのPAL区分を使う理由、体重が日々動く理由を説明します。数字はこのページの計算と一致し、学習用です。',
  faq: [
    {
      question: 'TDEE計算とは何ですか？',
      answer:
        'TDEE計算は、年齢・身長・体重・性別・活動量から1日の消費カロリーを推定します。このページはMifflin-St Jeor式で基礎代謝を出し、選んだPAL区分の中央値を掛けます。結果は10kcal単位に丸め、食事計画の参考にします。',
    },
    {
      question: 'TDEE計算のやり方は？',
      answer:
        'このページのTDEE計算は、まずMifflin-St Jeor式で基礎代謝を出し、選んだPAL区分の中央値を掛けます。30歳女性、160cm、58kg、軽い活動の例では、基礎代謝1,269kcalが1,270と表示され、1,269 × 1.55でTDEEは1,970kcalと表示されます。',
    },
    {
      question: 'TDEEと基礎代謝（BMR）の違いは？',
      answer:
        '基礎代謝は活動を足す前の安静時エネルギーの推定です。TDEEは基礎代謝にPALを掛けた値なので、このページでは常に基礎代謝より大きくなります。使う中央値の最小は1.55です。',
    },
    {
      question: '減量ではTDEEから何kcal減らせばよいですか？',
      answer:
        'Nutreeは300kcalの差を使います。減量目標はTDEEから300kcalを引いた値です。これはNutreeの取り決めであり、Mifflin-St Jeor式やFAO/WHO/UNUの数値ではありません。基礎代謝、または女性1,200kcal・男性1,500kcalを下回る場合は、その下限で止めます。',
    },
    {
      question: 'なぜNutreeはPALを3区分（1.55 / 1.85 / 2.20）にし、1.2〜1.9の5段階を使わないのですか？',
      answer:
        'FAO/WHO/UNUの2004年報告は成人をPAL 1.40〜1.69、1.70〜1.99、2.00〜2.40の3区分に分けます。ツールは中央値1.55、1.85、2.20を小数第2位に丸めて使います。1.2〜1.9の5段階は別の尺度で、このページでは使いません。',
    },
    {
      question: '男性と女性でTDEE計算の式は違いますか？',
      answer:
        '式の形は同じです。定数だけが違い、Mifflin-St Jeor（1990）では男性が+5、女性が−161です。年齢、身長、体重、活動区分の扱いは同じです。減量時の下限も異なり、女性1,200kcal、男性1,500kcalです。',
    },
    {
      question: 'TDEEどおりに食べても体重が日々動くのはなぜですか？',
      answer:
        '体重は水分、塩分、グリコーゲン、消化でも変わり、1日のカロリーだけでは決まりません。このページのTDEEは10kcal単位の推定で、個人差があります。1回の朝の体重ではなく、2〜3週間の傾向を見てください。',
    },
  ],
  nextTitle: '次のステップ',
  next: {
    before:
      '1日の目標カロリーをたんぱく質・炭水化物・脂質に分けるなら',
    macro: 'マクロ計算',
    between: '、体重からたんぱく質の範囲を見るなら',
    protein: 'タンパク質計算',
    after: '、減量ペースから不足分を見るなら',
    banking: '減量カロリー計算',
    end: 'を開いてください。',
    bmiBefore: '身長に対する体重区分は',
    bmi: 'BMI計算',
    bmiAfter: 'で確認できます。',
    articleBefore: '計算手順の解説は記事',
    article: 'TDEEとは？',
    articleAfter: 'にあります。',
  },
};
