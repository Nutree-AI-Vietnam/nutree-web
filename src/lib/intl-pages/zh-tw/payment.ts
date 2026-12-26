import type { LegalPageContent } from '../../legal-content';
import { LEGAL_COMPANY } from '../../legal-company';

export const payment: LegalPageContent = {
  title: '付款政策',
  description: '說明 Nutree 的購買如何透過 Apple、Google Play、Paddle 和一次性 VietQR 進行，以及本網站不會恢復的項目。',
  toc: '目錄',
  backHome: '返回首頁',
  home: '首頁',
  copyright: 'Nutree. 版權所有。',
  links: { privacy: '隱私權政策', terms: '服務條款' },
  effectiveDate: LEGAL_COMPANY.effectiveDate,
  updatedDate: '26/12/2026',
  version: '1.1',
  sections: [
    {
      title: '適用範圍',
      body: [
        `Nutree 透過 Apple App 內購買、Google Play App 內購買、Paddle 網頁結帳，以及一次性 VietQR 銀行轉帳提供。服務提供者：${LEGAL_COMPANY.legalNameEn}。地址：${LEGAL_COMPANY.addressEn}。`,
      ],
    },
    {
      title: '付款方式',
      body: [
        'Apple App 內購買：您以 Apple 帳號上的付款方式付款。Apple 會在您確認前顯示金額。支援購買後 14 天內退款。由 Apple 依其自身流程決定退款。',
        'Google Play App 內購買：您以 Google Play 帳號上的付款方式付款。Google Play 會在您確認前顯示金額。支援購買後 14 天內退款。',
        'Paddle 網頁結帳：Paddle 是記錄商家，並在其結帳頁面顯示金額。支援網頁結帳購買後 14 天內退款。請參閱 [Paddle 買方條款](https://www.paddle.com/legal/buyer-terms) 與 [取消與退款政策](/zh-tw/cancellation)。這並不放棄適用法律不允許放棄的消費者權利。',
        'VietQR：您轉入結帳時顯示的一次性金額。它不會自動續訂。支援 VietQR 購買後 14 天內退款。',
        `${LEGAL_COMPANY.tradeName} 不會在本網站上儲存完整的卡號。`,
      ],
    },
    {
      title: '結帳流程',
      body: [
        '請選擇您使用的管道。Apple、Google Play、Paddle 和 VietQR 畫面都會在您確認前顯示金額。本頁不公布該金額。',
        'Apple 可能會要求您使用 Face ID、Touch ID 或密碼。您在該管道確認的金額，即為該筆交易的金額。',
        '交易成功並通過驗證後，使用權限就會解鎖。',
      ],
    },
    {
      title: '啟用與恢復',
      body: [
        '完成的購買即為該筆交易的權益。本頁並未說明網站上有「恢復」操作，也未表示 Paddle 網頁結帳或 VietQR 轉帳會自動恢復。',
        `如果沒有取得使用權限，請檢查網路及您付款管道中的狀態，然後透過 [Facebook Messenger](https://m.me/1019820571221637) 或 ${LEGAL_COMPANY.email} 聯絡我們，並附上您的收據。`,
      ],
    },
    {
      title: '自動續訂與取消',
      body: [
        'Apple 和 Google Play 的方案會持續續訂，直到您在該商店取消為止。Paddle 網頁結帳會持續續訂，直到您透過 Paddle 取消為止。VietQR 不會自動續訂。',
        '刪除 App 或 Nutree 帳號並不會取消 Apple、Google Play 或 Paddle 的訂閱。',
      ],
    },
    {
      title: '失敗、重複或無法辨識的扣款',
      body: [
        '如果扣款失敗，請依照您所使用管道（Apple、Google Play 或 Paddle）的指引操作。VietQR 轉帳是一次性的；如果沒有完成，結帳頁面可以再次顯示該金額。本頁不另設重試期限。',
        `對於重複或無法辨識的扣款，請查看向您收費之管道中的紀錄。如果是 Apple 購買，且由他人管理，也請檢查 Apple 帳號和家人共享。接著透過 [Facebook Messenger](https://m.me/1019820571221637) 或 ${LEGAL_COMPANY.email} 聯絡我們，並附上收據。請勿傳送完整的卡號。`,
      ],
    },
    {
      title: '聯絡方式',
      body: [
        `付款協助：[Facebook Messenger](https://m.me/1019820571221637) 或 ${LEGAL_COMPANY.email} 。另請參閱[取消與退款政策](/zh-tw/cancellation)。`,
      ],
    },
  ],
};
