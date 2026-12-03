import type { MacroCopy } from './types';

export const MACRO_EN: MacroCopy = {
  metaTitle: 'Macro calculator: protein, carbs and fat in grams | Nutree',
  metaDescription:
    'Split your daily calories into grams of protein, carbohydrate and fat for your goal, and check each against the adult ranges, with sources.',
  h1: 'Macro calculator',
  intro:
    'Enter your daily calories and body weight and pick a goal to see grams and percentages of protein, carbohydrate and fat, checked against the ranges set for adults.',
  form: {
    legend: 'Your details',
    calories: 'Daily calories',
    caloriesUnit: 'kcal',
    calorieHelp: { before: 'Not sure of your daily calories? Try the ', between: ' or the ', after: '.' },
    goal: 'Goal',
    goalOptions: {
      maintain: { label: 'Maintain', hint: 'Protein at 0.83 g per kg of body weight, the safe intake the FAO/WHO/UNU report gives for adults.' },
      lose: { label: 'Lose fat', hint: 'Protein at 2.0 g per kg, the top of the 1.4–2.0 g/kg range the ISSN gives for people who exercise.' },
      build: { label: 'Build muscle', hint: 'Protein at 1.7 g per kg, the middle of the same 1.4–2.0 g/kg range.' },
    },
    outOfRange: 'The tool is for adults: 1,000–6,000 kcal a day and 35–250 kg of body weight.',
  },
  result: {
    title: 'Your result',
    protein: 'Protein',
    carbs: 'Carbohydrate',
    fat: 'Fat',
    gramsValue: (grams) => `${grams} g`,
    percentValue: (percent) => `${percent}% of calories`,
    range: (low, high) => `Adult range ${low}–${high}%`,
    status: { below: 'below', within: 'inside', above: 'above' },
    proteinBasis: (perKg) => `Protein is set at ${perKg} g per kg of body weight and counted at 4 kcal per gram.`,
    fatBasis: (fatPercent) =>
      `Fat is set at ${fatPercent}% of calories and counted at 9 kcal per gram. Carbohydrate takes the rest, at 4 kcal per gram.`,
    outsideNote:
      'With this goal and calorie level, at least one macro falls outside the adult range from the National Academies. The tool shows the numbers as they are and does not bend them to fit.',
    allCaloriesNote:
      'The protein for this body weight would use all of the calories, so fat and carbohydrate get little or nothing. Check the calories and the weight you entered.',
  },
  how: {
    title: 'How it is calculated',
    paragraphs: [
      'The tool counts energy with the Atwater general factors: 4 kcal per gram of protein, 4 kcal per gram of carbohydrate and 9 kcal per gram of fat (FAO, 2003). The grams for each macro are the calories given to it divided by its factor.',
      'Protein is set per kilogram of body weight, with the same figures as the protein calculator. For “Maintain” it is 0.83 g/kg, the safe intake level for adults in WHO Technical Report Series 935. For “Lose fat” and “Build muscle” it comes from the 1.4–2.0 g/kg range that the International Society of Sports Nutrition (ISSN) gives for people who exercise: the top of the range, 2.0 g/kg, for losing fat, because the ISSN says people who restrict energy intake may need more than the lower figures, and the middle, 1.7 g/kg, for building muscle. The page adds no protein figure of its own.',
      'Fat is set at 25% of calories, a value this tool chose inside the 20–35% adult range, and carbohydrate takes what is left. The 25% is a choice made for this page, not a recommendation from a source.',
      'To read the result: for adults aged 19 and over, the Dietary Guidelines for Americans 2020–2025 list the National Academies ranges as 10–35% of calories from protein, 45–65% from carbohydrate and 20–35% from fat. Each line says whether your figure is below, inside or above its range. With a lose-fat goal and a low calorie figure, for example, protein can pass 35% and carbohydrate fall under 45%. The tool says so instead of hiding it.',
      'Grams are rounded to the whole gram and percentages to the whole percent; the three percentages add up to 100.',
    ],
  },
  limits: {
    title: 'Limits of this calculator',
    text: 'These figures are estimates for a healthy adult, not a meal plan. The protein per kilogram comes from ranges published for general adults and for people who exercise, and body weight alone does not capture age, body composition or training. The 25% fat share is a choice made for this page. The ranges are for adults; they do not apply to children and teenagers, and pregnant or breastfeeding women have other needs. The result is general information, not medical advice or a diagnosis. Ask a doctor or a registered dietitian before you change how you eat, especially if you are pregnant, under 18, have a medical condition or a history of an eating disorder.',
  },
  faqTitle: 'Frequently asked questions',
  faq: [
    {
      question: 'How many calories are in a gram of protein, carbohydrate and fat?',
      answer:
        'The Atwater general factors the tool uses are 4 kcal per gram for protein and carbohydrate and 9 kcal per gram for fat. FAO (2003) lists them as 17 kJ/g (4.0 kcal/g) and 37 kJ/g (9.0 kcal/g), and also describes more detailed factors for specific foods.',
    },
    {
      question: 'What are the macronutrient ranges for adults?',
      answer:
        'For adults aged 19 and over, the Dietary Guidelines for Americans 2020–2025 list the National Academies ranges as 10–35% of calories from protein, 45–65% from carbohydrate and 20–35% from fat. The tool compares each result with them.',
    },
    {
      question: 'Where does the protein figure come from?',
      answer:
        'From the same sources as the protein calculator: 0.83 g per kg for adults (WHO Technical Report Series 935) and 1.4–2.0 g per kg for people who exercise (ISSN position stand, 2017). The ISSN adds that people who restrict energy intake may need more than the lower end of that range; the tool does not go above 2.0 g/kg.',
    },
    {
      question: 'Why does my result show a macro outside the range?',
      answer:
        'Because protein is set from your body weight, not from a percentage. When your calories are low for your weight, that protein is a large share of them and carbohydrate is squeezed; when calories are high, protein can be a small share. The tool shows the result as it is and marks it.',
    },
    {
      question: 'I do not know my daily calories. What should I enter?',
      answer:
        'Estimate them with the TDEE calculator for maintenance or the calorie deficit calculator for a target at a chosen pace; both are linked under the calorie field. Either figure is an estimate, so treat the macro grams as an estimate too.',
    },
  ],
};
