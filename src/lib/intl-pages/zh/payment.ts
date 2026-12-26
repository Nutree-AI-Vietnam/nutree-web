import type { LegalPageContent } from '../../legal-content';
import { LEGAL_COMPANY } from '../../legal-company';

export const payment: LegalPageContent = {
  title: '付款政策',
  description: '说明 Nutree 的购买如何通过 Apple、Google Play、Paddle 和一次性 VietQR 进行，以及本网站不会恢复的内容。',
  toc: '目录',
  backHome: '返回首页',
  home: '首页',
  copyright: 'Nutree. 保留所有权利。',
  links: { privacy: '隐私政策', terms: '服务条款' },
  effectiveDate: LEGAL_COMPANY.effectiveDate,
  updatedDate: '26/12/2026',
  version: '1.1',
  sections: [
    {
      title: '适用范围',
      body: [
        `Nutree 通过 Apple 应用内购买、Google Play 应用内购买、Paddle 网页结账以及一次性 VietQR 银行转账提供。服务提供方：${LEGAL_COMPANY.legalNameEn}。地址：${LEGAL_COMPANY.addressEn}。`,
      ],
    },
    {
      title: '付款方式',
      body: [
        'Apple 应用内购买：您使用 Apple 账户上的付款方式付款。Apple 会在您确认之前显示金额。支持购买后 14 天内退款。由 Apple 按其自身流程决定退款。',
        'Google Play 应用内购买：您使用 Google Play 账户上的付款方式付款。Google Play 会在您确认之前显示金额。支持购买后 14 天内退款。',
        'Paddle 网页结账：Paddle 是商户记录方，并在其结账页面中显示金额。支持网页结账购买后 14 天内退款。请参阅 [Paddle 买家条款](https://www.paddle.com/legal/buyer-terms) 和 [取消与退款政策](/zh/cancellation)。这并不放弃适用法律不允许放弃的消费者权利。',
        'VietQR：您转入结账时显示的一次性金额。它不会自动续订。支持 VietQR 购买后 14 天内退款。',
        `${LEGAL_COMPANY.tradeName} 不会在本网站上存储完整的银行卡号。`,
      ],
    },
    {
      title: '结账流程',
      body: [
        '请选择您所使用的渠道。Apple、Google Play、Paddle 和 VietQR 页面都会在您确认之前显示金额。本页面不公布该金额。',
        'Apple 可能要求您使用 Face ID、Touch ID 或密码。您在该渠道上确认的金额，即为该笔交易的金额。',
        '交易成功并通过验证后，权限即会解锁。',
      ],
    },
    {
      title: '激活与恢复',
      body: [
        '已完成的购买即为该笔交易的权益凭证。本页面并未说明网站上有“恢复”操作，也未表示 Paddle 网页结账或 VietQR 转账会自动恢复。',
        `如果未能获得权限，请检查网络以及您付款所用渠道中的状态，然后通过 [Facebook Messenger](https://m.me/1019820571221637) 或 ${LEGAL_COMPANY.email} 联系我们，并提供您的收据。`,
      ],
    },
    {
      title: '自动续订与取消',
      body: [
        'Apple 和 Google Play 的套餐在您于相应商店取消之前会持续续订。Paddle 网页结账在您通过 Paddle 取消之前会持续续订。VietQR 不会自动续订。',
        '删除应用或 Nutree 账户并不会取消 Apple、Google Play 或 Paddle 的订阅。',
      ],
    },
    {
      title: '失败、重复或无法识别的扣款',
      body: [
        '如果扣款失败，请按照您所使用的渠道（Apple、Google Play 或 Paddle）上的指引操作。VietQR 转账是一次性的；如果未能完成，结账页面可以再次显示该金额。本页面不增设重试期限。',
        `对于重复或无法识别的扣款，请查看向您收费的渠道中的历史记录。对于 Apple 购买，如果由他人管理，还请检查 Apple 账户和家人共享。然后通过 [Facebook Messenger](https://m.me/1019820571221637) 或 ${LEGAL_COMPANY.email} 联系我们，并提供收据。请勿发送完整的银行卡号。`,
      ],
    },
    {
      title: '联系方式',
      body: [
        `付款帮助：[Facebook Messenger](https://m.me/1019820571221637) 或 ${LEGAL_COMPANY.email} 。另请参阅[取消与退款政策](/zh/cancellation)。`,
      ],
    },
  ],
};
