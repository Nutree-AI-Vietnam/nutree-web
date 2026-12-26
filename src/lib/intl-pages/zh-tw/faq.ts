import type { TranslationStrings } from '../../translations';

export const faq: TranslationStrings['faq'] = {
  pageTitle: '常見問題',
  pageDescription: '查看關於 Nutree 的常見問題解答：記錄餐點、訂閱、刪除帳號、支援的語言，以及如何聯絡客服。',
  sections: [
    {
      title: '開始使用',
      items: [
        {
          question: 'Nutree AI 是什麼？',
          answer:
            'Nutree 是 AI 營養助理，會追蹤你的巨量營養素、規劃餐點，並自動調整你的每日目標。它不只是卡路里計算工具，而是會理解你的目標並調整你的每週預算，讓你在真實生活中也能保持在軌道上。',
        },
        {
          question: '如何建立帳號？',
          answer: '下載 Nutree App，然後用你的 Google 或 Apple 帳號登入。不需要 Email 或密碼。',
        },
        {
          question: 'Nutree 支援哪些語言？',
          answer:
            'Nutree App 支援 16 種語言：英文、越南文、西班牙文、法文、德文、日文、簡體中文、繁體中文、韓文、泰文、印尼文、馬來文、俄文、高棉文、緬甸文和阿拉伯文。nutreeai.com 的主要頁面也提供同樣 16 種語言；部落格則有英文、越南文和日文版本。',
        },
      ],
    },
    {
      title: '餐點記錄',
      items: [
        {
          question: '如何記錄一餐？',
          answer: '你可以拍照、掃描條碼，或用文字描述你的餐點來記錄。AI 會自動拆解食材並計算巨量營養素。',
        },
        {
          question: 'AI 餐點掃描有多準確？',
          answer: 'AI 會分別分析每一項食材，以達到較高的準確度。掃描後你隨時都可以檢查並編輯結果。',
        },
        {
          question: '掃描後可以編輯餐點嗎？',
          answer: '可以。點選任何已記錄的餐點，即可編輯食材、調整份量或新增遺漏的項目。',
        },
        {
          question: '如果 AI 認不出我的食物怎麼辦？',
          answer: '請用手動文字輸入描述你的餐點。對於 App 支援的 16 種語言，大多數食物描述 AI 都能處理。',
        },
        {
          question: '我可以掃描幾餐？',
          answer: '你的個人化方案包含無限次 AI 掃描、餐點建議和完整功能。',
        },
      ],
    },
    {
      title: '營養與目標',
      items: [
        {
          question: '我的每日目標是怎麼計算的？',
          answer: '每日目標是依你的身體數據、活動量和目標，以 TDEE（每日總熱量消耗）搭配有實證依據的公式計算而成。',
        },
        {
          question: '每週預算功能是什麼？',
          answer:
            '你擁有的是一週的熱量預算，而不是七天完全相同的目標。前幾天吃得少，之後的每日目標可能會提高；吃得多則可能降低。明天不會重設回你原本的每日計畫。蛋白質保持不變，碳水化合物和脂肪可以調整。這是 Nutree 的產品規則，參考了每週能量平衡的概念，並不是臨床的碳水循環方案。',
        },
        {
          question: '我可以調整營養目標嗎？',
          answer: '可以。你隨時可以在「設定 → 我的計畫」中更新目標（減脂、增肌或體態重組）和身體數據。',
        },
        {
          question: '當我的一天有變化時，Nutree 會怎麼調整？',
          answer:
            '自動調整。沒吃完或多吃的熱量會分攤到本週剩下的幾天，並設有每日浮動上限。原本的每日計畫是基準，而不是隔天的重設值。',
        },
      ],
    },
    {
      title: '餐點建議',
      items: [
        {
          question: 'AI 餐點建議怎麼運作？',
          answer:
            '建議是依你當天剩下的巨量營養素、烹調時間偏好和手邊的食材產生的。每個建議都附有份量和逐步食譜。',
        },
        {
          question: '可以用我的語言取得建議嗎？',
          answer: '可以。餐點名稱、描述和食譜都會以你選擇的 App 語言產生。',
        },
        {
          question: '可以依烹調時間或食材篩選嗎？',
          answer: '可以。產生建議前，先設定你可用的烹調時間，並列出你手邊有的食材。',
        },
      ],
    },
    {
      title: '訂閱與價格',
      items: [
        {
          question: 'Nutree 有免費方案嗎？',
          answer: '沒有。Nutree 沒有免費方案。Nutree 以個人化 Premium 方案提供。你的價格和計費條款會在你訂閱前顯示。',
        },
        {
          question: '個人化方案包含什麼？',
          answer: '你的方案包含無限次 AI 掃描、餐點建議，以及依你的目標量身打造的完整 Nutree 體驗。',
        },
        {
          question: '如何取消訂閱？',
          answer:
            'iOS：設定 → Apple ID → 訂閱項目 → Nutree → 取消。刪除 App 並不會停止扣款。Android：Google Play → 個人資料 → 付款和訂閱 → 訂閱 → Nutree → 取消。Paddle 網頁結帳：使用 Paddle 交易 Email 中的「管理訂閱」連結，或前往 paddle.net。VietQR 是單次轉帳，沒有需要取消的續訂。',
        },
        {
          question: 'Premium 什麼時候會扣款？',
          answer:
            '只有在你於所使用的管道確認購買後才會扣款。Apple、Google Play、Paddle 和 VietQR 結帳都會在你確認前顯示金額。本頁不公布該價格。VietQR 是單次轉帳，不會自動續訂。',
        },
        {
          question: '如何申請退款？',
          answer:
            'Nutree 支援購買後 14 天內退款。範圍包括 VietQR 與網頁購買、Google Play 以及 App Store。對於 App Store 購買，由 Apple 依其自身流程在 reportaproblem.apple.com 決定退款。對於 Google Play，請在 Google Play 申請退款；扣款後 48 小時內由 Google 審核這些申請。超過 48 小時後，請聯絡 Nutree。取消 Google Play 訂閱會停止續訂，但不會僅因此退還已經發生的扣款。Paddle 是網頁結帳的記錄商家，買方條款見 https://www.paddle.com/legal/buyer-terms。該引用並不放棄法律不允許放棄的消費者權利。VietQR 不會自動續訂。協助：https://m.me/1019820571221637 或 support@nutreeai.com。已公布步驟：nutreeai.com/zh-tw/cancellation。',
        },
        {
          question: '如何在新裝置上恢復購買？',
          answer:
            'Apple 或 Google Play 的訂閱，可以在 Nutree App 中用同一個商店帳號登入來恢復。本回答並未表示 Paddle 網頁結帳或 VietQR 轉帳會自動恢復。如果沒有取得使用權限，請聯絡 https://m.me/1019820571221637 或 support@nutreeai.com 。',
        },
      ],
    },
    {
      title: '隱私與資料',
      items: [
        {
          question: '我的飲食資料是私密的嗎？',
          answer: '是的。你的資料安全地儲存在我們的雲端伺服器上。Nutree 不出售個人資料。資料只會與營運 Nutree 所需的服務供應商分享，詳見隱私權政策：https://nutreeai.com/zh-tw/privacy。',
        },
        {
          question: '你們會儲存我的餐點照片嗎？',
          answer:
            '餐點照片會被儲存，用於你的餐點紀錄和重新分析。刪除帳號時本網站會做什麼、不會做什麼，請見 nutreeai.com/zh-tw/delete-account 。',
        },
        {
          question: '如何刪除我的帳號？',
          answer:
            '在 Nutree App 中，開啟「設定 → 帳號管理 → 刪除帳號」。刪除帳號並不會取消 App Store、Google Play 或其他商店的訂閱。本網站不會替你刪除帳號，也不提供清除日期。步驟：nutreeai.com/zh-tw/delete-account 。',
        },
      ],
    },
    {
      title: '疑難排解',
      items: [
        {
          question: '餐點掃描沒有反應，該怎麼辦？',
          answer: '請確保光線充足、拿穩手機，並讓整個餐盤都在畫面內。如果還是失敗，請改用手動文字輸入。',
        },
        {
          question: '我的每日目標好像不對。',
          answer: '請在「設定 → 我的計畫」中檢查你的身體數據和目標。你修改後，目標會自動更新。',
        },
        {
          question: '如何聯絡客服？',
          answer: '請寄 Email 至 support@nutreeai.com、透過 Facebook Messenger 傳訊息給我們，或在 TikTok 追蹤 @nutree.ai。',
        },
      ],
    },
  ],
};
