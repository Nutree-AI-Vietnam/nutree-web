import type { LegalPageContent } from '../../legal-content';
import { LEGAL_COMPANY } from '../../legal-company';

export const complaints: LegalPageContent = {
  title: '申訴與支援',
  description: '說明 Nutree 如何受理並處理有關帳號、付款和資料的意見回饋、支援請求及申訴。',
  toc: '目錄',
  backHome: '返回首頁',
  home: '首頁',
  copyright: 'Nutree. 版權所有。',
  links: { privacy: '隱私權政策', terms: '服務條款' },
  tableHeaders: ['步驟', '階段', '本頁所載時限'],
  effectiveDate: LEGAL_COMPANY.effectiveDate,
  updatedDate: '28/11/2026',
  version: '1.1',
  sections: [
    {
      title: '適用範圍與原則',
      body: [
        `適用於有關 Nutree 帳號、功能、定價、付款、續訂、終止、資料及服務品質的支援請求與申訴。服務提供者：${LEGAL_COMPANY.legalNameEn}。地址：${LEGAL_COMPANY.addressEn}。`,
        '受理不收取任何費用。我們秉持誠信處理、保護提出者的資訊，且不會索取密碼、一次性驗證碼（OTP）、CVV 或完整的付款卡號。',
      ],
    },
    {
      title: '受理管道',
      body: [
        `公布的公司 Email：${LEGAL_COMPANY.email} 。`,
        `付款與使用權限相關協助，使用與付款政策相同的聯絡方式：[Facebook Messenger](https://m.me/1019820571221637) 或 ${LEGAL_COMPANY.email} 。`,
        'App 內支援／意見回饋（如有提供）。',
        `書面郵寄：${LEGAL_COMPANY.legalNameEn}，${LEGAL_COMPANY.addressEn}。`,
        `網站：${LEGAL_COMPANY.websiteDisplay} 。`,
        '本頁不為這些聯絡方式排序，也不公布回覆期限。',
      ],
    },
    {
      title: '需提供的資訊',
      body: [
        '姓名／帳號及註冊 Email。',
        '發生了什麼事、發生時間，以及涉及哪項功能或方案。',
        '如果申訴與付款有關，請提供向您收費之管道（Apple、Google Play、Paddle 或 VietQR 轉帳）的收據。您可以遮蔽不必要的細節。',
        '螢幕截圖、App 版本、裝置，以及您已嘗試過的步驟。',
        '期望的處理結果。切勿傳送密碼、一次性驗證碼（OTP）或完整的卡號。',
      ],
    },
    {
      title: '處理流程',
      body: [
        '本頁不公布 3 個、7 個或 15 個工作天的承諾。此處也未規定任何替代期限。',
      ],
      table: [
        ['1', '受理與分類', '本頁未公布期限'],
        ['2', '查證', '本頁未公布期限'],
        ['3', '提出解決方案', '本頁未公布期限'],
        ['4', '複雜案件', '本頁未公布期限'],
        ['5', '處理結果／重新審議', '本頁未公布期限'],
      ],
    },
    {
      title: '處理結果與後續處理',
      body: [
        '處理結果可能包括指引、修復錯誤、協助解決權限問題或書面回覆。Nutree 支援購買後 14 天內退款，範圍包括 VietQR 與網頁購買、Google Play 以及 App Store。對於 App Store 購買，由 Apple 依其自身流程決定退款。Google Play 審核在扣款後 48 小時內提出的退款申請，其後由 Nutree 審核。請參閱取消與退款政策。',
        '您可以提出新證據請求重新審議。您也可以依越南法律聯絡消費者保護主管機關或法院。本政策不限制不可拋棄的消費者權利。',
      ],
    },
  ],
};
