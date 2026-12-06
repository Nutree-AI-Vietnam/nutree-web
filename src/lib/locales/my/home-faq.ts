import type { HOME_FAQ_CONTENT } from '../../home-faq-content';

// my: translation of the English source. See docs/adding-a-language.md.
export const homeFaq: (typeof HOME_FAQ_CONTENT)['ja'] = {
    eyebrow: 'よくある質問',
    title: 'AIカロリースキャナーの仕組みと使い方',
    subtitle: '写真スキャン、バーコード読取、週間カロリー調整、ヘルスケア連携について解説します。',
    allFaqLabel: 'よくある質問をすべて見る',
    toolsHubLabel: 'TDEE・カロリー計算ツールを見る',
    items: [
      {
        question: '写真からAIがどのようにカロリーとPFCを推定しますか？',
        answer:
          '食事を撮影すると、NutreeのAIが料理を食材ごとに分解し、カロリー・たんぱく質・炭水化物・脂質・微量栄養素を推定します。記録前に分量倍率や個別食材を手軽に微調整できます。',
      },
      {
        question: '写真以外にバーコードや栄養成分表示のスキャンにも対応していますか？',
        answer:
          'はい。料理写真のスキャンに加え、バーコード読み取り、栄養成分表示ラベルの撮影、音声・テキスト入力、食品データベース検索に対応しています。',
      },
      {
        question: '1日だけカロリー目標を超えてしまった場合はどうなりますか？',
        answer:
          'Nutreeの週間カロリー予算が超過分を残りの曜日にゆるやかに配分します。たんぱく質目標は維持しつつ、炭水化物と脂質を自動で調整します。',
      },
      {
        question: 'Apple HealthやHealth Connectとの連携はできますか？',
        answer:
          'はい。7言語と幅広い日常食に対応し、歩数やワークアウト消費カロリーをApple HealthおよびHealth Connectと同期できます。',
      },
    ],
  };
