import type { BlogLocaleConfig } from './blog-locales';

/**
 * The Japanese blog, at /ja/blog. It is a /ja page, so the site chrome around it runs as Japanese
 * (see intl-languages.ts) while the quiz and store links stay the English ones.
 */
export const JA_BLOG_LOCALE: BlogLocaleConfig = {
  locale: 'ja',
  path: '/ja/blog',
  contentDir: 'content/blog/ja',
  categorySegment: 'topic',
  pageSegment: 'page',
  feedPath: '/ja/blog/feed.xml',
  name: 'Nutree 栄養ブログ',
  indexTitle: 'Nutree栄養ブログ：カロリー・PFCバランス・AI食事記録',
  description:
    '日本の食べ物のカロリー、PFCバランスなど栄養の基本、写真を使ったAI食事記録まで。出典を示しながらわかりやすく解説します。',
  htmlLang: 'ja',
  ogLocale: 'ja_JP',
  dateLocale: 'ja-JP',
  nativeName: '日本語',
  // Japanese has no spaces between words, so reading time counts characters.
  readingSpeed: { unit: 'characters', perMinute: 500 },
  categories: [
    {
      id: 'ja-food-calories',
      slug: 'food-calories',
      label: '食べ物のカロリー',
      description:
        'おにぎり、ごはん、麺類など身近な食べ物のカロリーと栄養を、文部科学省の食品成分表をもとに解説します。',
    },
    {
      id: 'ja-weight-loss',
      slug: 'weight-loss',
      label: 'ダイエット・筋トレ',
      description: '減量や筋肉づくりのための食事の考え方を、数字と出典つきで解説します。',
    },
    {
      id: 'ja-nutrition-basics',
      slug: 'nutrition-basics',
      label: '栄養の基本・PFCバランス',
      description: 'カロリー、PFCバランスなど、食事管理の基本を初めての人にもわかりやすく解説します。',
    },
    {
      id: 'ja-meal-plans',
      slug: 'meal-plans',
      label: '献立・食事の整え方',
      description: '毎日の献立、外食やコンビニでの選び方、作り置きのヒントを紹介します。',
    },
    {
      id: 'ja-ai-calorie-tracking',
      slug: 'ai-calorie-tracking',
      label: 'AI・食事記録アプリ',
      description: '写真から料理を認識するAI食事記録の仕組みと、上手な使い方を紹介します。',
    },
    {
      id: 'ja-fitness',
      slug: 'fitness',
      label: '運動・トレーニング',
      description:
        'ウォーキング、筋トレ、有酸素運動など、毎日の運動の目安と始め方を出典つきで解説します。',
    },
    {
      id: 'ja-healthy-living',
      slug: 'healthy-living',
      label: '睡眠・ストレス・生活習慣',
      description:
        '睡眠、ストレス、水分補給など、毎日の体調を整える生活習慣を出典つきで解説します。',
    },
  ],
  text: {
    home: 'ホーム',
    blog: 'ブログ',
    eyebrow: '栄養の知識',
    topic: 'トピック',
    allTopics: 'すべて',
    pageWord: 'ページ',
    page: (page) => `${page}ページ目`,
    emptyListing: '最初の記事を準備中です。しばらくお待ちください。',
    pagination: 'ページ送り',
    newer: '新しい記事',
    older: '前の記事',
    byline: 'Nutreeチーム',
    published: '公開日',
    updated: '更新日',
    minutesRead: (minutes) => `読了目安 約${minutes}分`,
    draftBadge: '下書き：開発環境でのみ表示され、本番には公開されません',
    tags: 'タグ',
    toc: '目次',
    related: '関連記事',
    disclaimerLabel: '健康に関する内容について',
    disclaimer:
      'この記事は一般的な情報の提供を目的としたもので、医師や管理栄養士による診断・助言に代わるものではありません。妊娠中・授乳中の方、持病のある方、服薬中の方は、食事を変える前に専門家へ相談してください。Nutreeが参照する情報源は',
    disclaimerLink: 'こちらのページ',
    opensInNewTab: '（新しいタブで開きます）',
    footnotes: '脚注',
    footnoteBack: '本文へ戻る',
    callout: { tip: 'ポイント', note: '注意', warning: '警告' },
    appCtaTitle: '食事のカロリーを、すぐに知りたいですか？',
    appCtaBody:
      '写真を撮る、バーコードを読み取る、料理名を入力する。Nutreeがカロリーと栄養素を推定し、進み具合に合わせて目標を調整します。',
    appCtaButton: 'Nutreeアプリをダウンロード',
    readThisArticle: 'この記事を日本語で読む',
    disclaimerEnd: 'でまとめています。',
  },
};
