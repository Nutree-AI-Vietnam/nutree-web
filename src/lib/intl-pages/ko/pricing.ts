import type { LegalPageContent } from '../../legal-content';
import { LEGAL_COMPANY } from '../../legal-company';

export const pricing: LegalPageContent = {
  title: '가격 정책',
  description:
    'Nutree 구독 가격이 어떻게 고지되고 확인되는지 설명합니다. 정확한 금액은 결제하기 전에 앱에서 표시됩니다.',
  toc: '목차',
  backHome: '홈으로 돌아가기',
  home: '홈',
  copyright: 'Nutree. All rights reserved.',
  links: { privacy: '개인정보 처리방침', terms: '서비스 이용약관' },
  effectiveDate: LEGAL_COMPANY.effectiveDate,
  updatedDate: '28/11/2026',
  version: '1.1',
  sections: [
    {
      title: '본 정책에 관하여',
      body: [
        `문서 번호 03/2026/CSG-NT. 본 가격 정책은 ${LEGAL_COMPANY.legalNameEn}(상호: ${LEGAL_COMPANY.tradeName})가 베트남에서 제공하는 Nutree 디지털 구독 플랜에 적용됩니다.`,
        `사업자 등록 번호: ${LEGAL_COMPANY.taxId}. 등록 주소: ${LEGAL_COMPANY.addressEn}. 웹사이트: ${LEGAL_COMPANY.websiteDisplay}. 지원: ${LEGAL_COMPANY.email}.`,
        '본 정책은 베트남의 가격, 소비자 보호, 전자상거래 규정을 참고하여 작성되었습니다.',
        '구매는 Apple 인앱 결제, Google Play 인앱 결제, Paddle 웹 결제 또는 1회성 VietQR 계좌 이체를 통해 완료됩니다.',
      ],
    },
    {
      title: '가격이 제공되는 곳',
      body: [
        '본 정책 페이지는 가격을 정하지 않습니다. 이 웹사이트의 베트남어 VietQR 결제 화면은 송금하기 전에 해당 화면에 연간 금액을 표시합니다. Apple은 Apple 확인 시트에, Google Play는 Google Play에, Paddle은 Paddle 결제 화면에 금액을 표시합니다. 이용 중인 화면에서 확인한 금액이 해당 구매의 금액입니다.',
      ],
    },
    {
      title: '플랜 유형',
      body: [
        'Apple, Google Play, Paddle은 자동 갱신 플랜을 제공할 수 있습니다. 플랜 이름, 기간, 가격은 확인하기 전에 해당 채널에 표시됩니다. 본 페이지는 그 가격을 나열하지 않습니다.',
        '웹사이트 VietQR 결제는 하나의 플랜, 즉 1회성 연간 송금만 제공합니다. 월간 VietQR 플랜은 제공하지 않습니다. VietQR은 자동으로 갱신되지 않습니다. 갱신 플랜을 해지하는 방법: [해지 및 환불](/ko/cancellation).',
      ],
    },
    {
      title: '구매 후 받게 되는 것',
      body: [
        '결제가 확인되면 거래 당시 구매 화면에 설명된 유료 기능이 계정에서 활성화됩니다. 예를 들어 맞춤형 영양 계획, 식단 기록 및 분석 도구, 진행 상황 추적, 그 밖에 저희가 공개하는 Nutree 기능이 포함됩니다.',
        '정확한 기능 목록은 확인하기 전에 표시됩니다. 저희는 시간이 지나면서 기능을 개선하거나 대체할 수 있으나, 안전, 법률, 플랫폼 규정 또는 정당한 기술적 사유로 변경이 필요한 경우를 제외하고는 이미 결제한 기간 동안 핵심 유료 이용 권한을 없애지 않습니다. 이용자에게 중대한 영향을 주는 변경은 알려 드립니다.',
      ],
    },
    {
      title: '표시 가격과 최종 청구',
      body: [
        '각 채널은 확인하기 전에 금액을 표시합니다. Apple 인앱 결제는 Apple이, Google Play 구매는 Google Play가, Paddle 결제 화면에서는 Paddle이 표시하며, VietQR은 1회성 송금 금액으로 표시됩니다.',
        '해당 채널에서 확인한 금액이 그 구매의 금액입니다. 본 페이지는 가격을 게시하지 않습니다. 세금이나 통화 표시는 해당 채널을 따릅니다.',
      ],
    },
    {
      title: '프로모션 코드, 추천, 특별 혜택',
      body: [
        'Nutree는 구매 전에 프로모션 코드나 추천 코드를 허용하거나, 기간 한정 혜택 또는 가격 실험을 진행할 수 있습니다.',
        '각 프로그램에는 고유한 자격 요건, 기간, 대상, 사용 한도, 할인이 있습니다. 혜택은 현금으로 교환할 수 없고, 별도로 안내하지 않는 한 중복 적용되지 않으며, 만료되었거나 자격이 없거나 이미 사용되었거나 남용된 경우 거절될 수 있습니다.',
        '혜택으로 결제 금액이 바뀌더라도, 그 금액은 결제하기 전에 확인하는 채널(Apple, Google Play, Paddle 또는 VietQR 화면)에 그대로 표시됩니다.',
      ],
    },
    {
      title: '자동 갱신과 가격 변경',
      body: [
        'Apple, Google Play, Paddle 구매는 해당 채널에서 해지할 때까지 갱신될 수 있습니다. 다음 청구 금액은 해당 채널이 표시하는 금액입니다. VietQR은 자동으로 갱신되지 않습니다. 본 페이지는 갱신 가격을 정하지 않습니다.',
        '저희는 향후 결제 주기의 가격을 조정할 수 있습니다. 플랫폼이 요구하는 경우 이를 알려 드리며, 새 가격에 동의해야 할 수 있습니다. 이미 결제한 주기에 대해서는 추가 요금을 청구하지 않습니다.',
        '어느 시점에 표시된 가격이 절대 바뀌지 않는다는 약속은 아닙니다. 프로모션 가격은 해당 혜택에 대해 공개된 조건에 따라서만 적용됩니다.',
      ],
    },
    {
      title: '가격이 잘못된 것 같다면',
      body: [
        'Nutree 화면과 Apple, Google Play, Paddle 또는 VietQR 화면의 확인 금액이 다르다면, 확인하기 전에 해당 채널의 금액을 확인하세요.',
        `완료된 청구가 잘못된 것 같다면 해당 채널의 영수증과 함께 [Facebook Messenger](https://m.me/1019820571221637) 또는 ${LEGAL_COMPANY.email}로 연락하세요. [결제](/ko/payment) 및 [해지 및 환불](/ko/cancellation)을 참고하세요.`,
      ],
    },
    {
      title: '연락처',
      body: [
        `본 가격 정책에 관한 문의: ${LEGAL_COMPANY.legalNameEn}; 이메일 ${LEGAL_COMPANY.email}; 웹사이트 ${LEGAL_COMPANY.websiteDisplay}.`,
        '관련 정책: [결제 정책](/ko/payment) · [해지 및 환불](/ko/cancellation) · [불만 접수](/ko/complaints).',
      ],
    },
    {
      title: '시행 및 개정',
      body: [
        `본 정책은 ${LEGAL_COMPANY.tradeName}가 제공하는 Nutree 제품에 대해 ${LEGAL_COMPANY.effectiveDate}부터 시행되며, 버전은 ${LEGAL_COMPANY.version}입니다.`,
        '저희는 본 정책을 공식 웹사이트 및/또는 앱에 게시합니다. 중대한 변경이 있는 경우, 법률상 즉시 시행이 요구되지 않는 한 시행일을 갱신하고 변경이 적용되기 전에 적절한 방법으로 알려 드립니다.',
        '가격 표시 방식이나 결제 조건이 중대하게 바뀌면 필요에 따라 본 정책과 앱 내 구매 화면을 업데이트합니다.',
      ],
    },
  ],
};
