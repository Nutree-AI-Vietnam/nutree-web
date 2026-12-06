import type { TDEE_COPY } from '../../tdee-content';

// ko: translation of the English source. See docs/adding-a-language.md.
export const tdee: (typeof TDEE_COPY)['ja'] = {
    metaTitle: 'TDEE計算ツール：1日の消費カロリーと週間予算 | Nutree',
    metaDescription:
      'Mifflin-St Jeor式でTDEEと基礎代謝を計算。年齢・身長・体重・活動量を入力すると、1日の目標カロリー、1週間のカロリー予算、たんぱく質量の目安がわかります。',
    h1: 'TDEE計算ツール',
    intro: 'いくつかの項目を入力すると、TDEE（1日に体が消費するエネルギー）、目的に合わせた目標カロリー、1週間のカロリー予算を推定します。',
    form: {
      legend: 'あなたの情報',
      units: '単位',
      metric: 'kg・cm',
      imperial: 'lb・in',
      sex: '性別',
      male: '男性',
      female: '女性',
      age: '年齢',
      years: '歳',
      height: '身長',
      weight: '体重',
      activity: '活動量',
      activityOptions: {
        light: { label: '低い（座りがち、軽い活動）', hint: 'デスクワーク中心、運動は少なめ' },
        moderate: { label: 'ふつう', hint: '建設作業、または1日1時間ほどのランニング' },
        vigorous: { label: '高い', hint: '機械を使わない農作業、または1日2時間ほどの水泳' },
      },
      goal: '目的',
      goalOptions: { cut: '減量', recomp: '維持・リコンプ', bulk: '増量' },
      outOfRange: 'このツールは18〜80歳、身長130〜220cm、体重35〜250kgを対象としています。',
    },
    result: {
      title: '推定結果',
      target: '目的に合わせた1日のカロリー',
      perDay: 'kcal/日',
      weekly: '1週間のカロリー予算',
      perWeek: 'kcal/週',
      tdee: 'TDEE',
      tdeeRange: (low, high) => `この活動レベルでは約${low}〜${high}kcal`,
      bmr: '基礎代謝（BMR）',
      protein: '1日のたんぱく質',
      proteinValue: (low, high) => `${low}〜${high}g`,
      floorNote: '300kcal減らすと基礎代謝または最低ラインを下回るため、目標はその水準で止めています。',
      estimateNote: 'いずれも推定値で、10kcal単位に丸めています。数週間体重を記録して調整してください。',
    },
    how: {
      title: '計算方法',
      paragraphs: [
        '基礎代謝はMifflin-St Jeor式で推定します：10 × 体重(kg) + 6.25 × 身長(cm) − 5 × 年齢、男性は+5、女性は−161。',
        'TDEEは基礎代謝に身体活動レベル（PAL）を掛けたものです。FAO/WHO/UNUの報告書は成人を1.40〜1.69、1.70〜1.99、2.00〜2.40の3段階に分けています。このツールは選んだ段階の中央値を使い、両端の値も表示します。',
        '目標カロリーはNutreeのルールに従います：減量は−300kcal、増量は+300kcal、リコンプは変更なし。基礎代謝、または女性1,200kcal・男性1,500kcalを下回ることはありません。',
        'たんぱく質の目安は、国際スポーツ栄養学会（ISSN）がトレーニングをする人に示している体重1kgあたり1日1.4〜2.0gです。',
        '週間予算は1日の目標×7です。体重は数日間の平均的なエネルギー収支に従うため、食べすぎた日は残りの日で調整できます。Nutreeはこの再配分を自動で行います。',
      ],
    },
    limits: {
      title: 'このツールでわからないこと',
      text: '結果は参考情報であり、医療上の助言ではありません。計算式は人によって誤差があります。妊娠中の方、持病のある方、摂食障害の経験がある方、体重に影響する薬を服用中の方は医師にご相談ください。',
    },
    sourcesTitle: '出典',
    cta: {
      title: 'この数字の管理はNutreeにおまかせ',
      text: 'Nutreeはあなたの体に合わせて目標を設定し、写真から食事を記録し、予定どおりにいかない日があれば週間予算を自動で調整します。',
      button: 'プランを作成する',
    },
  };
