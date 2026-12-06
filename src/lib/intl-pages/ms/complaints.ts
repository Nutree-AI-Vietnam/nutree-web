import type { LegalPageContent } from '../../legal-content';
import { LEGAL_COMPANY } from '../../legal-company';

export const complaints: LegalPageContent = {
  title: '苦情とサポート',
  description:
    'Nutreeが、アカウント、お支払い、データに関するご意見、サポートのご依頼、および苦情をどのように受け付け、解決するかを説明します。',
  toc: '目次',
  backHome: 'ホームに戻る',
  home: 'ホーム',
  copyright: 'Nutree. All rights reserved.',
  links: { privacy: 'プライバシーポリシー', terms: '利用規約' },
  tableHeaders: ['ステップ', '段階', '本ページに記載の期間'],
  effectiveDate: LEGAL_COMPANY.effectiveDate,
  updatedDate: '28/11/2026',
  version: '1.1',
  sections: [
    {
      title: '適用範囲と基本方針',
      body: [
        `Nutreeのアカウント、機能、価格、お支払い、更新、利用の終了、データ、およびサービスの品質に関するサポートと苦情に適用されます。提供者：${LEGAL_COMPANY.legalNameEn}。住所：${LEGAL_COMPANY.addressEn}。`,
        '受付は無料です。当社は誠実に対応し、送信者の情報を保護し、パスワード、ワンタイムパスワード（OTP）、CVV、またはカード番号の全桁をお尋ねすることはありません。',
      ],
    },
    {
      title: '受付窓口',
      body: [
        `公開している会社のメールアドレス：${LEGAL_COMPANY.email}。`,
        `お支払いおよびアクセスに関するサポートは、支払いポリシーと同じ連絡先を使用します：[Facebook Messenger](https://m.me/1019820571221637)または ${LEGAL_COMPANY.email}。`,
        '利用可能な場合は、アプリ内のサポート・フィードバック。',
        `書面での郵送先：${LEGAL_COMPANY.legalNameEn}、${LEGAL_COMPANY.addressEn}。`,
        `ウェブサイト：${LEGAL_COMPANY.websiteDisplay}。`,
        '本ページは、これらの連絡先に優先順位を付けたり、返信の期限を公表したりするものではありません。',
      ],
    },
    {
      title: 'ご提供いただきたい情報',
      body: [
        'お名前またはアカウント、および登録されたメールアドレス。',
        '何が、いつ、どの機能またはプランで起きたか。',
        'お支払いに関する苦情の場合は、請求を行ったチャネル（Apple、Google Play、Paddle、またはVietQRによる振込）の領収書。不要な詳細は伏せていただいて構いません。',
        'スクリーンショット、アプリのバージョン、デバイス、およびすでに試した手順。',
        'ご希望の結果。パスワード、OTP、またはカード番号の全桁は、絶対に送信しないでください。',
      ],
    },
    {
      title: '手続',
      body: [
        '本ページは、3営業日、7営業日、または15営業日といった対応の約束を公表していません。これに代わる期限も、ここには記載していません。',
      ],
      table: [
        ['1', '受付と分類', '本ページでは期限を公表していません'],
        ['2', '確認', '本ページでは期限を公表していません'],
        ['3', '解決案の提示', '本ページでは期限を公表していません'],
        ['4', '複雑な案件', '本ページでは期限を公表していません'],
        ['5', '結果／再検討', '本ページでは期限を公表していません'],
      ],
    },
    {
      title: '結果とエスカレーション',
      body: [
        '結果には、案内、不具合の修正、権利に関するサポート、または書面での回答が含まれることがあります。App Storeの返金リクエストは、Appleが審査します。Google Playの返金リクエストのうち、請求から48時間以内に行われたものは、Google Playが審査します。それ以降は、Nutreeが審査します。Nutreeは、Paddleについて独自の返金の約束を公表していません。Paddle Buyer Termsをご覧ください。本ページは、VietQRについてNutree独自の返金の約束を追加するものではありません。',
        'お客様は、新たな証拠を添えて、再検討を請求することができます。また、ベトナム法に基づき、消費者当局または裁判所に申し立てることもできます。放棄が認められない消費者の権利は、本ポリシーによって制限されません。',
      ],
    },
  ],
};
