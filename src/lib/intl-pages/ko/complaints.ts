import type { LegalPageContent } from '../../legal-content';
import { LEGAL_COMPANY } from '../../legal-company';

export const complaints: LegalPageContent = {
  title: '불만 접수 및 지원',
  description:
    'Nutree가 계정, 결제, 데이터에 관한 의견, 지원 요청, 불만을 접수하고 해결하는 방법을 안내합니다.',
  toc: '목차',
  backHome: '홈으로 돌아가기',
  home: '홈',
  copyright: 'Nutree. All rights reserved.',
  links: { privacy: '개인정보 처리방침', terms: '서비스 이용약관' },
  tableHeaders: ['단계', '절차', '본 페이지에 명시된 기간'],
  effectiveDate: LEGAL_COMPANY.effectiveDate,
  updatedDate: '28/11/2026',
  version: '1.1',
  sections: [
    {
      title: '적용 범위와 원칙',
      body: [
        `Nutree 계정, 기능, 가격, 결제, 갱신, 해지, 데이터, 서비스 품질에 관한 지원 및 불만에 적용됩니다. 제공자: ${LEGAL_COMPANY.legalNameEn}. 주소: ${LEGAL_COMPANY.addressEn}.`,
        '접수에는 비용이 들지 않습니다. 저희는 성실하게 대응하고, 보낸 사람의 정보를 보호하며, 비밀번호, OTP, CVV 또는 전체 결제 카드 번호를 요구하지 않습니다.',
      ],
    },
    {
      title: '접수 채널',
      body: [
        `공개된 회사 이메일: ${LEGAL_COMPANY.email}.`,
        `결제 및 이용 권한 관련 도움은 결제 정책과 같은 연락처를 이용합니다: [Facebook Messenger](https://m.me/1019820571221637) 또는 ${LEGAL_COMPANY.email}.`,
        '이용 가능한 경우 앱 내 지원/의견 보내기.',
        `우편: ${LEGAL_COMPANY.legalNameEn}, ${LEGAL_COMPANY.addressEn}.`,
        `웹사이트: ${LEGAL_COMPANY.websiteDisplay}.`,
        '본 페이지는 이 연락처들의 우선순위를 정하거나 답변 기한을 게시하지 않습니다.',
      ],
    },
    {
      title: '제공할 정보',
      body: [
        '이름/계정과 등록된 이메일.',
        '무슨 일이 언제 있었는지, 어떤 기능이나 플랜에 관한 것인지.',
        '결제에 관한 불만이라면 요금을 청구한 채널(Apple, Google Play, Paddle 또는 VietQR 송금)의 영수증. 불필요한 정보는 가려도 됩니다.',
        '스크린샷, 앱 버전, 기기, 이미 시도해 본 방법.',
        '원하는 결과. 비밀번호, OTP, 전체 카드 번호는 절대 보내지 마세요.',
      ],
    },
    {
      title: '처리 절차',
      body: [
        '본 페이지는 영업일 기준 3일, 7일, 15일의 처리 약속을 게시하지 않습니다. 이를 대신하는 기한도 여기에 명시하지 않습니다.',
      ],
      table: [
        ['1', '접수 및 분류', '본 페이지에 게시된 기한 없음'],
        ['2', '확인', '본 페이지에 게시된 기한 없음'],
        ['3', '해결 방안 제시', '본 페이지에 게시된 기한 없음'],
        ['4', '복잡한 사안', '본 페이지에 게시된 기한 없음'],
        ['5', '결과 / 재검토', '본 페이지에 게시된 기한 없음'],
      ],
    },
    {
      title: '처리 결과와 이의 제기',
      body: [
        '처리 결과에는 안내, 버그 수정, 이용 권한 관련 도움 또는 서면 답변이 포함될 수 있습니다. App Store 환불 요청은 Apple이 검토합니다. 결제 후 48시간 이내에 한 환불 요청은 Google Play가 검토합니다. 그 이후에는 Nutree가 검토합니다. Nutree는 Paddle에 대해 자체 환불 약속을 게시하지 않으며, Paddle 구매자 약관을 참고하세요. 본 페이지는 VietQR에 대해 Nutree의 환불 약속을 추가하지 않습니다.',
        '새로운 증거와 함께 재검토를 요청할 수 있습니다. 베트남 법률에 따라 소비자 보호 당국이나 법원에 문의할 수도 있습니다. 포기할 수 없는 소비자 권리는 본 정책에 의해 제한되지 않습니다.',
      ],
    },
  ],
};
