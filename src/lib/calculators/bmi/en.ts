import type { BmiCopy } from '../types';

export const BMI_EN: BmiCopy = {
  metaTitle: 'BMI calculator: your body mass index and WHO category | Nutree',
  metaDescription:
    'Calculate your BMI from height and weight, see the WHO adult category, the extra WHO action points for Asian populations and the weight range for your height.',
  h1: 'BMI calculator',
  intro:
    'Enter your age, height and weight to get your body mass index (BMI) and its adult category from the World Health Organization (WHO).',
  form: {
    legend: 'Your details',
    asian: 'Also show the WHO action points for Asian populations',
    asianHint: 'WHO found that many Asian people already have a higher risk of type 2 diabetes and heart disease at a BMI below 25.',
    outOfRange: 'The tool is for adults aged 18 to 100, 120–230 cm tall, weighing 30–300 kg.',
  },
  result: {
    title: 'Your result',
    bmi: 'BMI',
    category: 'WHO category',
    healthy: 'Weight at BMI 18.5–24.9',
    healthyValue: (low, high, unit) => `${low}–${high} ${unit}`,
    asianBelow: 'Your BMI is below the first action point for Asian populations (23.0).',
    asianReached: (point) =>
      `Your BMI has reached the ${point} point of the WHO action points for Asian populations (23.0, 27.5, 32.5, 37.5).`,
  },
  categories: {
    underweight: 'Underweight',
    normal: 'Normal range',
    overweight: 'Overweight (pre-obese)',
    obese1: 'Obese class I',
    obese2: 'Obese class II',
    obese3: 'Obese class III',
  },
  how: {
    title: 'How it is calculated',
    paragraphs: [
      'BMI is weight in kilograms divided by height in metres squared. For example, 65 kg and 1.70 m give 65 ÷ 2.89 = 22.5.',
      'WHO classifies adults like this: below 18.50 is underweight; 18.50–24.99 is the normal range; 25.00–29.99 is overweight (pre-obese); 30.00–34.99 is obese class I; 35.00–39.99 is class II; 40.00 and above is class III. These values are the same for men and women and at every age.',
      'In 2004 a WHO expert consultation kept these cut-offs as the international classification and identified further public-health action points for Asian populations at 23.0, 27.5, 32.5 and 37.5. The tool tells you which point you have reached; it does not change the category above.',
      'The weight range is the weight at BMI 18.5 and 24.9 for the height you entered.',
    ],
  },
  limits: {
    title: 'Limits of BMI',
    text: 'BMI uses only height and weight, so it cannot tell muscle from fat and does not show where fat sits. The same BMI can mean different amounts of body fat, and the WHO values do not change with age, so for older adults the number is a rough guide. BMI is for adults, not for children and teenagers; pregnant women and athletes need to be assessed differently. The result is general information, not medical advice or a diagnosis. Ask a doctor about your weight, especially if you are pregnant, have a medical condition or a history of an eating disorder.',
  },
  faqTitle: 'Frequently asked questions',
  faq: [
    {
      question: 'What BMI is normal?',
      answer:
        'By the WHO adult classification, a BMI from 18.5 to 24.99 is the normal range. For Asian populations WHO adds an action point at 23.0, because many Asian people already have a higher risk of type 2 diabetes and heart disease at a BMI below 25.',
    },
    {
      question: 'How is BMI calculated?',
      answer:
        'BMI is weight in kilograms divided by the square of height in metres. Someone weighing 65 kg and 1.70 m tall has a BMI of about 22.5.',
    },
    {
      question: 'Why might BMI not reflect my body?',
      answer:
        'BMI cannot tell muscle from fat, so a muscular person can have a high BMI with little body fat. It also does not show where fat is stored: abdominal fat carries more metabolic risk than fat on the hips and thighs, which is why WHO says BMI should be read with a measure of fat distribution such as waist circumference. BMI does not apply to pregnant women or athletes.',
    },
    {
      question: 'What should I do with my BMI result?',
      answer:
        'Treat it as one reference number next to your waist measurement, your health and your lifestyle, and ask a doctor if you are concerned. This tool does not advise you to gain or lose weight.',
    },
  ],
};
