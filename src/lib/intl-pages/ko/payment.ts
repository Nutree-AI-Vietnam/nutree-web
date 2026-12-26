import type { LegalPageContent } from '../../legal-content';
import { LEGAL_COMPANY } from '../../legal-company';

export const payment: LegalPageContent = {
  title: '결제 정책',
  description:
    'Apple, Google Play, Paddle, 1회성 VietQR에서 Nutree 구매가 어떻게 이루어지는지, 그리고 이 웹사이트가 복원하지 않는 것을 안내합니다.',
  toc: '목차',
  backHome: '홈으로 돌아가기',
  home: '홈',
  copyright: 'Nutree. All rights reserved.',
  links: { privacy: '개인정보 처리방침', terms: '서비스 이용약관' },
  effectiveDate: LEGAL_COMPANY.effectiveDate,
  updatedDate: '26/12/2026',
  version: '1.1',
  sections: [
    {
      title: '적용 범위',
      body: [
        `Nutree는 Apple 인앱 결제, Google Play 인앱 결제, Paddle 웹 결제, 1회성 VietQR 계좌 이체를 통해 제공됩니다. 제공자: ${LEGAL_COMPANY.legalNameEn}. 주소: ${LEGAL_COMPANY.addressEn}.`,
      ],
    },
    {
      title: '결제 수단',
      body: [
        'Apple 인앱 결제: Apple 계정에 등록된 결제 수단으로 결제합니다. Apple은 확인하기 전에 금액을 표시합니다. 구매 후 14일 이내 환불을 지원합니다. Apple이 자체 절차에 따라 환불을 결정합니다.',
        'Google Play 인앱 결제: Google Play 계정에 등록된 결제 수단으로 결제합니다. Google Play는 확인하기 전에 금액을 표시합니다. 구매 후 14일 이내 환불을 지원합니다.',
        'Paddle 웹 결제: Paddle은 판매 대행사이며 결제 화면에서 금액을 표시합니다. 웹 결제 구매 후 14일 이내 환불을 지원합니다. [Paddle 구매자 약관](https://www.paddle.com/legal/buyer-terms) 및 [취소 및 환불 정책](/ko/cancellation)을 확인하세요. 이는 관련 법률이 포기를 허용하지 않는 소비자 권리를 포기하게 하지 않습니다.',
        'VietQR: 결제 화면에 표시된 1회성 금액을 송금합니다. 자동으로 갱신되지 않습니다. VietQR 구매 후 14일 이내 환불을 지원합니다.',
        `${LEGAL_COMPANY.tradeName}는 이 웹사이트에 전체 카드 번호를 저장하지 않습니다.`,
      ],
    },
    {
      title: '결제 절차',
      body: [
        '이용 중인 채널을 선택하세요. Apple, Google Play, Paddle, VietQR 화면은 각각 확인하기 전에 금액을 표시합니다. 본 페이지는 그 금액을 게시하지 않습니다.',
        'Apple은 Face ID, Touch ID 또는 비밀번호를 요청할 수 있습니다. 해당 채널에서 확인한 금액이 그 거래의 금액입니다.',
        '거래가 성공적으로 확인되면 이용 권한이 활성화됩니다.',
      ],
    },
    {
      title: '활성화와 복원',
      body: [
        '완료된 구매가 해당 거래의 이용 권한입니다. 본 페이지는 웹사이트의 복원 기능을 설명하지 않으며, Paddle 웹 결제나 VietQR 송금이 자동으로 복원된다고 하지 않습니다.',
        `이용 권한이 반영되지 않았다면 네트워크와 결제한 채널의 상태를 확인한 뒤, 영수증과 함께 [Facebook Messenger](https://m.me/1019820571221637) 또는 ${LEGAL_COMPANY.email}로 연락하세요.`,
      ],
    },
    {
      title: '자동 갱신과 해지',
      body: [
        'Apple과 Google Play 플랜은 해당 스토어에서 해지할 때까지 갱신됩니다. Paddle 웹 결제는 Paddle을 통해 해지할 때까지 갱신됩니다. VietQR은 자동으로 갱신되지 않습니다.',
        '앱이나 Nutree 계정을 삭제해도 Apple, Google Play, Paddle 구독은 해지되지 않습니다.',
      ],
    },
    {
      title: '실패, 중복 또는 알 수 없는 청구',
      body: [
        '결제가 실패하면 이용한 채널(Apple, Google Play 또는 Paddle)의 안내를 따르세요. VietQR 송금은 1회성이며, 완료되지 않으면 결제 화면에 금액이 다시 표시될 수 있습니다. 본 페이지는 재시도 기한을 추가하지 않습니다.',
        `중복되거나 알 수 없는 청구는 요금을 청구한 채널의 내역을 확인하세요. Apple 구매라면 다른 사람이 관리하는 경우 Apple 계정과 가족 공유도 확인하세요. 그런 다음 영수증과 함께 [Facebook Messenger](https://m.me/1019820571221637) 또는 ${LEGAL_COMPANY.email}로 연락하세요. 전체 카드 번호는 보내지 마세요.`,
      ],
    },
    {
      title: '연락처',
      body: [
        `결제 관련 도움: [Facebook Messenger](https://m.me/1019820571221637) 또는 ${LEGAL_COMPANY.email}. [해지 및 환불 정책](/ko/cancellation)도 참고하세요.`,
      ],
    },
  ],
};
