import type { HOME_FAQ_CONTENT } from '../../home-faq-content';

// zh-tw: translation of the English source. See docs/adding-a-language.md.
export const homeFaq: (typeof HOME_FAQ_CONTENT)['zh'] = {
    eyebrow: '常见问题',
    title: '关于 AI 拍照识别热量与营养追踪',
    subtitle: '了解拍照识餐、条形码扫描、每周热量动态平衡及运动健康数据同步。',
    allFaqLabel: '查看完整常见问题',
    toolsHubLabel: '浏览 TDEE 与热量计算工具',
    items: [
      {
        question: 'Nutree 的 AI 拍照算热量是如何识别一顿饭的？',
        answer:
          '拍下餐盘照片后，Nutree AI 会拆解其中的食材，估算总热量、蛋白质、碳水、脂肪及关键微量营养素。保存前可按份量倍率或单项食材快速微调。',
      },
      {
        question: '除了拍照识餐，还支持条形码、营养标签或语音记录吗？',
        answer:
          '支持。除拍照扫描外，Nutree 还支持扫描包装条形码、识别营养成分表标签、语音与文字描述记餐以及食物数据库直接搜索。',
      },
      {
        question: '如果某一餐热量超标了怎么办？',
        answer:
          'Nutree 采用每周热量预算机制，将超出的热量平缓分摊到本周剩余几天。蛋白质目标保持稳定，仅微调碳水与脂肪额度。',
      },
      {
        question: '是否支持多国日常饮食，并同步 Apple Health 或 Health Connect？',
        answer:
          '支持。Nutree 支持 7 种语言及多样化日常家常菜与国际餐食，并可与 Apple Health 和 Health Connect 同步步数与运动消耗。',
      },
    ],
  };
