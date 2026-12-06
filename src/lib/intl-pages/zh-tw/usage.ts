import type { LegalPageContent } from '../../legal-content';
import { LEGAL_COMPANY } from '../../legal-company';

export const usage: LegalPageContent = {
  title: '使用政策',
  description: '本页面对 Nutree 网站结账的说明。本页面并未表示网站会发送激活邮件或深度链接。',
  toc: '目录',
  backHome: '返回首页',
  home: '首页',
  copyright: 'Nutree. 保留所有权利。',
  links: { privacy: '隐私政策', terms: '服务条款' },
  effectiveDate: '27/08/2026',
  updatedDate: '28/11/2026',
  version: '1.1',
  sections: [
    {
      title: '适用范围',
      body: [
        `本使用政策适用于 Nutree 网站（${LEGAL_COMPANY.websiteDisplay}）。服务提供方：${LEGAL_COMPANY.legalNameEn}。公布的公司邮箱：${LEGAL_COMPANY.email} 。`,
        '越南语购买页面可以显示一次性的年度 VietQR 转账。英语购买页面不显示该 VietQR 结账。Apple 应用内购买、Google Play 应用内购买和 Paddle 网页结账在[付款政策](/zh-tw/payment)中说明。本页面并未表示这三种渠道使用网站深度链接。',
        '本页面并未表示网站会发送激活邮件或深度链接。',
      ],
    },
    {
      title: '第 1 步 — 在网站上选择套餐',
      body: [
        '在越南语购买页面上，VietQR 仅提供一种套餐：一次性的年度转账。本页面并未表示该结账提供月度套餐。',
        '您所使用的屏幕上显示的金额，即为该屏幕对应的金额。本页面不会公布第二个价格。',
      ],
      images: [
        {
          src: '/images/vi/dashboard.webp',
          alt: 'Nutree 应用预览',
          caption: 'Nutree 应用示意图。',
        },
      ],
    },
    {
      title: '第 2 步 — 完成付款',
      body: [
        '请按照屏幕上的结账说明操作（例如使用 VietQR 银行转账并转入所显示的确切金额）。',
        '请转入确切金额，并保留您的付款收据/交易参考号。',
        `如果结账要求您发送收据，请通过 [Facebook Messenger](https://m.me/1019820571221637) 或发送至 ${LEGAL_COMPANY.email} ，并附上转账内容或订单参考号。`,
      ],
      images: [
        {
          src: '/pay/mbbank-vietqr.png',
          alt: 'Nutree 的 VietQR 银行转账结账示例',
          caption: '示例：扫描 VietQR 或复制银行信息，然后转入确切金额。',
        },
      ],
    },
    {
      title: '第 3 步 — 邮件和链接',
      body: [
        '本页面并未表示网站付款之后会收到激活邮件或深度链接。',
        '如果您收到有关购买的消息，请在打开链接之前先确认发送者。Nutree 不会在邮件或聊天中索要您的银行密码。',
        `如需帮助，请联系 [Facebook Messenger](https://m.me/1019820571221637) 或 ${LEGAL_COMPANY.email} ，并提供您的付款凭证和您所使用的电子邮箱地址。`,
      ],
    },
    {
      title: '第 4 步 — 使用应用',
      body: [
        '本页面不提供针对特定设备的激活步骤。',
        'Apple 应用内购买、Google Play 应用内购买和 Paddle 网页结账遵循[付款政策](/zh-tw/payment)。它们不使用越南语 VietQR 页面。',
        '如果您尚未安装 Nutree，请从适用于您设备的应用商店安装。',
      ],
      images: [
        {
          src: '/images/vi/meal-scanning.webp',
          alt: 'Nutree 餐食扫描',
          caption: 'Nutree 应用中餐食扫描的示意图。',
        },
      ],
    },
    {
      title: '账户匹配与安全',
      body: [
        '当某个页面要求您登录时，请使用该页面所要求的邮箱。',
        '如果您收到有关购买的链接，请勿分享。本页面并未说明链接的有效期。',
        'Nutree 不会在邮件或聊天中索要您的银行密码。',
      ],
    },
    {
      title: '故障排查',
      body: [
        `未收到网站邮件：本页面并未表示网站会发送邮件。如需帮助，请联系 [Facebook Messenger](https://m.me/1019820571221637) 或 ${LEGAL_COMPANY.email} ，并提供付款凭证。`,
        `如果未能获得付费权限，请通过同一个 Messenger 链接或 ${LEGAL_COMPANY.email} 联系我们，并提供您的收据。`,
      ],
    },
    {
      title: '相关政策',
      body: [
        '另请参阅：[付款政策](/zh-tw/payment) · [定价政策](/zh-tw/pricing) · [取消与退款](/zh-tw/cancellation) · [投诉与支持](/zh-tw/complaints) · [服务条款](/zh-tw/terms)。',
      ],
    },
  ],
};
