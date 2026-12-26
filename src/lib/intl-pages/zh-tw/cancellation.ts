import type { LegalPageContent } from '../../legal-content';
import { LEGAL_COMPANY } from '../../legal-company';

export const cancellation: LegalPageContent = {
  title: '取消與退款政策',
  description: '說明如何取消 Nutree 訂閱、取消後仍保留哪些使用權限，以及各商店如何處理退款。',
  toc: '目錄',
  backHome: '返回首頁',
  home: '首頁',
  copyright: 'Nutree. 版權所有。',
  links: { privacy: '隱私權政策', terms: '服務條款' },
  effectiveDate: LEGAL_COMPANY.effectiveDate,
  updatedDate: '26/12/2026',
  version: '1.2',
  sections: [
    {
      title: '概述',
      body: [
        `Nutree 透過四種管道銷售：Apple App 內購買、Google Play App 內購買、Paddle 網頁結帳，以及一次性 VietQR 銀行轉帳。服務提供者：${LEGAL_COMPANY.legalNameEn}。地址：${LEGAL_COMPANY.addressEn}。取消相關協助：Facebook Messenger 或 ${LEGAL_COMPANY.email} 。`,
        'Apple、Google Play 和 Paddle 的購買可能會持續續訂，直到您在該管道取消為止。VietQR 是一次性的，不會自動續訂。',
        'Nutree 支援購買後 14 天內退款。範圍包括 VietQR 與網頁購買、Google Play 以及 App Store。對於 App Store 購買，由 Apple 依其自身流程決定退款。Paddle 是網頁結帳的記錄商家。請參閱 [Paddle 買方條款](https://www.paddle.com/legal/buyer-terms)。這並不放棄適用法律不允許放棄的消費者權利。',
      ],
    },
    {
      title: '如何取消',
      body: [
        'Nutree 網頁結帳（Paddle）：使用 Paddle 交易 Email 中的「管理訂閱」連結，或前往 [paddle.net](https://paddle.net)。',
        'Apple App 內購買：在 iPhone 或 iPad 上開啟「設定」，點一下您的名稱，然後點一下「訂閱項目」。選擇 Nutree，點一下「取消訂閱」，並確認。',
        'Google Play App 內購買：Google Play → 個人資料 → 付款和訂閱 → 訂閱 → Nutree → 取消。',
        'VietQR：沒有需要取消的續訂。該轉帳是一次性的。支援 VietQR 購買後 14 天內退款；請附上轉帳收據聯絡 Nutree。',
        '刪除 Nutree App 或您的 Nutree 帳號，並不會取消 Apple、Google Play 或 Paddle 的訂閱。',
      ],
    },
    {
      title: '取消後會怎樣',
      body: [
        '成功取消後，自動續訂即停止。在已付費的當期計費週期結束前，您仍可使用付費功能。',
        '週期結束後，除非您重新訂閱，否則付費使用權限即終止。視產品設計而定，免費或受限的功能（如有）可能仍可使用。',
        '您日後可以透過 Nutree 提供的任一購買管道重新訂閱。',
      ],
    },
    {
      title: 'Paddle 網頁結帳',
      body: [
        '透過 Nutree 網頁結帳進行的購買由 Paddle 處理。Paddle 是這些購買的記錄商家。',
        '支援網頁結帳購買後 14 天內退款。請透過 Paddle 申請，或聯絡 Nutree。請參閱 [Paddle 買方條款](https://www.paddle.com/legal/buyer-terms)。',
        '這並不放棄適用法律不允許放棄的消費者權利。',
        `如需協助查找 Paddle 交易，請透過 Facebook Messenger 或寄送 Email 至 ${LEGAL_COMPANY.email} ，並提供您的 Nutree 帳號 Email、交易 ID、日期和金額。`,
      ],
    },
    {
      title: 'Google Play App 內退款',
      body: [
        'Google Play 扣款後 48 小時內，您可以用付款的帳號在 Google Play 申請退款。這些申請由 Google 審核並決定。請參閱[在 Google Play 上申請退款](https://support.google.com/googleplay/answer/15574897)。',
        '支援 Google Play 購買後 14 天內退款。超過 48 小時後，請聯絡 Nutree。我們會逐一審核每項申請，並可透過 Google Play 退款。',
        '取消 Google Play 訂閱會停止未來的續訂，但不會退還已經發生的扣款。',
        `如需聯絡 Nutree，請透過 Facebook Messenger 或寄送 Email 至 ${LEGAL_COMPANY.email} ，並提供您的 Nutree 帳號 Email 以及 Google Play 收據上的訂單編號。`,
      ],
    },
    {
      title: 'iOS App 內退款（Apple App Store）',
      body: [
        '支援 App Store 購買後 14 天內退款。對於透過 Apple App Store 處理的購買，由 Apple 依其自身流程決定退款。',
        '請前往 [reportaproblem.apple.com](https://reportaproblem.apple.com)，以購買時使用的 Apple ID 登入，選擇 Nutree 的交易，並送出退款申請。',
        `如在 App Store 付款後需要啟用協助或沒有取得使用權限，請透過 Facebook Messenger 或寄送 Email 至 ${LEGAL_COMPANY.email} ，並提供您的 Nutree 帳號 Email 以及 Apple 收據或交易 ID。`,
      ],
    },
    {
      title: '刪除帳號與取消訂閱的差別',
      body: [
        '請依照上述步驟，在相應管道取消 Apple、Google Play 或 Paddle 訂閱。VietQR 不會續訂，因此沒有需要取消的續訂。',
        '刪除 Nutree 帳號 = 公開的刪除頁面所述的 App 內帳號功能。本政策不承諾資料會在哪個日期前清除。',
        '這是兩個各自獨立的操作。刪除帳號並不會取消 Apple、Google Play 或 Paddle 的訂閱。',
      ],
    },
    {
      title: '聯絡方式與申訴',
      body: [
        `取消相關協助：[Facebook Messenger](https://m.me/1019820571221637) 或 ${LEGAL_COMPANY.email} 。`,
        '如需提出正式申訴或進一步處理，請參閱我們的[申訴政策](/zh-tw/complaints)。',
      ],
    },
  ],
};
