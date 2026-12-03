import type { BodyFatCopy } from './types';

export const BODY_FAT_EN: BodyFatCopy = {
  metaTitle: 'Body fat calculator: US Navy method estimate | Nutree',
  metaDescription:
    'Estimate body fat from height, neck and waist (and hip for women) with the US Navy circumference method, with how to measure and the error to expect.',
  h1: 'Body fat calculator',
  intro:
    'Enter your height, neck and waist (and hip for women) to get an estimate of body fat with the US Navy circumference method. It is an estimate with an error of several percentage points, not a measurement.',
  form: {
    legend: 'Your measurements',
    neck: 'Neck',
    waist: 'Waist',
    hip: 'Hip',
    optional: 'optional',
    measureTitle: 'How to measure',
    measure: {
      height: 'Height: stand upright without shoes.',
      neck: 'Neck: measure just below the larynx (Adam’s apple), with the tape flat against the skin.',
      waist: 'Waist: measure at the narrowest part of the torso, with the tape level and flat against the skin.',
      waistMale: 'Waist: measure level with the navel, with the tape horizontal and flat against the skin.',
      hip: 'Hip: measure around the widest part of the buttocks, with the tape level.',
    },
    outOfRange:
      'Please check the measurements. The tool accepts a height of 120–230 cm (47–91 in), a neck of 20–70 cm (8–28 in), a waist of 40–250 cm (16–98 in) and a hip of 50–250 cm (20–98 in).',
    failures: {
      'waist-not-above-neck': 'The waist (plus the hip, for women) has to be larger than the neck. Please check these measurements.',
      implausible: 'These measurements give a value the method cannot express. Please check them.',
    },
  },
  result: {
    title: 'Your result',
    bodyFat: 'Estimated body fat',
    percent: '%',
    fatMass: 'Estimated fat mass',
    leanMass: 'Estimated lean mass',
    estimateNote:
      'This is an estimate. The method’s standard error is reported as 3 to 4 percentage points of body fat, so a measured value can be several points higher or lower. A DEXA scan or a similar measurement gives a measured value.',
  },
  how: {
    title: 'How it is calculated',
    paragraphs: [
      'The US Navy method estimates body density from circumferences and height, then converts density to body fat with the Siri equation: body fat % = 495 ÷ density − 450. The equations are by Hodgdon and Beckett (Naval Health Research Center, 1984), who developed them on a sample of sailors.',
      'With lengths in centimetres and logarithms to base 10, density for men is 1.0324 − 0.19077 × log10(waist − neck) + 0.15456 × log10(height). For women it is 1.29579 − 0.35004 × log10(waist + hip − neck) + 0.22100 × log10(height).',
      'For example, a man 178 cm tall with a 38 cm neck and an 86 cm waist has waist − neck = 48 cm. His density is 1.0324 − 0.19077 × 1.6812 + 0.15456 × 2.2504 = 1.0595, so body fat is 495 ÷ 1.0595 − 450 = 17.2%.',
      'If you also enter your weight, the tool multiplies it by the estimated percentage to get fat mass and subtracts that to get lean mass, which is everything that is not fat: muscle, bone, water and organs.',
      'The tool gives you the number and the error of the method, and does not attach a category label to the number.',
    ],
  },
  limits: {
    title: 'Limits of this calculator',
    text: 'Every figure is an estimate. The method’s standard error of the estimate is reported as 3 to 4 percentage points of body fat. In a study of US Marines the method tended to read high in lean people and low in people with higher body fat, and in a 2023 study of military trainees it read about 6 points below DXA on average, so the error is not only random. The authors of the Marine study concluded that the method is not suitable where a quantitative measurement of body composition is needed. Where and how the tape is placed also changes the result. The tool is for adults. The result is general information, not medical advice or a diagnosis, and it does not tell you what your body should be like. Ask a doctor or another health professional about body composition, especially if you are pregnant, under 18, have a medical condition or a history of an eating disorder.',
  },
  faqTitle: 'Frequently asked questions',
  faq: [
    {
      question: 'How accurate is the US Navy body fat method?',
      answer:
        'Its standard error of the estimate is reported as 3 to 4 percentage points of body fat, and trained observers repeat the measurements to within about 1 point. Against DXA it has read both higher and lower than the measured value depending on the group, so treat the result as a rough estimate.',
    },
    {
      question: 'Does the tool say whether my number is good or bad?',
      answer:
        'No. It gives a number, not a verdict. One estimate with an error of several points cannot say much about one person, and a category label would suggest more precision than the method has. If you are concerned about your body composition or health, ask a doctor.',
    },
    {
      question: 'How do I measure my neck, waist and hip?',
      answer:
        'Use a flexible tape held flat against the skin. Measure the neck just below the larynx. Measure the waist level with the navel for men and at the narrowest part of the torso for women. For women, measure the hip around the widest part of the buttocks. Stand upright and measure your height without shoes.',
    },
    {
      question: 'Why must the waist be larger than the neck for men?',
      answer:
        'The equation takes the logarithm of waist minus neck, which only exists when that difference is above zero. If the tool shows no result, check that you measured both sites and entered them in the same units.',
    },
    {
      question: 'How is this different from BMI?',
      answer:
        'BMI uses weight and height only. This method uses height and circumferences, and the weight is optional: it is used only to split your weight into fat mass and lean mass. Both are estimates and neither is a diagnosis.',
    },
  ],
};
