import type { LegalPageContent } from '../../legal-content';
import { LEGAL_COMPANY } from '../../legal-company';

export const pricing: LegalPageContent = {
  title: '定价政策',
  description: '说明 Nutree 订阅价格如何披露和确认。具体金额会在您付款前于应用中显示。',
  toc: '目录',
  backHome: '返回首页',
  home: '首页',
  copyright: 'Nutree. 保留所有权利。',
  links: { privacy: '隐私政策', terms: '服务条款' },
  effectiveDate: LEGAL_COMPANY.effectiveDate,
  updatedDate: '28/11/2026',
  version: '1.1',
  sections: [
    {
      title: '关于本政策',
      body: [
        `文件编号 03/2026/CSG-NT。本定价政策适用于 ${LEGAL_COMPANY.legalNameEn}（商号：${LEGAL_COMPANY.tradeName}）在越南提供的 Nutree 数字订阅套餐。`,
        `企业注册号：${LEGAL_COMPANY.taxId}。注册地址：${LEGAL_COMPANY.addressEn}。网站：${LEGAL_COMPANY.websiteDisplay} 。客服：${LEGAL_COMPANY.email} 。`,
        '本政策参照越南有关价格、消费者保护和电子商务的规定制定。',
        '购买可通过 Apple 应用内购买、Google Play 应用内购买、Paddle 网页结账或一次性 VietQR 银行转账完成。',
      ],
    },
    {
      title: '价格在何处提供',
      body: [
        '本政策页面并不设定价格。本网站上的越南语 VietQR 结账会在您转账之前于该页面显示年度金额。Apple 在 Apple 确认页面中显示其金额。Google Play 在 Google Play 中显示其金额。Paddle 在 Paddle 结账中显示其金额。您在所使用的页面上确认的金额，即为该次购买的金额。',
      ],
    },
    {
      title: '套餐类型',
      body: [
        'Apple、Google Play 和 Paddle 可能提供自动续订的套餐。套餐名称、周期和价格会在您确认之前显示在该渠道上。本页面不列出这些价格。',
        '网站 VietQR 结账提供一种套餐：一次性的年度转账。它不提供月度 VietQR 套餐。VietQR 不会自动续订。如何取消续订套餐：[取消与退款](/zh-tw/cancellation)。',
      ],
    },
    {
      title: '购买后您将获得什么',
      body: [
        '付款确认后，您的账户将解锁交易时购买页面上所述的付费功能，例如个性化营养规划、餐食记录和分析工具、进度跟踪，以及我们发布的其他 Nutree 功能。',
        '确切的功能列表会在您确认之前显示。我们可能会随时间改进或替换功能，但不会在您已付费的期间内取消核心付费权限，除非出于安全、法律、平台规则或正当技术原因需要作出变更。对于对您有实质性影响的变更，我们会通知您。',
      ],
    },
    {
      title: '显示价格与最终扣款',
      body: [
        '每个渠道都会在您确认之前显示金额。Apple 应用内购买由 Apple 显示，Google Play 购买由 Google Play 显示，Paddle 结账由 Paddle 显示，VietQR 则显示为一次性转账金额。',
        '您在该渠道上确认的金额，即为该次购买的金额。本页面不公布价格。税费或货币的显示方式遵循该渠道。',
      ],
    },
    {
      title: '优惠码、推荐和特别优惠',
      body: [
        'Nutree 可能允许在购买前使用优惠码或推荐码，或推出限时优惠或价格实验。',
        '每个活动都有各自的资格、期限、对象、使用限制和折扣。优惠不能兑换现金，除非我们另有说明否则不可叠加；如已过期、不符合资格、已被使用或被滥用，则可能被拒绝。',
        '如果某项优惠改变了您需要支付的金额，该金额仍会在您付款之前显示于您确认的渠道上，即 Apple、Google Play、Paddle 或 VietQR 页面。',
      ],
    },
    {
      title: '自动续订和价格变更',
      body: [
        'Apple、Google Play 和 Paddle 的购买在您取消该渠道的订阅之前可能会续订。下一次扣款以该渠道显示的金额为准。VietQR 不会自动续订。本页面不设定续订价格。',
        '我们可能会调整未来周期的价格。在平台要求时，您将收到通知，并可能需要接受新价格。对于您已付费的周期部分，我们不会额外收费。',
        '某一时点显示的价格并不承诺其永不变更。促销价格仅在该优惠所公布的条款下适用。',
      ],
    },
    {
      title: '如果价格看起来有误',
      body: [
        '如果 Nutree 页面上的金额与 Apple、Google Play、Paddle 或 VietQR 页面上的确认金额不一致，请在确认之前核对该渠道上的金额。',
        `如果已完成的扣款看起来有误，请联系 [Facebook Messenger](https://m.me/1019820571221637) 或 ${LEGAL_COMPANY.email} ，并提供该渠道的收据。请参阅[付款](/zh-tw/payment)和[取消与退款](/zh-tw/cancellation)。`,
      ],
    },
    {
      title: '联系方式',
      body: [
        `如对本定价政策有疑问：${LEGAL_COMPANY.legalNameEn}；邮箱 ${LEGAL_COMPANY.email} ；网站 ${LEGAL_COMPANY.websiteDisplay} 。`,
        '相关内容：[付款政策](/zh-tw/payment) · [取消与退款](/zh-tw/cancellation) · [投诉](/zh-tw/complaints)。',
      ],
    },
    {
      title: '生效和更新',
      body: [
        `本政策自 ${LEGAL_COMPANY.effectiveDate} 起生效，版本 ${LEGAL_COMPANY.version}，适用于 ${LEGAL_COMPANY.tradeName} 提供的 Nutree 产品。`,
        '我们在官方网站和/或应用中发布本政策。对于重大变更，我们将更新生效日期，并在变更适用之前以适当方式通知您，除非法律要求立即生效。',
        '当价格展示或计费条款发生重大变化时，我们会根据需要更新本政策和应用内购买页面。',
      ],
    },
  ],
};
