import type { TOOLS_INDEX_COPY } from '../../tools-index-content';

// id: translation of the English source. See docs/adding-a-language.md.
export const toolsIndex: (typeof TOOLS_INDEX_COPY)['ja'] = {
    metaTitle: '健康・栄養の計算ツール一覧 | Nutree',
    metaDescription:
      'エネルギーと体重、体の計測、活動・睡眠・水分に関する計算ツールの一覧です。各ツールで計算方法、限界、出典を説明しています。',
    h1: '健康・栄養の計算ツール',
    intro: 'ツールを選んで始めましょう。どのツールもブラウザ上で動作し、計算方法、限界、出典を説明しています。',
    groups: {
      energy: 'エネルギーと体重',
      body: '体の計測',
      lifestyle: '活動・睡眠・水分',
    },
    note: '結果は一般的な目安であり、医学的助言ではありません。妊娠中の方、18歳未満の方、病気のある方、摂食障害の経験がある方は、医師または管理栄養士に相談してください。',
  };
