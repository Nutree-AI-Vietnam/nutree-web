import type { LegalPageContent } from '../../legal-content';
import { LEGAL_COMPANY } from '../../legal-company';

export const complaints: LegalPageContent = {
  title: '投诉与支持',
  description: '说明 Nutree 如何接收和处理有关账户、付款和数据的反馈、支持请求及投诉。',
  toc: '目录',
  backHome: '返回首页',
  home: '首页',
  copyright: 'Nutree. 保留所有权利。',
  links: { privacy: '隐私政策', terms: '服务条款' },
  tableHeaders: ['步骤', '阶段', '本页面所述时限'],
  effectiveDate: LEGAL_COMPANY.effectiveDate,
  updatedDate: '28/11/2026',
  version: '1.1',
  sections: [
    {
      title: '适用范围和原则',
      body: [
        `适用于有关 Nutree 账户、功能、定价、付款、续订、终止、数据和服务质量的支持请求与投诉。服务提供方：${LEGAL_COMPANY.legalNameEn}。地址：${LEGAL_COMPANY.addressEn}。`,
        '受理不收取任何费用。我们本着善意行事，保护提交者的信息，并且不会索要密码、一次性验证码（OTP）、CVV 或完整的银行卡号。',
      ],
    },
    {
      title: '受理渠道',
      body: [
        `公布的公司邮箱：${LEGAL_COMPANY.email} 。`,
        `付款和权限方面的帮助使用与付款政策相同的联系方式：[Facebook Messenger](https://m.me/1019820571221637) 或 ${LEGAL_COMPANY.email} 。`,
        '应用内支持/反馈（如有）。',
        `书面邮寄：${LEGAL_COMPANY.legalNameEn}，${LEGAL_COMPANY.addressEn}。`,
        `网站：${LEGAL_COMPANY.websiteDisplay} 。`,
        '本页面不对这些联系方式排序，也不公布答复期限。',
      ],
    },
    {
      title: '需要提供的信息',
      body: [
        '姓名/账户和注册邮箱。',
        '发生了什么、发生时间，以及涉及哪项功能或套餐。',
        '如果投诉涉及付款，请提供向您收费的渠道（Apple、Google Play、Paddle 或 VietQR 转账）的收据。您可以遮盖不必要的细节。',
        '截图、应用版本、设备，以及您已尝试过的步骤。',
        '期望的处理结果。切勿发送密码、一次性验证码（OTP）或完整的银行卡号。',
      ],
    },
    {
      title: '处理流程',
      body: [
        '本页面不公布 3 个、7 个或 15 个工作日的承诺。此处也未规定任何替代期限。',
      ],
      table: [
        ['1', '受理和分类', '本页面未公布期限'],
        ['2', '核实', '本页面未公布期限'],
        ['3', '提出解决方案', '本页面未公布期限'],
        ['4', '复杂案件', '本页面未公布期限'],
        ['5', '处理结果/复议', '本页面未公布期限'],
      ],
    },
    {
      title: '处理结果和升级',
      body: [
        '处理结果可能包括指导、修复错误、协助解决权限问题或书面答复。Nutree 支持购买后 14 天内退款，范围包括 VietQR 和网页购买、Google Play 以及 App Store。对于 App Store 购买，由 Apple 按其自身流程决定退款。Google Play 审核在扣款后 48 小时内提出的退款申请，此后由 Nutree 审核。请参阅取消与退款政策。',
        '您可以凭新的证据请求复议。您也可以根据越南法律联系消费者主管部门或法院。本政策不限制不可放弃的消费者权利。',
      ],
    },
  ],
};
