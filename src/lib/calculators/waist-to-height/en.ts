import type { WaistToHeightCopy } from './types';

export const WAIST_TO_HEIGHT_EN: WaistToHeightCopy = {
  metaTitle: 'Waist-to-height ratio calculator: NICE bands | Nutree',
  metaDescription:
    'Divide your waist by your height to see the ratio and its NICE band, with how to measure your waist and the message to keep it under half your height.',
  h1: 'Waist-to-height ratio calculator',
  intro:
    'Enter your waist and your height in the same unit to get your waist-to-height ratio and the NICE band it falls in. NICE’s plain message is to keep your waist to less than half your height.',
  form: {
    legend: 'Your measurements',
    unitMetric: 'cm',
    unitImperial: 'in',
    waist: 'Waist',
    height: 'Height',
    measureTitle: 'How to measure your waist (NICE)',
    measureSteps: [
      'Find the bottom of your ribs and the top of your hips.',
      'Wrap a tape measure around your waist midway between these points, which is just above the belly button.',
      'Breathe out naturally before taking the measurement.',
      'Measure your waist and your height in the same units, both in centimetres or both in inches.',
    ],
    outOfRange: 'The tool is for adults with a waist of 40–250 cm (16–98 in) and a height of 120–230 cm (47–91 in).',
  },
  result: {
    title: 'Your result',
    ratio: 'Waist-to-height ratio',
    band: 'NICE band',
    bands: {
      below: { label: 'Below 0.4', text: 'NICE gives no band for ratios under 0.4.' },
      healthy: {
        label: 'Healthy central adiposity (0.4 to 0.49)',
        text: 'NICE describes this band as indicating no increased health risks.',
      },
      increased: {
        label: 'Increased central adiposity (0.5 to 0.59)',
        text: 'NICE describes this band as indicating increased health risks.',
      },
      high: {
        label: 'High central adiposity (0.6 or more)',
        text: 'NICE describes this band as indicating further increased health risks.',
      },
    },
    message: 'NICE’s message: try to keep your waist to less than half your height, which is a ratio of under 0.5.',
    halfHeight: (value, unit) => `Half of your height is ${value} ${unit}.`,
    appliesTo:
      'NICE says these bands can be used for people with a BMI under 35, of both sexes and all ethnicities, including adults with high muscle mass. This tool is for adults and does not know your BMI.',
  },
  how: {
    title: 'How it is calculated',
    paragraphs: [
      'The waist-to-height ratio is your waist circumference divided by your height, both in the same unit. For example, 96.5 cm ÷ 170 cm = 0.57, and 38 in ÷ 67 in = 0.57; NICE gives both as its examples. The tool rounds the ratio to two decimals, as those examples do.',
      'NICE guideline NG246 (Overweight and obesity management, 2025) classifies central adiposity by this ratio. A ratio of 0.4 to 0.49 is healthy central adiposity, indicating no increased health risks. 0.5 to 0.59 is increased central adiposity, indicating increased health risks. 0.6 or more is high central adiposity, indicating further increased health risks. NICE gives no band below 0.4. The health risks it names include type 2 diabetes, hypertension and cardiovascular disease.',
      'NICE says these bands can be used for people with a BMI under 35 of both sexes and all ethnicities, including adults with high muscle mass. It advises using the ratio as well as BMI in adults with a BMI below 35, because people with a BMI over 35 are always likely to have a high ratio.',
      'NICE’s plain message is to try to keep your waist to less than half your height, which is a ratio of under 0.5. It also encourages adults with a BMI below 35 to measure their own ratio, and to seek advice from a healthcare professional if the measurement indicates an increased health risk.',
      'To measure your waist, NICE says to find the bottom of the ribs and the top of the hips, wrap a tape measure around the waist midway between them (just above the belly button) and breathe out naturally before taking the measurement.',
    ],
  },
  limits: {
    title: 'Limits of this calculator',
    text: 'The ratio comes from two measurements and describes where the waist sits relative to height. It is a measure of central adiposity, not of fitness or overall health, and it says nothing about a person beyond that number. NICE’s bands are for adults, and the tool does not know your age or your BMI, so check that they apply to you. The result is general information, not medical advice or a diagnosis. Ask a doctor or another health professional about your measurements, especially if you are pregnant, under 18, have a medical condition or a history of an eating disorder.',
  },
  faqTitle: 'Frequently asked questions',
  faq: [
    {
      question: 'What is a healthy waist-to-height ratio?',
      answer:
        'NICE calls a ratio of 0.4 to 0.49 healthy central adiposity, indicating no increased health risks. Its plain message is to keep your waist to less than half your height, which is a ratio under 0.5.',
    },
    {
      question: 'Do the same bands apply to men and women, and to every ethnicity?',
      answer:
        'NICE says the classifications can be used for people with a BMI under 35 of both sexes and all ethnicities, including adults with high muscle mass. Its committee found that cut-offs from individual studies were generally around 0.5 for all ethnicities and sexes.',
    },
    {
      question: 'Why is the ratio used alongside BMI?',
      answer:
        'NICE’s committee noted that BMI is not a direct measure of central adiposity and that the waist-to-height ratio gives a truer estimate of it, because it uses waist circumference. NICE advises using both in adults with a BMI under 35.',
    },
    {
      question: 'What does a ratio of 0.5 or more mean?',
      answer:
        'NICE describes 0.5 to 0.59 as indicating increased health risks and 0.6 or more as indicating further increased health risks, and it encourages people with a BMI below 35 to seek advice from a healthcare professional if their measurement indicates an increased risk. The tool cannot say what a ratio means for you; a doctor can.',
    },
    {
      question: 'Where exactly do I measure my waist?',
      answer:
        'NICE’s method: find the bottom of the ribs and the top of the hips, wrap a tape measure around the waist midway between these points, which is just above the belly button, and breathe out naturally before reading the tape. Measure your height in the same units.',
    },
  ],
};
