import type { TranslationStrings } from '../../translations';

export const faq: TranslationStrings['faq'] = {
  pageTitle: '常见问题',
  pageDescription: '查找有关 Nutree 的常见问题解答：餐食记录、订阅、删除账户、支持的语言，以及如何联系客服。',
  sections: [
    {
      title: '入门',
      items: [
        {
          question: 'Nutree AI 是什么？',
          answer:
            'Nutree 是一款 AI 营养助手，可以跟踪你的宏量营养素、规划餐食，并自动调整你的每日目标。它不只是一个热量计数器，而是能理解你的目标，并调整你的每周预算，让你在真实的生活中也能保持在正轨上。',
        },
        {
          question: '如何创建账户？',
          answer: '下载 Nutree 应用，然后使用你的 Google 或 Apple 账户登录。无需电子邮箱或密码。',
        },
        {
          question: 'Nutree 支持哪些语言？',
          answer:
            'Nutree 应用支持 16 种语言：英语、越南语、西班牙语、法语、德语、日语、简体中文、繁体中文、韩语、泰语、印尼语、马来语、俄语、高棉语、缅甸语和阿拉伯语。nutreeai.com 的主要页面同样提供这 16 种语言；博客提供英语、越南语和日语版本。',
        },
      ],
    },
    {
      title: '餐食记录',
      items: [
        {
          question: '如何记录一餐？',
          answer: '你可以拍照、扫描条形码，或用文字描述你的这一餐来记录。AI 会自动拆分食材并计算宏量营养素。',
        },
        {
          question: 'AI 餐食扫描的准确度如何？',
          answer: 'AI 会分别分析每一种食材，以获得较高的准确度。扫描之后，你随时可以查看并编辑结果。',
        },
        {
          question: '扫描后可以编辑餐食吗？',
          answer: '可以。点按任何已记录的餐食，即可编辑食材、调整份量或添加遗漏的项目。',
        },
        {
          question: '如果 AI 识别不了我的食物怎么办？',
          answer: '请使用手动文字输入来描述你的这一餐。对于应用支持的 16 种语言中的大多数食物描述，AI 都能处理。',
        },
        {
          question: '我可以扫描多少餐？',
          answer: '你的个性化计划包含无限次 AI 扫描、餐食建议和全部功能。',
        },
      ],
    },
    {
      title: '营养与目标',
      items: [
        {
          question: '我的每日目标是如何计算的？',
          answer: '每日目标基于你的身体指标、活动水平和目标，使用 TDEE（每日总能量消耗）及有循证依据的公式计算得出。',
        },
        {
          question: '每周预算功能是什么？',
          answer:
            '你拥有的是一周的热量预算，而不是七天完全相同的目标。前面吃得少，之后的每日目标可能会提高；吃得多，则可能会降低。明天不会重置为你最初的每日计划。蛋白质保持不变；碳水化合物和脂肪可以浮动。这是 Nutree 的产品规则，参考了每周能量平衡的背景，并不是临床上的碳水循环方案。',
        },
        {
          question: '我可以调整营养目标吗？',
          answer: '可以。你随时可以在“设置 → 我的计划”中更新你的目标（减脂、增肌或身体重塑）和身体指标。',
        },
        {
          question: '当我的一天发生变化时，Nutree 如何调整？',
          answer:
            '自动调整。未用完或多出的热量会分摊到本周剩余的日子里，并设有每日浮动上限。最初的每日计划是基准，而不是第二天的重置。',
        },
      ],
    },
    {
      title: '餐食建议',
      items: [
        {
          question: 'AI 餐食建议是如何运作的？',
          answer:
            '建议是根据你当天剩余的宏量营养素、烹饪时间偏好和手头的食材生成的。每条建议都包含份量和分步食谱。',
        },
        {
          question: '我可以获得用我的语言提供的建议吗？',
          answer: '可以。餐食名称、描述和食谱都会以你所选的应用语言生成。',
        },
        {
          question: '我可以按烹饪时间或食材筛选吗？',
          answer: '可以。在生成建议之前，请设置你可用的烹饪时间，并列出你手头的食材。',
        },
      ],
    },
    {
      title: '订阅与价格',
      items: [
        {
          question: 'Nutree 有免费方案吗？',
          answer: '没有。Nutree 没有免费方案。Nutree 通过个性化的 Premium 方案提供。你的价格和计费条款会在你订阅之前显示。',
        },
        {
          question: '个性化方案包含什么？',
          answer: '你的方案包含无限次 AI 扫描、餐食建议，以及根据你的目标量身定制的完整 Nutree 体验。',
        },
        {
          question: '如何取消订阅？',
          answer:
            'iOS：设置 → Apple ID → 订阅 → Nutree → 取消。删除应用并不会取消扣费。Android：Google Play → 个人资料 → 付款和订阅 → 订阅 → Nutree → 取消。Paddle 网页结账：使用 Paddle 交易邮件中的“管理订阅”链接，或访问 paddle.net 。VietQR 是一次性转账，没有需要取消的续订。',
        },
        {
          question: 'Premium 什么时候扣费？',
          answer:
            '只有在你于所使用的渠道上确认购买之后才会扣费。Apple、Google Play、Paddle 和 VietQR 结账都会在你确认之前显示金额。本页面不公布该价格。VietQR 是一次性转账，不会自动续订。',
        },
        {
          question: '如何申请退款？',
          answer:
            'Nutree 支持购买后 14 天内退款。范围包括 VietQR 和网页购买、Google Play 以及 App Store。对于 App Store 购买，由 Apple 按其自身流程在 reportaproblem.apple.com 决定退款。对于 Google Play，请在 Google Play 中申请退款；扣款后 48 小时内由 Google 审核这些申请。超过 48 小时后，请联系 Nutree。取消 Google Play 订阅会停止续订，但不会仅因此退还已经发生的扣款。Paddle 是网页结账的商户记录方，买家条款见 https://www.paddle.com/legal/buyer-terms。该引用并不放弃法律不允许放弃的消费者权利。VietQR 不会自动续订。帮助：https://m.me/1019820571221637 或 support@nutreeai.com。已公布步骤：nutreeai.com/zh/cancellation。',
        },
        {
          question: '在新设备上如何恢复我的购买？',
          answer:
            'Apple 或 Google Play 的订阅，可以在 Nutree 应用中使用同一个应用商店账户登录来恢复。本回答并未表示 Paddle 网页结账或 VietQR 转账会自动恢复。如果未能获得权限，请联系 https://m.me/1019820571221637 或 support@nutreeai.com 。',
        },
      ],
    },
    {
      title: '隐私与数据',
      items: [
        {
          question: '我的饮食数据是私密的吗？',
          answer: '是的。你的数据安全地存储在我们的云服务器上。Nutree 不出售个人数据。数据仅与运营 Nutree 所需的服务提供商共享，详见隐私政策：https://nutreeai.com/zh/privacy。',
        },
        {
          question: '你们会存储我的餐食照片吗？',
          answer:
            '餐食照片会被存储，用于你的餐食历史记录和重新分析。删除账户时本网站会做什么、不会做什么，请参阅 nutreeai.com/zh/delete-account 。',
        },
        {
          question: '如何删除我的账户？',
          answer:
            '在 Nutree 应用中，打开“设置 → 账户管理 → 删除账户”。删除账户并不会取消 App Store、Google Play 或其他应用商店的订阅。本网站不会为你删除账户，也不提供删除日期。步骤见：nutreeai.com/zh/delete-account 。',
        },
      ],
    },
    {
      title: '故障排除',
      items: [
        {
          question: '餐食扫描不工作，我该怎么办？',
          answer: '请确保光线充足，拿稳手机，并让整个餐盘都在取景框内。如果仍然失败，请尝试手动文字输入。',
        },
        {
          question: '我的每日目标似乎不对。',
          answer: '请在“设置 → 我的计划”中检查你的身体指标和目标。你做出更改后，目标会自动更新。',
        },
        {
          question: '如何联系客服？',
          answer: '请发送邮件至 support@nutreeai.com ，通过 Facebook Messenger 给我们发消息，或在 TikTok 上关注 @nutree.ai。',
        },
      ],
    },
  ],
};
