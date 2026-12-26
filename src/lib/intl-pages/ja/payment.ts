import type { LegalPageContent } from '../../legal-content';
import { LEGAL_COMPANY } from '../../legal-company';

export const payment: LegalPageContent = {
  title: '支払いポリシー',
  description:
    'Apple、Google Play、Paddle、および1回限りのVietQRにおけるNutreeのご購入の仕組みと、本ウェブサイトが復元しない内容について説明します。',
  toc: '目次',
  backHome: 'ホームに戻る',
  home: 'ホーム',
  copyright: 'Nutree. All rights reserved.',
  links: { privacy: 'プライバシーポリシー', terms: '利用規約' },
  effectiveDate: LEGAL_COMPANY.effectiveDate,
  updatedDate: '26/12/2026',
  version: '1.1',
  sections: [
    {
      title: '適用範囲',
      body: [
        `Nutreeは、Appleのアプリ内課金、Google Playのアプリ内課金、Paddleのウェブ決済、および1回限りのVietQRによる銀行振込を通じて提供されます。提供者：${LEGAL_COMPANY.legalNameEn}。住所：${LEGAL_COMPANY.addressEn}。`,
      ],
    },
    {
      title: '支払方法',
      body: [
        'Appleのアプリ内課金：Appleアカウントに登録された支払方法でお支払いいただきます。金額は、お客様が確認する前にAppleが表示します。購入から14日以内の返金に対応しています。Appleが独自の手続により返金を判断します。',
        'Google Playのアプリ内課金：Google Playアカウントに登録された支払方法でお支払いいただきます。金額は、お客様が確認する前にGoogle Playが表示します。購入から14日以内の返金に対応しています。',
        'Paddleのウェブ決済：PaddleはMerchant of Recordであり、決済画面で金額を表示します。ウェブ決済での購入から14日以内の返金に対応しています。[Paddle Buyer Terms](https://www.paddle.com/legal/buyer-terms)および[解約および返金ポリシー](/ja/cancellation)をご覧ください。これは、適用法令により放棄が認められない消費者の権利を放棄するものではありません。',
        'VietQR：決済時に表示される1回限りの金額を振り込みます。自動更新されません。VietQRでの購入から14日以内の返金に対応しています。',
        `${LEGAL_COMPANY.tradeName}は、本ウェブサイト上でカード番号の全桁を保存しません。`,
      ],
    },
    {
      title: '決済の流れ',
      body: [
        'ご利用になるチャネルを選択してください。Apple、Google Play、Paddle、およびVietQRの画面は、それぞれ、お客様が確認する前に金額を表示します。本ページでは、その金額は公表していません。',
        'Appleでは、Face ID、Touch ID、またはパスワードを求められることがあります。そのチャネルで確認された金額が、その取引の金額です。',
        'アクセスは、検証された取引が正常に完了した後に有効になります。',
      ],
    },
    {
      title: '有効化と復元',
      body: [
        '完了した購入が、その取引に対する権利となります。本ページは、ウェブサイト上の復元操作について記載しておらず、Paddleのウェブ決済またはVietQRによる振込が自動的に復元されるとも記載していません。',
        `アクセスが反映されていない場合は、ネットワークと、お支払いに使用したチャネルでのステータスをご確認のうえ、領収書を添えて、[Facebook Messenger](https://m.me/1019820571221637)または ${LEGAL_COMPANY.email} までご連絡ください。`,
      ],
    },
    {
      title: '自動更新と解約',
      body: [
        'AppleおよびGoogle Playのプランは、そのストアで解約するまで更新されます。Paddleのウェブ決済は、Paddleを通じて解約するまで更新されます。VietQRは自動更新されません。',
        'アプリまたはNutreeアカウントを削除しても、Apple、Google Play、またはPaddleのサブスクリプションは解約されません。',
      ],
    },
    {
      title: '失敗した請求、重複した請求、または身に覚えのない請求',
      body: [
        '請求が失敗した場合は、ご利用のチャネル（Apple、Google Play、またはPaddle）の案内に従ってください。VietQRによる振込は1回限りです。完了しなかった場合、決済画面で再度金額が表示されることがあります。本ページでは、再試行の期限は定めていません。',
        `重複した請求または身に覚えのない請求については、請求元のチャネルでの履歴をご確認ください。Appleでの購入については、Appleアカウントと、他の方が管理している場合はファミリー共有もご確認ください。そのうえで、領収書を添えて、[Facebook Messenger](https://m.me/1019820571221637)または ${LEGAL_COMPANY.email} までご連絡ください。カード番号の全桁は送信しないでください。`,
      ],
    },
    {
      title: 'お問い合わせ',
      body: [
        `お支払いに関するサポート：[Facebook Messenger](https://m.me/1019820571221637)または ${LEGAL_COMPANY.email}。[キャンセルと返金ポリシー](/ja/cancellation)もご覧ください。`,
      ],
    },
  ],
};
