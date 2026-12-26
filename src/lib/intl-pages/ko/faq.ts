import type { TranslationStrings } from '../../translations';

export const faq: TranslationStrings['faq'] = {
  pageTitle: '자주 묻는 질문',
  pageDescription:
    '식단 기록, 구독, 계정 삭제, 지원 언어, 고객 지원 연락 방법 등 Nutree에 관해 자주 묻는 질문의 답변을 확인하세요.',
  sections: [
    {
      title: '시작하기',
      items: [
        {
          question: 'Nutree AI는 무엇인가요?',
          answer:
            'Nutree는 탄단지를 기록하고, 식단을 계획하고, 하루 목표를 자동으로 조정하는 AI 영양 도우미입니다. 단순한 칼로리 계산 앱이 아니라, 목표를 이해하고 주간 예산을 조정해 실제 생활 속에서도 계획대로 갈 수 있게 도와줍니다.',
        },
        {
          question: '계정은 어떻게 만드나요?',
          answer:
            'Nutree 앱을 다운로드한 뒤 Google 또는 Apple 계정으로 로그인하세요. 이메일이나 비밀번호는 필요 없습니다.',
        },
        {
          question: 'Nutree는 어떤 언어를 지원하나요?',
          answer:
            'Nutree 앱은 영어, 베트남어, 스페인어, 프랑스어, 독일어, 일본어, 중국어 간체, 중국어 번체, 한국어, 태국어, 인도네시아어, 말레이어, 러시아어, 크메르어, 미얀마어, 아랍어의 16개 언어를 지원합니다. nutreeai.com의 주요 페이지도 같은 16개 언어로 제공되며, 블로그는 영어, 베트남어, 일본어로 제공됩니다.',
        },
      ],
    },
    {
      title: '식단 기록',
      items: [
        {
          question: '식사는 어떻게 기록하나요?',
          answer:
            '사진을 찍거나, 바코드를 스캔하거나, 식사를 글로 설명해서 기록할 수 있습니다. AI가 식재료를 나누고 탄단지를 자동으로 계산합니다.',
        },
        {
          question: 'AI 식사 스캔은 얼마나 정확한가요?',
          answer:
            'AI가 식재료를 하나하나 따로 분석해 높은 정확도를 목표로 합니다. 스캔한 뒤에는 언제든 결과를 검토하고 수정할 수 있습니다.',
        },
        {
          question: '스캔한 뒤에 식사를 수정할 수 있나요?',
          answer:
            '네. 기록한 식사를 탭해서 식재료를 수정하거나, 분량을 조정하거나, 빠진 항목을 추가할 수 있습니다.',
        },
        {
          question: 'AI가 음식을 인식하지 못하면 어떻게 하나요?',
          answer:
            '텍스트로 직접 식사를 설명해 입력하세요. AI는 앱이 지원하는 16개 언어로 된 대부분의 음식 설명을 처리합니다.',
        },
        {
          question: '식사를 몇 번까지 스캔할 수 있나요?',
          answer:
            '맞춤형 플랜에는 무제한 AI 스캔, 식사 추천, 모든 기능이 포함됩니다.',
        },
      ],
    },
    {
      title: '영양과 목표',
      items: [
        {
          question: '하루 목표는 어떻게 계산되나요?',
          answer:
            '하루 목표는 신체 정보, 활동 수준, 목표를 바탕으로 근거 기반 공식을 이용한 TDEE(하루 총 에너지 소비량)로 계산됩니다.',
        },
        {
          question: '주간 예산 기능은 무엇인가요?',
          answer:
            '똑같은 7일이 아니라 주간 칼로리 예산을 갖게 됩니다. 앞에서 덜 먹으면 이후의 하루 목표가 올라갈 수 있고, 더 먹으면 내려갈 수 있습니다. 다음 날 원래 하루 계획으로 초기화되지 않습니다. 단백질은 고정되고 탄수화물과 지방이 움직일 수 있습니다. 이는 주간 에너지 균형의 맥락을 참고한 Nutree의 제품 규칙이며, 임상적인 탄수화물 사이클링 프로토콜이 아닙니다.',
        },
        {
          question: '영양 목표를 조정할 수 있나요?',
          answer:
            '네. 설정 → 내 플랜에서 언제든 목표(감량, 증량, 리컴포지션)와 신체 정보를 업데이트할 수 있습니다.',
        },
        {
          question: '하루 일정이 바뀌면 Nutree는 어떻게 조정하나요?',
          answer:
            '자동으로 조정합니다. 남거나 초과한 칼로리는 하루 변동 한도 안에서 이번 주에 남은 날들에 나뉩니다. 원래 하루 계획은 기준선일 뿐, 다음 날 초기화되는 것이 아닙니다.',
        },
      ],
    },
    {
      title: '식사 추천',
      items: [
        {
          question: 'AI 식사 추천은 어떻게 작동하나요?',
          answer:
            '남은 하루 탄단지, 선호하는 조리 시간, 가지고 있는 식재료를 바탕으로 추천이 생성됩니다. 각 추천에는 분량과 단계별 레시피가 포함됩니다.',
        },
        {
          question: '내 언어로 추천을 받을 수 있나요?',
          answer:
            '네. 메뉴 이름, 설명, 레시피는 선택한 앱 언어로 생성됩니다.',
        },
        {
          question: '조리 시간이나 식재료로 거를 수 있나요?',
          answer:
            '네. 추천을 생성하기 전에 가능한 조리 시간을 설정하고 가지고 있는 식재료를 입력하세요.',
        },
      ],
    },
    {
      title: '구독과 가격',
      items: [
        {
          question: 'Nutree에 무료 플랜이 있나요?',
          answer:
            '아니요. Nutree에는 무료 플랜이 없습니다. Nutree는 맞춤형 Premium 플랜으로 이용할 수 있습니다. 가격과 결제 조건은 구독하기 전에 표시됩니다.',
        },
        {
          question: '맞춤형 플랜에는 무엇이 포함되나요?',
          answer:
            '플랜에는 무제한 AI 스캔, 식사 추천, 그리고 목표에 맞춘 Nutree의 모든 기능이 포함됩니다.',
        },
        {
          question: '구독은 어떻게 해지하나요?',
          answer:
            'iOS: 설정 → Apple ID → 구독 → Nutree → 구독 취소. 앱을 삭제해도 결제는 해지되지 않습니다. Android: Google Play → 프로필 → 결제 및 정기 결제 → 정기 결제 → Nutree → 취소. Paddle 웹 결제: Paddle 거래 이메일에 있는 "Manage subscription" 링크를 이용하거나 paddle.net을 방문하세요. VietQR은 1회성 송금이라 해지할 갱신이 없습니다.',
        },
        {
          question: 'Premium 요금은 언제 청구되나요?',
          answer:
            '이용 중인 채널에서 구매를 확인한 후에만 청구됩니다. Apple, Google Play, Paddle, VietQR 결제 화면은 각각 확인 전에 금액을 보여 줍니다. 이 페이지는 그 가격을 게시하지 않습니다. VietQR은 1회성 송금이며 자동으로 갱신되지 않습니다.',
        },
        {
          question: '환불은 어떻게 요청하나요?',
          answer:
            'Nutree는 구매 후 14일 이내 환불을 지원합니다. 대상은 VietQR 및 웹 구매, Google Play, App Store입니다. App Store 구매의 경우 Apple이 reportaproblem.apple.com에서 자체 절차에 따라 환불을 결정합니다. Google Play는 Google Play에서 환불을 요청하세요. 결제 후 48시간 이내 요청은 Google이 검토합니다. 48시간이 지나면 Nutree에 연락하세요. Google Play 구독을 해지하면 이후 갱신은 중단되지만, 그것만으로 이미 결제된 금액이 환불되지는 않습니다. Paddle은 웹 결제의 판매 대행사이며 구매자 약관은 https://www.paddle.com/legal/buyer-terms 에 있습니다. 그 안내는 법률이 포기를 허용하지 않는 소비자 권리를 포기하게 하지 않습니다. VietQR은 자동 갱신되지 않습니다. 도움: https://m.me/1019820571221637 또는 support@nutreeai.com. 게시된 절차: nutreeai.com/ko/cancellation.',
        },
        {
          question: '새 기기에서 구매를 복원하려면 어떻게 하나요?',
          answer:
            'Apple 또는 Google Play 구독은 같은 스토어 계정으로 로그인하면 Nutree 앱에서 복원할 수 있습니다. 이 답변은 Paddle 웹 결제나 VietQR 송금이 자동으로 복원된다고 말하지 않습니다. 이용 권한이 보이지 않는다면 https://m.me/1019820571221637 또는 support@nutreeai.com으로 연락하세요.',
        },
      ],
    },
    {
      title: '개인정보와 데이터',
      items: [
        {
          question: '내 식단 데이터는 비공개로 유지되나요?',
          answer:
            '네. 데이터는 저희 클라우드 서버에 안전하게 저장됩니다. Nutree는 개인정보를 판매하지 않습니다. 데이터는 개인정보 처리방침에 나온 대로 Nutree 운영에 필요한 서비스 제공자와만 공유됩니다: https://nutreeai.com/ko/privacy.',
        },
        {
          question: '식사 사진을 저장하나요?',
          answer:
            '식사 사진은 식단 기록과 재분석을 위해 저장됩니다. 계정이 삭제될 때 이 웹사이트가 하는 일과 하지 않는 일은 nutreeai.com/ko/delete-account 에서 설명합니다.',
        },
        {
          question: '계정은 어떻게 삭제하나요?',
          answer:
            'Nutree 앱에서 설정 → 계정 관리 → 계정 삭제를 여세요. 계정을 삭제해도 App Store, Google Play 또는 기타 스토어 구독은 해지되지 않습니다. 이 웹사이트는 계정을 대신 삭제해 주지 않으며 삭제 날짜를 알려 주지 않습니다. 절차: nutreeai.com/ko/delete-account.',
        },
      ],
    },
    {
      title: '문제 해결',
      items: [
        {
          question: '식사 스캔이 작동하지 않아요. 어떻게 해야 하나요?',
          answer:
            '조명이 충분한지 확인하고, 휴대폰을 흔들리지 않게 잡고, 접시 전체가 화면에 들어오게 하세요. 그래도 안 되면 텍스트로 직접 입력해 보세요.',
        },
        {
          question: '하루 목표가 이상한 것 같아요.',
          answer:
            '설정 → 내 플랜에서 신체 정보와 목표를 확인하세요. 변경하면 목표가 자동으로 업데이트됩니다.',
        },
        {
          question: '고객 지원에는 어떻게 연락하나요?',
          answer:
            'support@nutreeai.com 으로 이메일을 보내거나, Facebook Messenger로 메시지를 보내거나, TikTok @nutree.ai 를 팔로우하세요.',
        },
      ],
    },
  ],
};
