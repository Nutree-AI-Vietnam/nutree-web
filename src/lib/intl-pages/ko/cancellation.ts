import type { LegalPageContent } from '../../legal-content';
import { LEGAL_COMPANY } from '../../legal-company';

export const cancellation: LegalPageContent = {
  title: '해지 및 환불 정책',
  description:
    'Nutree 구독을 해지하는 방법, 해지 후에도 남는 이용 권한, 스토어별 환불 처리 방법을 안내합니다.',
  toc: '목차',
  backHome: '홈으로 돌아가기',
  home: '홈',
  copyright: 'Nutree. All rights reserved.',
  links: { privacy: '개인정보 처리방침', terms: '서비스 이용약관' },
  effectiveDate: LEGAL_COMPANY.effectiveDate,
  updatedDate: '26/12/2026',
  version: '1.2',
  sections: [
    {
      title: '개요',
      body: [
        `Nutree는 Apple 인앱 결제, Google Play 인앱 결제, Paddle 웹 결제, 1회성 VietQR 계좌 이체의 네 가지 채널로 판매됩니다. 제공자: ${LEGAL_COMPANY.legalNameEn}. 주소: ${LEGAL_COMPANY.addressEn}. 해지 관련 도움: Facebook Messenger 또는 ${LEGAL_COMPANY.email}.`,
        'Apple, Google Play, Paddle 구매는 해당 채널에서 해지할 때까지 갱신될 수 있습니다. VietQR은 1회성이며 자동으로 갱신되지 않습니다.',
        'Nutree는 구매 후 14일 이내 환불을 지원합니다. 대상은 VietQR 및 웹 구매, Google Play, App Store입니다. App Store 구매의 경우 Apple이 자체 절차에 따라 환불을 결정합니다. Paddle은 웹 결제의 판매 대행사입니다. [Paddle 구매자 약관](https://www.paddle.com/legal/buyer-terms)을 확인하세요. 이는 관련 법률이 포기를 허용하지 않는 소비자 권리를 포기하게 하지 않습니다.',
      ],
    },
    {
      title: '해지 방법',
      body: [
        'Nutree 웹 결제(Paddle): Paddle 거래 이메일에 있는 "Manage subscription" 링크를 이용하거나 [paddle.net](https://paddle.net)을 방문하세요.',
        'Apple 인앱 결제: iPhone 또는 iPad에서 설정을 열고 이름을 탭한 뒤 구독을 탭하세요. Nutree를 선택하고 구독 취소를 탭한 뒤 확인하세요.',
        'Google Play 인앱 결제: Google Play → 프로필 → 결제 및 정기 결제 → 정기 결제 → Nutree → 취소.',
        'VietQR: 해지할 갱신이 없습니다. 송금은 1회성입니다. VietQR 구매 후 14일 이내 환불을 지원합니다. 송금 영수증과 함께 Nutree에 연락하세요.',
        'Nutree 앱이나 Nutree 계정을 삭제해도 Apple, Google Play, Paddle 구독은 해지되지 않습니다.',
      ],
    },
    {
      title: '해지 후에는',
      body: [
        '해지가 완료되면 자동 갱신이 중단됩니다. 이미 결제한 현재 결제 기간이 끝날 때까지 유료 기능을 계속 이용할 수 있습니다.',
        '기간이 끝나면 다시 구독하지 않는 한 유료 이용 권한이 종료됩니다. 무료 또는 제한된 기능(있는 경우)은 제품 설계에 따라 계속 이용할 수 있을 수 있습니다.',
        '나중에 이용 가능한 Nutree 구매 채널을 통해 다시 구독할 수 있습니다.',
      ],
    },
    {
      title: 'Paddle 웹 결제',
      body: [
        'Nutree 웹 결제를 통한 구매는 Paddle이 처리합니다. Paddle은 해당 구매의 판매 대행사(Merchant of Record)입니다.',
        '웹 결제 구매 후 14일 이내 환불을 지원합니다. Paddle을 통해 요청하거나 Nutree에 연락하세요. [Paddle 구매자 약관](https://www.paddle.com/legal/buyer-terms)을 확인하세요.',
        '이는 관련 법률이 포기를 허용하지 않는 소비자 권리를 포기하게 하지 않습니다.',
        `Paddle 거래를 찾는 데 도움이 필요하면 Nutree 계정 이메일, 거래 ID, 날짜, 금액과 함께 Facebook Messenger를 이용하거나 ${LEGAL_COMPANY.email}로 이메일을 보내세요.`,
      ],
    },
    {
      title: 'Google Play 인앱 환불',
      body: [
        'Google Play 결제 후 48시간 이내에는 결제한 계정으로 Google Play에서 환불을 요청할 수 있습니다. 이 요청은 Google이 검토하고 결정합니다. [Google Play에서 환불 요청하기](https://support.google.com/googleplay/answer/15574897)를 참고하세요.',
        'Google Play 구매 후 14일 이내 환불을 지원합니다. 48시간이 지나면 Nutree에 연락하세요. 저희는 각 요청을 검토하며 Google Play를 통해 환불할 수 있습니다.',
        'Google Play 구독을 해지하면 이후 갱신이 중단됩니다. 이미 청구된 금액은 환불되지 않습니다.',
        `Nutree에 연락하려면 Nutree 계정 이메일과 Google Play 영수증의 주문 번호를 함께 Facebook Messenger를 이용하거나 ${LEGAL_COMPANY.email}로 이메일을 보내세요.`,
      ],
    },
    {
      title: 'iOS 인앱 환불(Apple App Store)',
      body: [
        'App Store 구매 후 14일 이내 환불을 지원합니다. Apple App Store에서 처리된 구매의 경우 Apple이 자체 절차에 따라 환불을 결정합니다.',
        '[reportaproblem.apple.com](https://reportaproblem.apple.com)을 방문해 구매에 사용한 Apple ID로 로그인하고, Nutree 거래를 선택한 뒤 환불 요청을 제출하세요.',
        `App Store 결제 후 활성화나 이용 권한 누락에 도움이 필요하면 Nutree 계정 이메일과 Apple 영수증 또는 거래 ID를 함께 Facebook Messenger를 이용하거나 ${LEGAL_COMPANY.email}로 이메일을 보내세요.`,
      ],
    },
    {
      title: '계정 삭제와 해지의 차이',
      body: [
        'Apple, Google Play, Paddle 구독은 위의 절차에 따라 해당 채널에서 해지하세요. VietQR은 갱신되지 않으므로 해지할 갱신이 없습니다.',
        'Nutree 계정 삭제 = 공개된 삭제 페이지에서 설명하는 앱 내 계정 기능입니다. 본 정책은 데이터가 삭제되는 날짜를 약속하지 않습니다.',
        '이 둘은 별개의 행위입니다. 계정을 삭제해도 Apple, Google Play, Paddle 구독은 해지되지 않습니다.',
      ],
    },
    {
      title: '연락처와 불만 접수',
      body: [
        `해지 관련 도움: [Facebook Messenger](https://m.me/1019820571221637) 또는 ${LEGAL_COMPANY.email}.`,
        '공식적인 불만 접수나 이의 제기는 [불만 접수 정책](/ko/complaints)을 참고하세요.',
      ],
    },
  ],
};
