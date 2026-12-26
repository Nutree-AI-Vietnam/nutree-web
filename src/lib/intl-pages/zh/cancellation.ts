import type { LegalPageContent } from '../../legal-content';
import { LEGAL_COMPANY } from '../../legal-company';

export const cancellation: LegalPageContent = {
  title: '取消与退款政策',
  description: '说明如何取消 Nutree 订阅、取消后仍保留哪些权限，以及各应用商店如何处理退款。',
  toc: '目录',
  backHome: '返回首页',
  home: '首页',
  copyright: 'Nutree. 保留所有权利。',
  links: { privacy: '隐私政策', terms: '服务条款' },
  effectiveDate: LEGAL_COMPANY.effectiveDate,
  updatedDate: '26/12/2026',
  version: '1.2',
  sections: [
    {
      title: '概述',
      body: [
        `Nutree 通过四种渠道销售：Apple 应用内购买、Google Play 应用内购买、Paddle 网页结账以及一次性 VietQR 银行转账。服务提供方：${LEGAL_COMPANY.legalNameEn}。地址：${LEGAL_COMPANY.addressEn}。取消方面的帮助：Facebook Messenger 或 ${LEGAL_COMPANY.email} 。`,
        'Apple、Google Play 和 Paddle 的购买在您于相应渠道取消之前可能会续订。VietQR 是一次性的，不会自动续订。',
        'Nutree 支持购买后 14 天内退款。范围包括 VietQR 和网页购买、Google Play 以及 App Store。对于 App Store 购买，由 Apple 按其自身流程决定退款。Paddle 是网页结账的商户记录方。请参阅 [Paddle 买家条款](https://www.paddle.com/legal/buyer-terms)。这并不放弃适用法律不允许放弃的消费者权利。',
      ],
    },
    {
      title: '如何取消',
      body: [
        'Nutree 网页结账（Paddle）：使用 Paddle 交易邮件中的“管理订阅”链接，或访问 [paddle.net](https://paddle.net)。',
        'Apple 应用内购买：在您的 iPhone 或 iPad 上打开“设置”，轻点您的姓名，然后轻点“订阅”。选择 Nutree，轻点“取消订阅”，并确认。',
        'Google Play 应用内购买：Google Play → 个人资料 → 付款和订阅 → 订阅 → Nutree → 取消。',
        'VietQR：没有需要取消的续订。该转账是一次性的。支持 VietQR 购买后 14 天内退款；请携带转账凭证联系 Nutree。',
        '删除 Nutree 应用或您的 Nutree 账户并不会取消 Apple、Google Play 或 Paddle 的订阅。',
      ],
    },
    {
      title: '取消之后会怎样',
      body: [
        '成功取消后，自动续订将停止。在已付费的当前计费周期结束之前，您仍可使用付费功能。',
        '周期结束后，付费权限即告终止，除非您重新订阅。根据产品设计，免费或受限的功能（如有）可能仍然可用。',
        '您日后可以通过 Nutree 提供的任一购买渠道重新订阅。',
      ],
    },
    {
      title: 'Paddle 网页结账',
      body: [
        '通过 Nutree 网页结账进行的购买由 Paddle 处理。Paddle 是这些购买的商户记录方。',
        '支持网页结账购买后 14 天内退款。请通过 Paddle 申请，或联系 Nutree。请参阅 [Paddle 买家条款](https://www.paddle.com/legal/buyer-terms)。',
        '这并不放弃适用法律不允许放弃的消费者权利。',
        `如需帮助查找 Paddle 交易，请通过 Facebook Messenger 或发送邮件至 ${LEGAL_COMPANY.email} ，并提供您的 Nutree 账户邮箱、交易 ID、日期和金额。`,
      ],
    },
    {
      title: 'Google Play 应用内退款',
      body: [
        '在 Google Play 扣款后的 48 小时内，您可以使用付款的账户在 Google Play 中申请退款。Google 会审核并决定这些申请。请参阅[在 Google Play 上申请退款](https://support.google.com/googleplay/answer/15574897)。',
        '支持 Google Play 购买后 14 天内退款。超过 48 小时后，请联系 Nutree。我们会审核每一项申请，并可通过 Google Play 退款。',
        '取消 Google Play 订阅会停止未来的续订，但不会退还已经发生的扣款。',
        `如需联系 Nutree，请通过 Facebook Messenger 或发送邮件至 ${LEGAL_COMPANY.email} ，并提供您的 Nutree 账户邮箱以及 Google Play 收据上的订单号。`,
      ],
    },
    {
      title: 'iOS 应用内退款（Apple App Store）',
      body: [
        '支持 App Store 购买后 14 天内退款。对于通过 Apple App Store 处理的购买，由 Apple 按其自身流程决定退款。',
        '请访问 [reportaproblem.apple.com](https://reportaproblem.apple.com)，使用购买时所用的 Apple ID 登录，选择 Nutree 的交易，并提交退款申请。',
        `如在 App Store 付款后需要激活方面的帮助或无法获得权限，请通过 Facebook Messenger 或发送邮件至 ${LEGAL_COMPANY.email} ，并提供您的 Nutree 账户邮箱以及 Apple 收据或交易 ID。`,
      ],
    },
    {
      title: '删除账户与取消订阅的区别',
      body: [
        '请按照上述步骤，在相应渠道取消 Apple、Google Play 或 Paddle 订阅。VietQR 不会续订，因此没有需要取消的续订。',
        '删除 Nutree 账户 = 公开的删除页面所述的应用内账户控制。本政策不承诺数据被删除的具体日期。',
        '这是两项相互独立的操作。删除账户并不会取消 Apple、Google Play 或 Paddle 的订阅。',
      ],
    },
    {
      title: '联系方式和投诉',
      body: [
        `取消方面的帮助：[Facebook Messenger](https://m.me/1019820571221637) 或 ${LEGAL_COMPANY.email} 。`,
        '如需提出正式投诉或升级处理，请参阅我们的[投诉政策](/zh/complaints)。',
      ],
    },
  ],
};
