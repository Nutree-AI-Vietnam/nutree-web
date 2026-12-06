import type { LegalPageContent } from '../../legal-content';
import { LEGAL_COMPANY } from '../../legal-company';

export const pricing: LegalPageContent = {
  title: '定價政策',
  description: '說明 Nutree 訂閱價格如何揭露與確認。確切金額會在您付款前於 App 中顯示。',
  toc: '目錄',
  backHome: '返回首頁',
  home: '首頁',
  copyright: 'Nutree. 版權所有。',
  links: { privacy: '隱私權政策', terms: '服務條款' },
  effectiveDate: LEGAL_COMPANY.effectiveDate,
  updatedDate: '28/11/2026',
  version: '1.1',
  sections: [
    {
      title: '關於本政策',
      body: [
        `文件編號 03/2026/CSG-NT。本定價政策適用於 ${LEGAL_COMPANY.legalNameEn}（商號：${LEGAL_COMPANY.tradeName}）在越南提供的 Nutree 數位訂閱方案。`,
        `企業登記號碼：${LEGAL_COMPANY.taxId}。登記地址：${LEGAL_COMPANY.addressEn}。網站：${LEGAL_COMPANY.websiteDisplay} 。客服：${LEGAL_COMPANY.email} 。`,
        '本政策參照越南有關價格、消費者保護及電子商務的規定制定。',
        '購買可透過 Apple App 內購買、Google Play App 內購買、Paddle 網頁結帳或一次性 VietQR 銀行轉帳完成。',
      ],
    },
    {
      title: '價格在何處提供',
      body: [
        '本政策頁面並不設定價格。本網站上的越南文 VietQR 結帳會在您轉帳前於該畫面顯示年度金額。Apple 在 Apple 確認畫面上顯示其金額。Google Play 在 Google Play 中顯示其金額。Paddle 在 Paddle 結帳中顯示其金額。您在所使用的畫面上確認的金額，即為該次購買的金額。',
      ],
    },
    {
      title: '方案類型',
      body: [
        'Apple、Google Play 和 Paddle 可能提供自動續訂的方案。方案名稱、期間和價格會在您確認前顯示於該管道。本頁不列出這些價格。',
        '網站 VietQR 結帳提供一種方案：一次性的年度轉帳。它不提供月繳的 VietQR 方案。VietQR 不會自動續訂。如何取消續訂方案：[取消與退款](/zh-tw/cancellation)。',
      ],
    },
    {
      title: '購買後您將獲得什麼',
      body: [
        '付款確認後，您的帳號將解鎖交易當時購買畫面上所述的付費功能，例如個人化營養規劃、餐點記錄與分析工具、進度追蹤，以及我們公布的其他 Nutree 功能。',
        '確切的功能清單會在您確認前顯示。我們可能會隨時間改善或替換功能，但不會在您已付費的期間內移除核心付費使用權限，除非基於安全、法律、平台規則或正當的技術理由而需要變更。對於會對您造成實質影響的變更，我們會通知您。',
      ],
    },
    {
      title: '顯示價格與最終扣款',
      body: [
        '每個管道都會在您確認前顯示金額。Apple App 內購買由 Apple 顯示，Google Play 購買由 Google Play 顯示，Paddle 結帳由 Paddle 顯示，VietQR 則顯示為一次性轉帳金額。',
        '您在該管道確認的金額，即為該次購買的金額。本頁不公布價格。稅金或幣別的顯示方式依該管道而定。',
      ],
    },
    {
      title: '優惠碼、推薦與特別優惠',
      body: [
        'Nutree 可能允許在購買前使用優惠碼或推薦碼，或推出限時優惠或價格實驗。',
        '每項活動都有各自的資格、期間、對象、使用限制和折扣。優惠不得兌換現金，除非我們另有說明否則不得併用；若已過期、不符資格、已使用或遭濫用，可能會被拒絕。',
        '如果某項優惠改變了您需支付的金額，該金額仍會在您付款前顯示於您確認的管道上，也就是 Apple、Google Play、Paddle 或 VietQR 畫面。',
      ],
    },
    {
      title: '自動續訂與價格變更',
      body: [
        'Apple、Google Play 和 Paddle 的購買可能會持續續訂，直到您在該管道取消為止。下一次扣款以該管道顯示的金額為準。VietQR 不會自動續訂。本頁不設定續訂價格。',
        '我們可能會調整未來週期的價格。在平台要求時，您會收到通知，且可能需要接受新價格。對於您已付費的週期部分，我們不會額外收費。',
        '某一時間點顯示的價格，並不代表承諾永不變更。促銷價格僅在該優惠公布的條款下適用。',
      ],
    },
    {
      title: '如果價格看起來有誤',
      body: [
        '如果 Nutree 畫面上的金額與 Apple、Google Play、Paddle 或 VietQR 畫面上的確認金額不同，請在確認前核對該管道上的金額。',
        `如果已完成的扣款看起來有誤，請聯絡 [Facebook Messenger](https://m.me/1019820571221637) 或 ${LEGAL_COMPANY.email} ，並附上該管道的收據。請參閱[付款](/zh-tw/payment)和[取消與退款](/zh-tw/cancellation)。`,
      ],
    },
    {
      title: '聯絡方式',
      body: [
        `對本定價政策有疑問：${LEGAL_COMPANY.legalNameEn}；Email ${LEGAL_COMPANY.email} ；網站 ${LEGAL_COMPANY.websiteDisplay} 。`,
        '相關內容：[付款政策](/zh-tw/payment) · [取消與退款](/zh-tw/cancellation) · [申訴](/zh-tw/complaints)。',
      ],
    },
    {
      title: '生效與更新',
      body: [
        `本政策自 ${LEGAL_COMPANY.effectiveDate} 起生效，版本 ${LEGAL_COMPANY.version}，適用於 ${LEGAL_COMPANY.tradeName} 提供的 Nutree 產品。`,
        '我們會在官方網站和／或 App 中公布本政策。如有重大變更，我們會更新生效日期，並在變更適用前以適當方式通知您，除非法律要求立即生效。',
        '當價格呈現方式或計費條款有重大變更時，我們會視需要更新本政策及 App 內的購買畫面。',
      ],
    },
  ],
};
