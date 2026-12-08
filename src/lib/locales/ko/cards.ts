import type { CalculatorCard } from '../../calculators/types';
import type { CalculatorTool } from '../../calculator-tools';

// ko: translation of the English source. See docs/adding-a-language.md.
export const cards: Record<CalculatorTool, CalculatorCard['ja']> = {
  'bmi': {
      name: "BMI 계산기",
      summary:
        "키와 체중으로 체질량지수(BMI)를 계산하고 WHO 성인 기준 분류를 확인하세요.",
    },
  'bmr': {
      name: '기초대사량(BMR) 계산기',
      summary: '몸이 쉬는 동안 쓰는 에너지를 미플린-세인트 지어 공식, 개정 해리스-베네딕트 공식, 카치-맥아들 공식 세 가지로 나란히 비교해 보세요.',
    },
  'body-fat': {
      name: '체지방률 계산기',
      summary: '목둘레, 허리둘레, 키를 재서 미 해군 둘레 측정법으로 체지방률을 추정합니다.',
    },
  'calorie-deficit': {
      name: '칼로리 적자 계산기',
      summary: '감량 속도를 고르면 유지 칼로리, 하루 칼로리 적자, 그에 따른 하루 목표 칼로리를 알 수 있어요.',
    },
  'calories-burned': {
      name: '소모 칼로리 계산기',
      summary:
        '체중을 입력하고 활동과 시간(분)을 고르면, 해당 활동의 MET 값으로 계산한 운동 1회와 1시간당 소모 칼로리를 알 수 있어요.',
    },
  'heart-rate-zones': {
      name: '심박수 구간 계산기',
      summary:
        '나이를 입력하면 추정 최대 심박수와 중강도·고강도 목표 범위를 보여 주고, 안정 시 심박수를 알면 여유 심박수 방식의 결과도 함께 보여 줍니다.',
    },
  'ideal-weight': {
      name: '건강 체중 범위 계산기',
      summary: '내 키에서 WHO 정상 BMI 범위에 해당하는 체중 범위를, 고전적인 이상 체중 공식 네 가지(역사적 추정치)와 함께 보여 줍니다.',
    },
  'macro': {
      name: '탄단지(매크로) 계산기',
      summary: '하루 칼로리를 목표에 맞게 단백질, 탄수화물, 지방 그램 수로 나누고 각각을 성인 권장 범위와 비교해 보세요.',
    },
  'protein': {
      name: "단백질 계산기",
      summary:
        "출처가 있는 체중 1kg당 그램 값을 바탕으로, 내 체중과 그룹에 맞는 하루 단백질 범위를 확인하세요.",
    },
  'sleep': {
      name: '수면 계산기',
      summary:
        '연령대를 고르고 기상 시각이나 취침 시각을 입력하면 권장 수면 시간에 맞는 시각을 보여 주며, 성인은 90분 수면 주기로도 볼 수 있어요.',
    },
  'tdee': {
      name: 'TDEE 계산기',
      summary: '미플린-세인트 지어 공식으로 하루에 소모하는 칼로리와 하루 목표 칼로리를 추정합니다.',
    },
  'waist-to-height': {
      name: '허리둘레-키 비율 계산기',
      summary: '허리둘레를 키로 나눠 비율과 NICE 구간을 확인하고, 허리둘레를 키의 절반 미만으로 유지하라는 기준도 함께 보여 줍니다.',
    },
  'water-intake': {
      name: '물 섭취량 계산기',
      summary: 'EFSA와 미국 국립학술원이 제시한 하루 충분 섭취량(총수분)을 나란히 리터와 컵 수로 확인하세요.',
    },
  micronutrients: {
      name: '미량영양소 계산기',
      summary: '나이와 성별에 따른 하루 철분, 식이섬유, 칼륨과 나트륨·첨가당 상한, 그리고 다른 비타민과 무기질을 확인하세요',
    },
};
