import type { CompetitorFacts } from '../../types';

/**
 * カロミル (Calomeal), from its OWN pages only. Each source was opened on 2026-12-03 and the
 * sentence confirmed (the quoted text is what the page said that day):
 *
 * - about (https://www.calomeal.com/about-calomeal/, the app's own page): "写真を撮るだけでAIが解析" /
 *   "自動で栄養素計算。7＋22栄養素全て…表示" / "AIがカメラロールから「食事」と「バイタル」の画像だけを自動解析" /
 *   "管理栄養士チームが、常に最新メーカー商品や外食メニューを登録し、提供しています" / "スーパーやコンビニの
 *   メニューにも細かく対応" / "3ヵ月後の体重予測" / the paid-services list ("献立作成", "AI食事相談チャット",
 *   "血圧管理の全機能", "血糖値管理の全機能", "バズーカ岡田の除脂肪コース") / "基本利用は無料". (The page also
 *   lists monthly prices; none is used.)
 * - app-store (https://apps.apple.com/jp/app/id963055562, seller "Life Log Technology, Inc.",
 *   Japanese listing): "バーコードスキャン" / "画像解析" / "栄養成分表示から記録" / "メニューから検索" (general
 *   dishes, chain restaurants, ramen shops) / the seven main items and 22 vitamin and mineral items
 *   (カロリー, たんぱく質, 脂質, 炭水化物, 糖質, 食物繊維, 食塩相当量 …) / "栄養素の摂取基準は厚生労働省の作成する
 *   「日本の食事摂取基準(2025年版)」をもとに算出" / "運動記録" / "ヘルスケアアプリから体重・体脂肪率・歩数・ワークアウト
 *   …を連携" / "Fitbit、Garminとデータ連携" / "血圧・心拍数・血糖値" / "献立作成" / "カロミルの基本利用は無料です
 *   が、任意で有料サービスをご利用いただけます" / language list: Japanese only.
 * - google-play (https://play.google.com/store/apps/details?id=com.calomeal.android, Japanese
 *   listing): "HealthConnectを介することでGoogleFit、OMRON connect等の他社健康アプリと連携" / "コンビニなどの商品の
 *   バーコードをスキャン" / "他のヘルスケアアプリとの連携" / "PFCバランスが自由に設定できます".
 *
 * Left out because no official page we could read states it: voice logging, typing a meal in words as
 * a logging method, water tracking, a weekly calorie budget. The pages also quote food counts,
 * rankings and company news; none of it is used.
 */
export const CALOMEAL_FACTS: CompetitorFacts = {
  name: 'カロミル (Calomeal)',
  maker: { name: 'Life Log Technology, Inc.', sourceIds: ['app-store'] },
  officialDomains: ['calomeal.com'],
  sources: [
    {
      id: 'about',
      title: 'カロミル: カロミルとは? (アプリの公式ページ)',
      url: 'https://www.calomeal.com/about-calomeal/',
      checked: '2026-12-03',
    },
    {
      id: 'app-store',
      title: 'カロミル - ダイエット、カロリー＆PFC管理の健康アプリ、App Storeの紹介ページ (日本)',
      url: 'https://apps.apple.com/jp/app/id963055562',
      checked: '2026-12-03',
    },
    {
      id: 'google-play',
      title: 'カロミル、Google Playの紹介ページ (日本)',
      url: 'https://play.google.com/store/apps/details?id=com.calomeal.android&hl=ja&gl=jp',
      checked: '2026-12-03',
    },
  ],
  facts: {
    platforms: { status: 'yes', detail: 'iOS, Android', sourceIds: ['about', 'app-store', 'google-play'] },
    photoLogging: { status: 'yes', sourceIds: ['about', 'app-store'] },
    barcodeScan: { status: 'yes', sourceIds: ['app-store', 'google-play'] },
    textLogging: { status: 'unknown', sourceIds: [] },
    voiceLogging: { status: 'unknown', sourceIds: [] },
    foodSearch: { status: 'yes', sourceIds: ['app-store', 'google-play'] },
    macros: { status: 'yes', sourceIds: ['about', 'app-store'] },
    micronutrients: { status: 'yes', sourceIds: ['about', 'app-store'] },
    weeklyBudget: { status: 'unknown', sourceIds: [] },
    mealIdeas: { status: 'yes', sourceIds: ['about', 'app-store'], tier: 'paid' },
    exerciseLogging: { status: 'yes', sourceIds: ['app-store'] },
    waterTracking: { status: 'unknown', sourceIds: [] },
    integrations: {
      status: 'yes',
      detail: 'Apple Health, Health Connect, Fitbit, Garmin',
      sourceIds: ['app-store', 'google-play'],
    },
    languages: { status: 'yes', detail: 'JA', sourceIds: ['app-store'] },
  },
  extras: {
    aiCoach: { status: 'yes', sourceIds: ['about'], tier: 'paid' },
  },
  plan: {
    noCostTier: true,
    paidTiers: ['プレミアムプラン', '食事提案', '血圧', '血糖値', '除脂肪コース', '応援プラン'],
    sourceIds: ['about', 'app-store'],
  },
};
