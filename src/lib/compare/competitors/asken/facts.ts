import type { CompetitorFacts } from '../../types';

/**
 * あすけん (asken), from its OWN pages only. asken.jp itself answered 403 to automated reading and
 * was not used. Each source below was opened on 2026-12-03 and the sentence confirmed (the quoted
 * text is what the page said that day):
 *
 * - asken-inc (https://www.asken.inc/, the company's own site): "食事画像判別AIなどにより食事の写真を撮る
 *   だけでも食生活を記録・栄養計算ができます" / "食生活改善のプロフェッショナル管理栄養士のノウハウとAI技術を組み
 *   合わせたアドバイス" / "ユーザー同士が励ましあうダイアリー". (The English version of that page words the
 *   encouragement emails differently from the Japanese one, so they are not used.)
 * - app-store (https://apps.apple.com/jp/app/id687287242, seller "asken inc. (Tokyo)", Japanese
 *   listing): "バーコードや写真を撮るだけで簡単に食事記録ができ、…管理栄養士監修のアドバイスを…毎日お届け" /
 *   "カロリーや炭水化物や脂質など14種類の栄養素" / "市販商品・外食を含む豊富な食事データから検索で簡単に食事記録" /
 *   "体重記録はもちろん、体脂肪率、お通じや生理日なども記録" / "ウォーキング・ランニングなどの運動記録" /
 *   "Apple ヘルスケアと連携して、歩数や体重も自動連携" / the Premium list ("画像解析機能", "AIおまかせ記録",
 *   "アドバイスコース選択機能": ゆる糖質制限ダイエットコース, あす筋ボディメイクコース, あすママコース for
 *   pregnancy and breastfeeding, "PFCバランス表示", "ふりかえりレポート", "Myレシピ機能") / "アプリは基本無料で
 *   ご利用いただけます" / "本アプリは日本国内限定サービスとなっており、海外ではご利用いただけません" / the
 *   language list: Japanese only.
 * - google-play (https://play.google.com/store/apps/details?id=jp.co.greenhouse.asken, Japanese
 *   listing): "バーコードを読み取る" / "ヘルスコネクトとデータ連携" / "管理栄養士監修のアドバイス" / "14種類の栄養素".
 *
 * Left out because no official page we could read states it: voice logging, water tracking, a weekly
 * calorie budget, vitamins and minerals by name (only "14種類の栄養素" is stated), and a web app. The pages
 * and listings also quote member counts, food counts, rankings and awards; none of it is used.
 */
export const ASKEN_FACTS: CompetitorFacts = {
  name: 'あすけん (asken)',
  maker: { name: 'asken inc. (Tokyo)', sourceIds: ['app-store'] },
  officialDomains: ['asken.inc', 'asken.jp'],
  sources: [
    {
      id: 'asken-inc',
      title: 'あすけん: 運営会社 asken inc. のサイト',
      url: 'https://www.asken.inc/',
      checked: '2026-12-03',
    },
    {
      id: 'app-store',
      title: 'あすけん ダイエット・ヘルスケアのカロリー計算や体重管理に、App Storeの紹介ページ (日本)',
      url: 'https://apps.apple.com/jp/app/id687287242',
      checked: '2026-12-03',
    },
    {
      id: 'google-play',
      title: 'あすけん、Google Playの紹介ページ (日本)',
      url: 'https://play.google.com/store/apps/details?id=jp.co.greenhouse.asken&hl=ja&gl=jp',
      checked: '2026-12-03',
    },
  ],
  facts: {
    platforms: { status: 'yes', detail: 'iOS, Android', sourceIds: ['app-store', 'google-play'] },
    photoLogging: { status: 'yes', sourceIds: ['asken-inc', 'app-store'], tier: 'paid' },
    barcodeScan: { status: 'yes', sourceIds: ['app-store', 'google-play'] },
    textLogging: { status: 'yes', sourceIds: ['app-store'], tier: 'paid' },
    voiceLogging: { status: 'unknown', sourceIds: [] },
    foodSearch: { status: 'yes', sourceIds: ['app-store'] },
    macros: { status: 'yes', sourceIds: ['app-store'] },
    micronutrients: { status: 'unknown', sourceIds: [] },
    weeklyBudget: { status: 'unknown', sourceIds: [] },
    mealIdeas: { status: 'unknown', sourceIds: [] },
    exerciseLogging: { status: 'yes', sourceIds: ['app-store', 'google-play'] },
    waterTracking: { status: 'unknown', sourceIds: [] },
    integrations: { status: 'yes', detail: 'Apple Health, Health Connect', sourceIds: ['app-store', 'google-play'] },
    languages: { status: 'yes', detail: 'JA', sourceIds: ['app-store'] },
  },
  extras: {},
  plan: { noCostTier: true, paidTiers: ['プレミアムサービス'], sourceIds: ['app-store', 'google-play'] },
};
