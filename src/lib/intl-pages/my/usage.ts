import type { LegalPageContent } from '../../legal-content';
import { LEGAL_COMPANY } from '../../legal-company';

export const usage: LegalPageContent = {
  title: '利用ポリシー',
  description:
    'Nutreeのウェブサイトでの決済について、このページに記載している内容です。ウェブサイトが有効化メールまたはディープリンクを送信するとは記載していません。',
  toc: '目次',
  backHome: 'ホームに戻る',
  home: 'ホーム',
  copyright: 'Nutree. All rights reserved.',
  links: { privacy: 'プライバシーポリシー', terms: '利用規約' },
  effectiveDate: '27/08/2026',
  updatedDate: '28/11/2026',
  version: '1.1',
  sections: [
    {
      title: '適用範囲',
      body: [
        `本利用ポリシーは、Nutreeのウェブサイト（${LEGAL_COMPANY.websiteDisplay}）に関するものです。提供者：${LEGAL_COMPANY.legalNameEn}。公開している会社のメールアドレス：${LEGAL_COMPANY.email}。`,
        'ベトナム語の購入ページでは、1回限りの年間プランのVietQR振込が表示される場合があります。英語の購入ページでは、そのVietQR決済は表示されません。Appleのアプリ内課金、Google Playのアプリ内課金、およびPaddleのウェブ決済については、[支払いポリシー](/my/payment)に記載しています。本ページは、これら3つのチャネルがウェブサイトのディープリンクを使用するとは記載していません。',
        '本ページは、ウェブサイトが有効化メールまたはディープリンクを送信するとは記載していません。',
      ],
    },
    {
      title: 'ステップ1 — ウェブサイトでプランを選ぶ',
      body: [
        'ベトナム語の購入ページでは、VietQRは1つのプラン、すなわち1回限りの年間振込について提供されます。本ページは、その決済で月額プランが提供されるとは記載していません。',
        'ご利用中の画面に表示されている金額が、その画面における金額です。本ページでは、別の価格は公表していません。',
      ],
      images: [
        {
          src: '/images/vi/dashboard.webp',
          alt: 'Nutreeアプリのプレビュー',
          caption: 'Nutreeアプリのイメージ図です。',
        },
      ],
    },
    {
      title: 'ステップ2 — お支払いを完了する',
      body: [
        '画面に表示される決済の手順（たとえば、VietQRによる銀行振込と、表示された正確な金額）に従ってください。',
        '正確な金額を振り込み、支払いの領収書または取引参照番号を保管してください。',
        `決済で領収書の送付を求められた場合は、振込内容または注文参照番号を添えて、[Facebook Messenger](https://m.me/1019820571221637)または ${LEGAL_COMPANY.email} 宛てに送付してください。`,
      ],
      images: [
        {
          src: '/pay/mbbank-vietqr.png',
          alt: 'NutreeのVietQR銀行振込決済の例',
          caption: '例：VietQRをスキャンするか、銀行口座情報をコピーして、正確な金額を振り込みます。',
        },
      ],
    },
    {
      title: 'ステップ3 — メールとリンク',
      body: [
        '本ページは、ウェブサイトでの支払いの後に、有効化メールまたはディープリンクが送信されるとは記載していません。',
        '購入に関するメッセージを受け取った場合は、リンクを開く前に送信者を確認してください。Nutreeが、メールやチャットで銀行のパスワードを尋ねることはありません。',
        `サポートが必要な場合は、お支払いの証明と、ご利用のメールアドレスを添えて、[Facebook Messenger](https://m.me/1019820571221637)または ${LEGAL_COMPANY.email} までご連絡ください。`,
      ],
    },
    {
      title: 'ステップ4 — アプリを使う',
      body: [
        '本ページは、デバイスごとの有効化手順を示すものではありません。',
        'Appleのアプリ内課金、Google Playのアプリ内課金、およびPaddleのウェブ決済は、[支払いポリシー](/my/payment)に従います。これらは、ベトナム語のVietQR画面を使用しません。',
        'Nutreeをまだお持ちでない場合は、お使いのデバイス向けのストアからインストールしてください。',
      ],
      images: [
        {
          src: '/images/vi/meal-scanning.webp',
          alt: 'Nutreeの食事スキャン',
          caption: 'Nutreeアプリでの食事スキャンのイメージ図です。',
        },
      ],
    },
    {
      title: 'アカウントの照合とセキュリティ',
      body: [
        '画面でサインインを求められた場合は、その画面が求めるメールアドレスを使用してください。',
        '購入に関するリンクを受け取った場合は、それを他の人と共有しないでください。本ページは、リンクの有効期間がどれくらいかは記載していません。',
        'Nutreeが、メールやチャットで銀行のパスワードを尋ねることはありません。',
      ],
    },
    {
      title: 'トラブルシューティング',
      body: [
        `ウェブサイトからメールが届かない場合：本ページは、ウェブサイトがメールを送信するとは記載していません。サポートが必要な場合は、支払いの証明を添えて、[Facebook Messenger](https://m.me/1019820571221637)または ${LEGAL_COMPANY.email} までご連絡ください。`,
        `有料のアクセスが反映されていない場合は、領収書を添えて、同じMessengerのリンクまたは ${LEGAL_COMPANY.email} までご連絡ください。`,
      ],
    },
    {
      title: '関連ポリシー',
      body: [
        '関連ページ：[支払いポリシー](/my/payment) · [価格ポリシー](/my/pricing) · [キャンセルと返金](/my/cancellation) · [苦情とサポート](/my/complaints) · [利用規約](/my/terms)。',
      ],
    },
  ],
};
