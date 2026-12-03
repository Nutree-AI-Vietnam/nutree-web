import type { CompetitorFacts } from '../../types';

/**
 * 薄荷健康 (Boohee), from its OWN pages only. Each source was opened on 2026-12-03 and the sentence
 * confirmed (the quoted text is what the page said that day):
 *
 * - home (https://www.boohee.com/, the company site): "薄荷健康APP是综合的健康管理平台" / "支持直接搜索查询，也可使用
 *   薄荷AI相机，一拍餐食，即知重量、热量、营养构成及饮食建议" / "一键自动记录饮食、运动、睡眠等健康数据并给出分析及管理方案" /
 *   the download block with an "App Store" and an "Android" link. The site states a food-data count that
 *   differs from the count in the App Store listing, so no count is used.
 * - app-store (https://apps.apple.com/cn/app/id457856023, seller "BOOHEE TECHNOLOGY", Chinese listing):
 *   "提供专业管理团队，量身定制饮食计划，全程在线陪伴，专业答疑解惑" / "定制减肥方案、减脂食谱，记录体重、体脂、围度等多维数据
 *   变化，符合中国饮食习惯" / "薄荷食物数据库…以中国食物为主，方便实用" / "三餐热量、运动消耗、身体数据随手记，
 *   HealthKit、智能手表绑定后可同步数据" / "减肥互动，减肥知识、减脂打卡、结伴减脂不孤单…有趣好玩的减脂挑战赛" /
 *   "薄荷商店，健康饮食新消费平台" / "薄荷健康App部分功能免费，部分功能仅限付费会员使用" / "薄荷健康App所提供的健康方案仅供参考" /
 *   the language list (EN, ZH).
 *
 * Left out because no official page we could read states it: barcode scanning, typing or speaking a meal,
 * water tracking, vitamins and minerals by name, a weekly calorie budget, a web version of the app, and
 * the names of the paid tiers. The pages also quote user counts, years of history and a food-data count;
 * none of it is used. Google Play was not used (the app is distributed for Android through the link on
 * boohee.com).
 */
export const BOOHEE_FACTS: CompetitorFacts = {
  name: '薄荷健康 (Boohee)',
  maker: { name: 'BOOHEE TECHNOLOGY', sourceIds: ['app-store'] },
  officialDomains: ['boohee.com'],
  sources: [
    {
      id: 'home',
      title: '薄荷网-薄荷健康: 官网',
      url: 'https://www.boohee.com/',
      checked: '2026-12-03',
    },
    {
      id: 'app-store',
      title: '薄荷健康-AI减肥健身轻断食体重管理平台,App Store 介绍页(中国大陆)',
      url: 'https://apps.apple.com/cn/app/id457856023',
      checked: '2026-12-03',
    },
  ],
  facts: {
    platforms: { status: 'yes', detail: 'iOS, Android', sourceIds: ['home', 'app-store'] },
    photoLogging: { status: 'yes', sourceIds: ['home'] },
    barcodeScan: { status: 'unknown', sourceIds: [] },
    textLogging: { status: 'unknown', sourceIds: [] },
    voiceLogging: { status: 'unknown', sourceIds: [] },
    foodSearch: { status: 'yes', sourceIds: ['home', 'app-store'] },
    macros: { status: 'yes', sourceIds: ['home', 'app-store'] },
    micronutrients: { status: 'unknown', sourceIds: [] },
    weeklyBudget: { status: 'unknown', sourceIds: [] },
    mealIdeas: { status: 'yes', sourceIds: ['app-store'] },
    exerciseLogging: { status: 'yes', sourceIds: ['home', 'app-store'] },
    waterTracking: { status: 'unknown', sourceIds: [] },
    integrations: { status: 'yes', detail: 'Apple Health (HealthKit), smartwatch', sourceIds: ['app-store'] },
    languages: { status: 'yes', detail: 'ZH, EN', sourceIds: ['app-store'] },
  },
  extras: {},
  plan: { noCostTier: true, paidTiers: [], sourceIds: ['app-store'] },
};
