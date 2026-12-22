import type { BlogLocaleConfig } from './blog-locales';

/**
 * The Simplified Chinese blog, at /zh/blog. It is a /zh page, so the site chrome around it runs as
 * Chinese (see intl-languages.ts) while the quiz and store links stay the English ones. It has no
 * posts until a file lands in content/blog/zh/; until then it is hidden from the sitemap and noindex.
 */
export const ZH_BLOG_LOCALE: BlogLocaleConfig = {
  locale: 'zh',
  path: '/zh/blog',
  contentDir: 'content/blog/zh',
  categorySegment: 'topic',
  pageSegment: 'page',
  feedPath: '/zh/blog/feed.xml',
  name: 'Nutree 营养博客',
  indexTitle: 'Nutree 营养博客：卡路里、减脂与饮食计划',
  description:
    '实用的营养知识：常见食物的热量、宏量营养素、减脂与增肌、一周饮食安排，以及用 AI 拍照记录饮食，并附资料来源。',
  // Same tag as the Chinese home page (htmlLang() in intl-languages.ts), so browsers pick Simplified glyphs.
  htmlLang: 'zh-Hans',
  ogLocale: 'zh_CN',
  dateLocale: 'zh-CN',
  nativeName: '简体中文',
  // Chinese has no spaces between words, so reading time counts characters.
  readingSpeed: { unit: 'characters', perMinute: 400 },
  categories: [
    {
      id: 'zh-food-calories',
      slug: 'food-calories',
      label: '食物热量',
      description: '米饭、面条、包子等常见食物有多少热量？参考《中国食物成分表》，解读日常食物的热量与营养成分。',
    },
    {
      id: 'zh-weight-loss',
      slug: 'weight-loss',
      label: '减脂与增肌',
      description: '热量缺口、减脂、增肌与保持体重，用数据和出处讲清楚，而不是靠道听途说。',
    },
    {
      id: 'zh-nutrition-basics',
      slug: 'nutrition-basics',
      label: '营养基础与热量计算',
      description: '热量、宏量营养素和每日总能量消耗（TDEE）的基础知识，以及如何记录每天的饮食。',
    },
    {
      id: 'zh-meal-plans',
      slug: 'meal-plans',
      label: '饮食计划与健康吃法',
      description: '示例食谱、高蛋白早餐、备餐技巧，以及日常外食和家常菜的简单搭配思路。',
    },
    {
      id: 'zh-ai-calorie-tracking',
      slug: 'ai-calorie-tracking',
      label: 'AI 与饮食记录 App',
      description: '了解 AI 如何通过照片识别菜品，以及怎样更轻松地记录每一餐。',
    },
    {
      id: 'zh-fitness',
      slug: 'fitness',
      label: '运动与健身',
      description:
        '步行、力量训练、有氧运动和日常活动：需要多少、消耗多少，以及如何安全地开始。',
    },
    {
      id: 'zh-healthy-living',
      slug: 'healthy-living',
      label: '睡眠、压力与生活习惯',
      description:
        '睡眠、压力、饮水和有助于健康的日常小习惯，均附参考来源。',
    },
  ],
  text: {
    home: '首页',
    blog: '博客',
    eyebrow: '营养知识',
    topic: '主题',
    allTopics: '全部',
    pageWord: '页码',
    page: (page) => `第 ${page} 页`,
    emptyListing: '第一篇文章正在准备中，敬请期待。',
    pagination: '分页',
    newer: '较新文章',
    older: '较早文章',
    byline: 'Nutree 团队',
    published: '发布于',
    updated: '更新于',
    minutesRead: (minutes) => `阅读约 ${minutes} 分钟`,
    draftBadge: '草稿：仅在开发环境显示，不会发布到正式环境',
    tags: '标签',
    toc: '本文目录',
    related: '相关文章',
    disclaimerLabel: '关于健康内容的说明',
    disclaimer:
      '本文仅供一般性参考，不能替代医生或营养师的诊断与建议。如果你正在怀孕或哺乳，患有疾病或正在服药，请在调整饮食前先咨询专业人士。想了解 Nutree 如何选择资料来源，请查看',
    disclaimerLink: '资料来源说明',
    opensInNewTab: '（在新标签页打开）',
    footnotes: '注释',
    footnoteBack: '返回正文',
    callout: { tip: '提示', note: '注意', warning: '警告' },
    appCtaTitle: '想知道这一餐有多少热量吗？',
    appCtaBody: '拍张照片、扫描条形码或输入菜名：Nutree 会为你估算热量和宏量营养素，并根据你的进度调整目标。',
    appCtaButton: '下载 Nutree 应用',
    readThisArticle: '阅读本文的简体中文版',
    disclaimerEnd: '。',
  },
};
