import type { TDEE_COPY } from '../../tdee-content';

// ko: translation of the English source. See docs/adding-a-language.md.
export const tdee: (typeof TDEE_COPY)['ja'] = {
    metaTitle: 'TDEE 계산기: 하루 칼로리와 주간 칼로리 예산 | Nutree',
    metaDescription:
      '미플린-세인트 지어 공식으로 TDEE와 기초대사량을 계산하세요. 나이, 키, 체중, 활동량을 입력하면 하루 칼로리, 주간 예산, 단백질 양을 알려 드려요.',
    h1: 'TDEE 계산기',
    intro: '몇 가지 정보를 입력하면 TDEE(몸이 하루에 쓰는 에너지), 목표에 맞는 칼로리, 한 주 동안의 칼로리 예산을 추정해 드려요.',
    form: {
      legend: '내 정보',
      units: '단위',
      metric: 'kg, cm',
      imperial: 'lb, in',
      sex: '성별',
      male: '남성',
      female: '여성',
      age: '나이',
      years: '세',
      height: '키',
      weight: '체중',
      activity: '활동량',
      activityOptions: {
        light: { label: '좌식 생활 또는 가벼운 활동', hint: '사무직, 운동은 적은 편' },
        moderate: { label: '보통 활동', hint: '건설 현장 일, 또는 하루 1시간 정도 달리기' },
        vigorous: { label: '활발한 활동', hint: '기계 없이 하는 농사일, 또는 하루 2시간 정도 수영' },
      },
      goal: '목표',
      goalOptions: { cut: '체지방 감량', recomp: '유지 또는 리컴프', bulk: '근육 증가' },
      outOfRange: '이 계산기는 18~80세, 키 130~220cm, 체중 35~250kg을 대상으로 합니다.',
    },
    result: {
      title: '추정 결과',
      target: '목표에 맞는 하루 칼로리',
      perDay: 'kcal/일',
      weekly: '한 주 칼로리 예산',
      perWeek: 'kcal/주',
      tdee: 'TDEE',
      tdeeRange: (low, high) => `이 활동 구간에서는 약 ${low}~${high}kcal`,
      bmr: '기초대사량(BMR, 안정 시 에너지)',
      protein: '하루 단백질',
      proteinValue: (low, high) => `${low}~${high}g`,
      floorNote: '300kcal를 줄이면 기초대사량 또는 최저 기준보다 낮아지므로, 목표를 그 수준에 맞춰 두었어요.',
      estimateNote: '모두 추정치이며 10kcal 단위로 반올림했어요. 몇 주 동안 체중을 기록하며 조정하세요.',
    },
    how: {
      title: '계산 방법',
      paragraphs: [
        '기초대사량은 미플린-세인트 지어 공식으로 추정해요: 10 × 체중(kg) + 6.25 × 키(cm) − 5 × 나이에 남성은 5를 더하고 여성은 161을 빼요.',
        'TDEE는 기초대사량에 신체활동수준(PAL)을 곱한 값이에요. FAO/WHO/UNU 보고서는 성인을 1.40~1.69, 1.70~1.99, 2.00~2.40의 세 구간으로 나눠요. 이 계산기는 선택한 구간의 중간값을 쓰고 양 끝 값도 함께 보여 줘요.',
        '칼로리 목표는 Nutree 자체 규칙을 따라요: 체지방 감량은 300kcal 적게, 근육 증가는 300kcal 많게, 리컴프는 그대로예요. 기초대사량보다, 또는 여성 1,200kcal·남성 1,500kcal보다 낮아지지 않아요.',
        '단백질 범위는 국제스포츠영양학회(ISSN)가 운동하는 사람에게 제안하는 하루 체중 1kg당 1.4~2.0g이에요.',
        '주간 예산은 하루 목표에 7을 곱한 값이에요. 체중은 여러 날에 걸친 평균 에너지 균형을 따르므로, 많이 먹은 날은 남은 날들에서 메울 수 있어요. 이 재조정은 Nutree가 대신 해 줘요.',
      ],
    },
    limits: {
      title: '이 계산기로 알 수 없는 것',
      text: '결과는 참고용 정보이며 의학적 조언이 아니에요. 공식은 사람에 따라 오차가 있을 수 있어요. 임신 중이거나, 질환이 있거나, 섭식 장애를 겪은 적이 있거나, 체중에 영향을 주는 약을 복용 중이라면 의사와 상담하세요.',
    },
    sourcesTitle: '출처',
    cta: {
      title: '이 숫자 관리는 Nutree에 맡기세요',
      text: 'Nutree는 내 몸에 맞춰 목표를 정하고, 사진 한 장으로 식사를 기록하고, 계획대로 되지 않은 날에는 주간 예산을 재조정해요.',
      button: '내 플랜 만들기',
    },
  };
