import type { LegalPageContent } from '../../legal-content';
import { LEGAL_COMPANY } from '../../legal-company';

export const cancellation: LegalPageContent = {
  title: 'キャンセルと返金ポリシー',
  description:
    'Nutreeのサブスクリプションの解約方法、解約後も利用できる内容、および各ストアにおける返金の取扱いについて説明します。',
  toc: '目次',
  backHome: 'ホームに戻る',
  home: 'ホーム',
  copyright: 'Nutree. All rights reserved.',
  links: { privacy: 'プライバシーポリシー', terms: '利用規約' },
  effectiveDate: LEGAL_COMPANY.effectiveDate,
  updatedDate: '26/12/2026',
  version: '1.2',
  sections: [
    {
      title: '概要',
      body: [
        `Nutreeは、Appleのアプリ内課金、Google Playのアプリ内課金、Paddleのウェブ決済、および1回限りのVietQRによる銀行振込の4つのチャネルを通じて販売されます。提供者：${LEGAL_COMPANY.legalNameEn}。住所：${LEGAL_COMPANY.addressEn}。解約に関するサポート：Facebook Messengerまたは ${LEGAL_COMPANY.email}。`,
        'Apple、Google Play、およびPaddleでの購入は、そのチャネルで解約するまで更新される場合があります。VietQRは1回限りであり、自動更新されません。',
        'Nutreeは、購入から14日以内の返金に対応しています。対象は、VietQRおよびウェブでの購入、Google Play、App Storeです。App Storeでの購入については、Appleが独自の手続により返金を判断します。Paddleはウェブ決済のMerchant of Recordです。[Paddle Buyer Terms](https://www.paddle.com/legal/buyer-terms)をご覧ください。これは、適用法令により放棄が認められない消費者の権利を放棄するものではありません。',
      ],
    },
    {
      title: '解約の方法',
      body: [
        'Nutreeのウェブ決済（Paddle）：Paddleの取引メールにある「Manage subscription」リンクを使用するか、[paddle.net](https://paddle.net)にアクセスしてください。',
        'Appleのアプリ内課金：iPhoneまたはiPadで「設定」を開き、ご自身の名前をタップして、「サブスクリプション」をタップします。Nutreeを選択し、「サブスクリプションをキャンセルする」をタップして、確定してください。',
        'Google Playのアプリ内課金：Google Play → プロフィール → お支払いと定期購入 → 定期購入 → Nutree → 解約。',
        'VietQR：解約すべき更新はありません。振込は1回限りです。VietQRでの購入から14日以内の返金に対応しています。振込の控えを添えてNutreeにご連絡ください。',
        'Nutreeアプリまたはお客様のNutreeアカウントを削除しても、Apple、Google Play、またはPaddleのサブスクリプションは解約されません。',
      ],
    },
    {
      title: '解約後の取扱い',
      body: [
        '解約が正常に完了すると、自動更新が停止します。すでにお支払い済みの現在の請求期間の終了まで、有料機能をご利用いただけます。',
        '期間が終了すると、再度サブスクリプションをお申し込みいただかない限り、有料アクセスは終了します。無料機能または制限付きの機能（ある場合）は、製品の設計によっては引き続き利用できることがあります。',
        '後日、利用可能なNutreeの購入チャネルを通じて、再度サブスクリプションをお申し込みいただくことができます。',
      ],
    },
    {
      title: 'Paddleのウェブ決済',
      body: [
        'Nutreeのウェブ決済を通じた購入は、Paddleによって処理されます。Paddleはこれらのご購入におけるMerchant of Recordです。',
        'ウェブ決済での購入から14日以内の返金に対応しています。Paddleを通じて請求するか、Nutreeにご連絡ください。[Paddle Buyer Terms](https://www.paddle.com/legal/buyer-terms)をご覧ください。',
        'これは、適用法令により放棄が認められない消費者の権利を放棄するものではありません。',
        `Paddleの取引を確認するためのサポートが必要な場合は、Nutreeアカウントのメールアドレス、取引ID、日付、および金額を添えて、Facebook Messengerまたは ${LEGAL_COMPANY.email} 宛てにご連絡ください。`,
      ],
    },
    {
      title: 'Google Playのアプリ内課金の返金',
      body: [
        'Google Playでの請求から48時間以内であれば、お支払いに使用したアカウントでGoogle Playから返金をリクエストできます。これらのリクエストは、Googleが審査し、判断します。[Google Playでの返金リクエスト](https://support.google.com/googleplay/answer/15574897)をご覧ください。',
        'Google Playでの購入から14日以内の返金に対応しています。48時間を過ぎた場合は、Nutreeにご連絡ください。当社は各リクエストを審査し、Google Playを通じて返金することができます。',
        'Google Playのサブスクリプションを解約すると、今後の更新は停止されます。すでに行われた請求が返金されるわけではありません。',
        `Nutreeへのご連絡には、Nutreeアカウントのメールアドレスと、Google Playの領収書に記載された注文番号を添えて、Facebook Messengerまたは ${LEGAL_COMPANY.email} 宛てにご連絡ください。`,
      ],
    },
    {
      title: 'iOSのアプリ内課金の返金（Apple App Store）',
      body: [
        'App Storeでの購入から14日以内の返金に対応しています。Apple App Storeで処理された購入については、Appleが独自の手続により返金を判断します。',
        '[reportaproblem.apple.com](https://reportaproblem.apple.com)にアクセスし、購入に使用したApple IDでサインインして、Nutreeの取引を選択し、返金リクエストを送信してください。',
        `App Storeでのお支払い後に、有効化に関するサポートやアクセスが反映されない場合のサポートが必要なときは、Nutreeアカウントのメールアドレスと、Appleの領収書または取引IDを添えて、Facebook Messengerまたは ${LEGAL_COMPANY.email} 宛てにご連絡ください。`,
      ],
    },
    {
      title: 'アカウントの削除と解約の違い',
      body: [
        'Apple、Google Play、またはPaddleのサブスクリプションは、上記の手順に従い、そのチャネルで解約してください。VietQRは更新されないため、解約すべき更新はありません。',
        'Nutreeアカウントの削除とは、公開されているアカウント削除ページに記載されたアプリ内のアカウント管理機能を指します。本ポリシーは、データが消去される期日を約束するものではありません。',
        'これらは別々の手続です。アカウントを削除しても、Apple、Google Play、またはPaddleのサブスクリプションは解約されません。',
      ],
    },
    {
      title: 'お問い合わせと苦情',
      body: [
        `解約に関するサポート：[Facebook Messenger](https://m.me/1019820571221637)または ${LEGAL_COMPANY.email}。`,
        '正式な苦情またはエスカレーションについては、[苦情ポリシー](/ja/complaints)をご覧ください。',
      ],
    },
  ],
};
