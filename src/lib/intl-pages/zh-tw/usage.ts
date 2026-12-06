import type { LegalPageContent } from '../../legal-content';
import { LEGAL_COMPANY } from '../../legal-company';

export const usage: LegalPageContent = {
  title: '使用政策',
  description: '本頁對 Nutree 網站結帳的說明。本頁並未表示網站會寄送啟用 Email 或深層連結。',
  toc: '目錄',
  backHome: '返回首頁',
  home: '首頁',
  copyright: 'Nutree. 版權所有。',
  links: { privacy: '隱私權政策', terms: '服務條款' },
  effectiveDate: '27/08/2026',
  updatedDate: '28/11/2026',
  version: '1.1',
  sections: [
    {
      title: '適用範圍',
      body: [
        `本使用政策適用於 Nutree 網站（${LEGAL_COMPANY.websiteDisplay}）。服務提供者：${LEGAL_COMPANY.legalNameEn}。公布的公司 Email：${LEGAL_COMPANY.email} 。`,
        '越南文購買頁面可能顯示一次性的年度 VietQR 轉帳。英文購買頁面不顯示該 VietQR 結帳。Apple App 內購買、Google Play App 內購買和 Paddle 網頁結帳的說明請見[付款政策](/zh-tw/payment)。本頁並未表示這三種管道使用網站深層連結。',
        '本頁並未表示網站會寄送啟用 Email 或深層連結。',
      ],
    },
    {
      title: '步驟 1 — 在網站上選擇方案',
      body: [
        '在越南文購買頁面上，VietQR 只提供一種方案：一次性的年度轉帳。本頁並未表示該結帳提供月繳方案。',
        '您所使用的畫面上顯示的金額，即為該畫面的金額。本頁不公布第二個價格。',
      ],
      images: [
        {
          src: '/images/vi/dashboard.webp',
          alt: 'Nutree App 預覽',
          caption: 'Nutree App 示意圖。',
        },
      ],
    },
    {
      title: '步驟 2 — 完成付款',
      body: [
        '請依照畫面上的結帳說明操作（例如以 VietQR 銀行轉帳並轉入顯示的確切金額）。',
        '請轉入確切金額，並保留您的付款收據／交易參考編號。',
        `如果結帳要求您傳送收據，請透過 [Facebook Messenger](https://m.me/1019820571221637) 或寄至 ${LEGAL_COMPANY.email} ，並附上轉帳內容或訂單參考編號。`,
      ],
      images: [
        {
          src: '/pay/mbbank-vietqr.png',
          alt: 'Nutree 的 VietQR 銀行轉帳結帳範例',
          caption: '範例：掃描 VietQR 或複製銀行資訊，然後轉入確切金額。',
        },
      ],
    },
    {
      title: '步驟 3 — Email 與連結',
      body: [
        '本頁並未表示網站付款之後會收到啟用 Email 或深層連結。',
        '如果您收到有關購買的訊息，請在開啟連結前先確認寄件者。Nutree 不會透過 Email 或聊天向您索取銀行密碼。',
        `如需協助，請聯絡 [Facebook Messenger](https://m.me/1019820571221637) 或 ${LEGAL_COMPANY.email} ，並提供您的付款證明和您使用的 Email 地址。`,
      ],
    },
    {
      title: '步驟 4 — 使用 App',
      body: [
        '本頁不提供特定裝置的啟用步驟。',
        'Apple App 內購買、Google Play App 內購買和 Paddle 網頁結帳依循[付款政策](/zh-tw/payment)。它們不使用越南文的 VietQR 畫面。',
        '如果您尚未安裝 Nutree，請從您裝置適用的商店安裝。',
      ],
      images: [
        {
          src: '/images/vi/meal-scanning.webp',
          alt: 'Nutree 餐點掃描',
          caption: 'Nutree App 中餐點掃描的示意圖。',
        },
      ],
    },
    {
      title: '帳號比對與安全',
      body: [
        '當畫面要求您登入時，請使用該畫面所要求的 Email。',
        '如果您收到有關購買的連結，請勿分享。本頁並未說明連結的有效期限。',
        'Nutree 不會透過 Email 或聊天向您索取銀行密碼。',
      ],
    },
    {
      title: '疑難排解',
      body: [
        `沒有收到網站寄來的 Email：本頁並未表示網站會寄送 Email。如需協助，請聯絡 [Facebook Messenger](https://m.me/1019820571221637) 或 ${LEGAL_COMPANY.email} ，並提供付款證明。`,
        `如果沒有取得付費使用權限，請透過同一個 Messenger 連結或 ${LEGAL_COMPANY.email} 聯絡我們，並附上您的收據。`,
      ],
    },
    {
      title: '相關政策',
      body: [
        '另請參閱：[付款政策](/zh-tw/payment) · [定價政策](/zh-tw/pricing) · [取消與退款](/zh-tw/cancellation) · [申訴與支援](/zh-tw/complaints) · [服務條款](/zh-tw/terms)。',
      ],
    },
  ],
};
