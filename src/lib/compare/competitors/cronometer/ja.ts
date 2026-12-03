import type { ComparePageCopy } from '../../types';

export const CRONOMETER_JA: ComparePageCopy = {
  metaTitle: 'Cronometerの代わりになるアプリ:Nutreeと比較(2026年)',
  metaDescription:
    'Cronometerの代わりを探している方へ。栄養素の細かさ、記録の方法、対応環境、プランでNutreeと比べ、Cronometerが優れている点も正直に挙げます。',
  h1: 'Cronometerの代わりになるアプリ:Nutreeとの比較',
  intro:
    'Cronometerの代わりを探している、あるいは他のアプリと並べて検討したい方のために、このページではCronometerとAI栄養アプリのNutreeを、それぞれの公式ページの記載だけをもとに比べます。Cronometerのほうが優れている点も、はっきり書きます。',
  answer: [
    'Cronometerは、栄養を細かく見たい人向けに作られたアプリです。公式ページには、多数のビタミン・ミネラルなどの成分、名前の挙がっている科学的なデータの出どころ、栄養スコア、不足を補う検索機能が書かれており、Web、iOS、Androidで使えます。この細かさがほしいなら、そのまま使い続けるのがよいかもしれません。',
    '写真・バーコード・一文・音声でさっと記録したい、食べすぎた日を残りの日に配分してくれる週間のカロリー予算とレシピ付きの食事の提案がほしい、しかもビタミン・ミネラル、水分、運動の記録もあるスマホアプリがよい、という方にはNutreeが合う可能性があります。ビタミンとミネラルの記録は、どちらのアプリにもあります。',
  ],
  competitorPlanCell: '無料のBasicプランあり。有料プランの名称はGold',
  competitorPlan:
    'Cronometerの公式ページには、バーコードスキャナー、食品データベース、機器との連携を含む無料のBasicプランと、Goldという名の有料プランが書かれています。それらのページでは、写真・音声での記録、断食タイマー、アプリ内アシスタントのCrono Coach、いくつかの分析ツールがGoldに分類されています。このページでは金額を載せません。',
  strongerIntro:
    '以下は、Cronometerの公式ページに書かれている内容です。どれも実際の強みで、役に立つかどうかはどこまで細かく記録したいか次第です。',
  stronger: [
    {
      title: '栄養素の細かさと、名前の挙がっているデータの出どころ',
      text: '公式ページには、ビタミン、ミネラルなどの成分を詳しく記録でき、栄養スコア、不足を補う食品を提案するOracle検索、グラフがあると書かれています。データの出どころとして、Nutrition Coordinating CenterやUSDAの食品データベースなど、科学的なデータベースの名前も挙げられています。Nutreeもビタミンとミネラルを記録しますが、Cronometerが書いているのはその周辺まで含めた、より細かい内容です。',
      sourceIds: ['track-food', 'gold', 'photo-voice'],
    },
    {
      title: 'Web、iOS、Androidで使える',
      text: '公式ページには、CronometerはWeb、iOS、Androidで利用できるとあり、パソコンからも記録できます。NutreeはiOSとAndroidのスマホアプリで、Web版はありません。',
      sourceIds: ['track-food'],
    },
    {
      title: '内容の多いBasicプラン',
      text: '公式ページには、バーコードスキャナー、食品データベース、ビタミンとミネラルの記録、機器との連携がBasicプランに含まれ、Goldでは広告なしの利用と追加のツールが加わるとあります。Nutreeは基本枠のないサブスクリプションアプリなので、幅広い内容の入門プランから始めたい方には、Cronometerがそれを用意しています。',
      sourceIds: ['basic', 'gold'],
    },
    {
      title: '食事記録まわりのツールが多い',
      text: 'Goldでは、断食タイマー、検査結果などを記録できるカスタム指標、曜日ごとに別のPFC目標を設定できるマクロスケジューラー、Webのアドレスからレシピを作る取り込み機能、決めた予定で繰り返し入る項目が加わります。Nutreeには断食トラッカーがなく、ほかの機能もページには書かれていません。',
      sourceIds: ['gold'],
    },
    {
      title: '名前の挙がっている機器とセンサー',
      text: '連携のページには、Apple Health、Health Connect、Samsung Healthのほか、Fitbit、Garmin、Oura、WHOOP、Dexcom、Polar、Withings、Suunto、Keto Mojoの機器が挙げられています。NutreeはAppleヘルスケア、Health Connect、スマートウォッチと連携しますが、ページにはこれらのブランド名はありません。',
      sourceIds: ['sync-devices'],
    },
  ],
  suits: {
    competitor: [
      'ビタミン・ミネラルの詳しいデータと、不足を補うツールがほしい方',
      'スマホだけでなくパソコンからも記録したい方',
      '断食タイマー、レシピの取り込み、カスタムの健康指標を使いたい方',
      'Oura、WHOOP、Dexcomなどの機器をつなぎたい方',
      'イタリア語またはポルトガル語が必要な方',
    ],
    nutree: [
      '写真・バーコード・一文・音声で記録し、あとから結果を直したい方',
      '食べすぎた日の後、残りの日に配分し直す週間予算がほしい方',
      '体と目標から作る目標値と、レシピ付きの食事の提案がほしい方',
      'ビタミン・ミネラル、水分、運動の記録とAIアシスタントがそろったスマホアプリがよい方',
      '英語、スペイン語、フランス語、ドイツ語に加えてベトナム語、日本語、中国語でも使いたい方',
    ],
  },
  faq: [
    {
      question: '微量栄養素を記録するなら、NutreeはCronometerの代わりになりますか?',
      answer:
        'どちらのアプリもビタミンとミネラルを記録します。Cronometerのページには、その周辺として栄養スコア、不足を補う提案、名前の挙がっている科学的な食品データベースが書かれています。Nutreeのページには、カロリーとPFCに加えてビタミンとミネラルを記録するとありますが、そうした追加機能の記載はありません。微量栄養素が記録の主な目的なら、まずCronometerを試してください。',
    },
    {
      question: 'Cronometerは写真や音声で記録できますか?Nutreeはどうですか?',
      answer:
        'どちらもできます。Cronometerは写真・音声での記録を有料のGoldプランに、バーコードスキャナーと文字での検索をBasicプランに分類しています。Nutreeは写真、バーコード、文章での説明、音声で記録でき、AIが食事を食材に分けて、あとから編集できます。食事を自由な文章で説明して記録する方法は、Cronometerのページには書かれていません。',
    },
    {
      question: 'CronometerはWebで使えますか?Nutreeはどうですか?',
      answer:
        'Cronometerのページには、Web、iOS、Androidで利用できるとあります。NutreeはiOSとAndroidのスマホアプリで、Web版はありません。パソコンからも記録したい方には、Cronometerのほうが向いています。',
    },
    {
      question: 'CronometerとNutreeで、カロリーの目標の立て方はどう違いますか?',
      answer:
        'CronometerのGoldのページには、曜日ごとに別のマクロ目標を設定できるマクロスケジューラーが書かれています。Nutreeは1週間のカロリー予算で計画し、食べすぎた分や使わなかった分は1日ごとの上限の範囲で残りの日に配分されるため、食べすぎた日の翌日が元の計画に戻るわけではありません。このような自動の組み直しは、Cronometerのページには書かれていません。',
    },
  ],
  trademark: 'Cronometerは、その所有者の商標です。NutreeはCronometerと提携しておらず、Cronometerの承認も受けていません。',
};
