import type { HOME_FAQ_CONTENT } from '../../home-faq-content';

// zh-tw: translation of the English source. See docs/adding-a-language.md.
export const homeFaq: (typeof HOME_FAQ_CONTENT)['zh'] = {
    eyebrow: '常見問題',
    title: 'AI 拍照算熱量在日常生活中怎麼運作',
    subtitle: '拍照辨識食物、條碼查詢、每週熱量重新分配與穿戴裝置同步，一次說清楚。',
    allFaqLabel: '查看完整常見問題',
    toolsHubLabel: '探索 TDEE 與熱量計算工具',
    items: [
      {
        question: 'Nutree 的 AI 拍照算熱量如何估算一餐？',
        answer:
          '拍下你的餐盤，Nutree 會把這餐拆解成各項食材，估算熱量、蛋白質、碳水、脂肪及主要微量營養素。記錄前，你可以微調份量倍數或編輯任一食材。',
      },
      {
        question: '可以掃描條碼、營養標示，或用語音和文字記錄嗎？',
        answer:
          '可以。除了拍照辨識食物，Nutree 也能讀取包裝條碼、解析印刷的營養標示、接受自然的語音或文字描述，並提供食物資料庫直接搜尋。',
      },
      {
        question: '某一頓晚餐超過每日熱量目標時會怎樣？',
        answer:
          'Nutree 追蹤的是每週熱量預算，不會因為單一天而懲罰你。你的蛋白質目標保持不變，碳水和脂肪則會溫和地分攤到本週剩下的幾天，每週一的回顧也會依你的趨勢調整目標。',
      },
      {
        question: 'Nutree 支援各國料理，以及 Apple Health 或 Health Connect 嗎？',
        answer:
          '支援。Nutree 以 16 種語言辨識日常家常菜、越南料理和各國餐點，並與 Apple Health 和 Android Health Connect 同步步數與運動活動。',
      },
    ],
  };
