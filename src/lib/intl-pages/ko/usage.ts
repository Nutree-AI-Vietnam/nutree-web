import type { LegalPageContent } from '../../legal-content';
import { LEGAL_COMPANY } from '../../legal-company';

export const usage: LegalPageContent = {
  title: '이용 정책',
  description:
    'Nutree 웹사이트 결제에 대해 이 페이지가 안내하는 내용입니다. 이 페이지는 웹사이트가 활성화 이메일이나 딥링크를 보낸다고 하지 않습니다.',
  toc: '목차',
  backHome: '홈으로 돌아가기',
  home: '홈',
  copyright: 'Nutree. All rights reserved.',
  links: { privacy: '개인정보 처리방침', terms: '서비스 이용약관' },
  effectiveDate: '27/08/2026',
  updatedDate: '28/11/2026',
  version: '1.1',
  sections: [
    {
      title: '적용 범위',
      body: [
        `본 이용 정책은 Nutree 웹사이트(${LEGAL_COMPANY.websiteDisplay})에 관한 것입니다. 제공자: ${LEGAL_COMPANY.legalNameEn}. 공개된 회사 이메일: ${LEGAL_COMPANY.email}.`,
        '베트남어 구매 페이지에는 1회성 연간 VietQR 송금이 표시될 수 있습니다. 영어 구매 페이지에는 해당 VietQR 결제가 표시되지 않습니다. Apple 인앱 결제, Google Play 인앱 결제, Paddle 웹 결제는 [결제 정책](/ko/payment)에 설명되어 있습니다. 본 페이지는 이 세 가지 채널이 웹사이트 딥링크를 사용한다고 하지 않습니다.',
        '본 페이지는 웹사이트가 활성화 이메일이나 딥링크를 보낸다고 하지 않습니다.',
      ],
    },
    {
      title: '1단계 — 웹사이트에서 플랜 선택',
      body: [
        '베트남어 구매 페이지에서 VietQR은 하나의 플랜, 즉 1회성 연간 송금에 대해서만 제공됩니다. 본 페이지는 해당 결제에서 월간 플랜이 제공된다고 하지 않습니다.',
        '이용 중인 화면에 표시된 금액이 그 화면의 금액입니다. 본 페이지는 별도의 가격을 게시하지 않습니다.',
      ],
      images: [
        {
          src: '/images/vi/dashboard.webp',
          alt: 'Nutree 앱 미리보기',
          caption: 'Nutree 앱 예시 화면.',
        },
      ],
    },
    {
      title: '2단계 — 결제 완료',
      body: [
        '화면의 결제 안내를 따르세요(예: VietQR을 이용해 표시된 정확한 금액을 계좌 이체).',
        '정확한 금액을 송금하고 결제 영수증 / 거래 참조 번호를 보관하세요.',
        `결제 과정에서 영수증을 보내라는 안내가 있으면, 송금 내용이나 주문 참조 번호와 함께 [Facebook Messenger](https://m.me/1019820571221637) 또는 ${LEGAL_COMPANY.email}로 보내 주세요.`,
      ],
      images: [
        {
          src: '/pay/mbbank-vietqr.png',
          alt: 'Nutree의 VietQR 계좌 이체 결제 화면 예시',
          caption: '예시: VietQR을 스캔하거나 계좌 정보를 복사한 뒤 정확한 금액을 송금합니다.',
        },
      ],
    },
    {
      title: '3단계 — 이메일과 링크',
      body: [
        '본 페이지는 웹사이트 결제 후 활성화 이메일이나 딥링크가 발송된다고 하지 않습니다.',
        '구매에 관한 메시지를 받으면 링크를 열기 전에 보낸 사람을 확인하세요. Nutree는 이메일이나 채팅으로 은행 비밀번호를 요구하지 않습니다.',
        `도움이 필요하면 결제 증빙과 사용한 이메일 주소를 함께 [Facebook Messenger](https://m.me/1019820571221637) 또는 ${LEGAL_COMPANY.email}로 연락하세요.`,
      ],
    },
    {
      title: '4단계 — 앱 이용',
      body: [
        '본 페이지는 기기별 활성화 절차를 안내하지 않습니다.',
        'Apple 인앱 결제, Google Play 인앱 결제, Paddle 웹 결제는 [결제 정책](/ko/payment)을 따릅니다. 이들은 베트남어 VietQR 화면을 사용하지 않습니다.',
        '아직 Nutree가 없다면 기기에 맞는 스토어에서 설치하세요.',
      ],
      images: [
        {
          src: '/images/vi/meal-scanning.webp',
          alt: 'Nutree 식사 스캔',
          caption: 'Nutree 앱의 식사 스캔 예시 화면.',
        },
      ],
    },
    {
      title: '계정 일치와 보안',
      body: [
        '화면에서 로그인을 요청하면 그 화면이 요구하는 이메일을 사용하세요.',
        '구매에 관한 링크를 받으면 다른 사람과 공유하지 마세요. 본 페이지는 링크의 유효 기간을 밝히지 않습니다.',
        'Nutree는 이메일이나 채팅으로 은행 비밀번호를 요구하지 않습니다.',
      ],
    },
    {
      title: '문제 해결',
      body: [
        `웹사이트에서 이메일이 오지 않는 경우: 본 페이지는 웹사이트가 이메일을 보낸다고 하지 않습니다. 도움이 필요하면 결제 증빙과 함께 [Facebook Messenger](https://m.me/1019820571221637) 또는 ${LEGAL_COMPANY.email}로 연락하세요.`,
        `유료 이용 권한이 반영되지 않았다면 영수증과 함께 같은 Messenger 링크 또는 ${LEGAL_COMPANY.email}로 연락하세요.`,
      ],
    },
    {
      title: '관련 정책',
      body: [
        '함께 보기: [결제 정책](/ko/payment) · [가격 정책](/ko/pricing) · [해지 및 환불](/ko/cancellation) · [불만 접수 및 지원](/ko/complaints) · [서비스 이용약관](/ko/terms).',
      ],
    },
  ],
};
