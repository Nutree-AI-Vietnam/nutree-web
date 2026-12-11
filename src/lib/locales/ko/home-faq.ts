import type { HOME_FAQ_CONTENT } from '../../home-faq-content';

// ko: translation of the English source. See docs/adding-a-language.md.
export const homeFaq: (typeof HOME_FAQ_CONTENT)['ja'] = {
    eyebrow: '자주 묻는 질문',
    title: 'AI 칼로리 스캐너는 일상에서 어떻게 작동할까요',
    subtitle: '음식 사진 스캔, 바코드 조회, 주간 칼로리 재조정, 웨어러블 연동에 대해 명확하게 답해 드려요.',
    allFaqLabel: '자주 묻는 질문 전체 보기',
    toolsHubLabel: 'TDEE·칼로리 계산기 살펴보기',
    items: [
      {
        question: 'Nutree의 AI 사진 칼로리 스캐너는 식사를 어떻게 추정하나요?',
        answer:
          '접시를 사진으로 찍으면 Nutree가 식사를 식재료별로 나누어 칼로리, 단백질, 탄수화물, 지방, 주요 미량영양소를 추정해요. 기록하기 전에 분량 배율을 미세 조정하거나 식재료를 하나하나 수정할 수 있어요.',
      },
      {
        question: '바코드나 영양성분표를 스캔하거나 음성·텍스트로 기록할 수 있나요?',
        answer:
          '네. 음식 사진 스캔 외에도 Nutree는 포장 식품 바코드를 읽고, 인쇄된 영양성분표를 판독하고, 자연스러운 음성이나 텍스트 설명을 받아들이며, 음식 데이터베이스 직접 검색도 지원해요.',
      },
      {
        question: '저녁 한 끼로 하루 목표 칼로리를 넘기면 어떻게 되나요?',
        answer:
          'Nutree는 하루하루를 탓하는 대신 주간 칼로리 예산을 관리해요. 단백질 목표는 그대로 두고 탄수화물과 지방을 남은 요일에 걸쳐 완만하게 재조정하며, 매주 월요일 점검 때 내 추세에 맞춰 목표를 조정해요.',
      },
      {
        question: 'Nutree는 다양한 나라의 요리와 Apple Health, Health Connect를 지원하나요?',
        answer:
          '네. Nutree는 16개 언어로 일상 집밥, 베트남 요리, 세계 각국의 요리를 인식하고, 걸음 수와 운동 활동을 Apple Health 및 Android Health Connect와 동기화해요.',
      },
    ],
  };
