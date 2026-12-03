import type { MacroCopy } from './types';

export const MACRO_FR: MacroCopy = {
  metaTitle: 'Calculateur de macros : répartition en grammes | Nutree',
  metaDescription:
    'Répartissez vos calories quotidiennes en grammes de protéines, glucides et lipides selon votre objectif et comparez-les aux plages pour adultes, avec sources.',
  h1: 'Calculateur de macros',
  intro:
    'Saisissez vos calories quotidiennes et votre poids, choisissez un objectif et voyez les grammes et pourcentages de protéines, glucides et lipides, comparés aux plages fixées pour les adultes.',
  form: {
    legend: 'Vos informations',
    calories: 'Calories par jour',
    caloriesUnit: 'kcal',
    calorieHelp: { before: 'Vous ne connaissez pas vos calories quotidiennes ? Essayez le ', between: ' ou le ', after: '.' },
    goal: 'Objectif',
    goalOptions: {
      maintain: { label: 'Maintenir', hint: 'Protéines à 0,83 g par kg de poids, l’apport sûr que donne le rapport FAO/OMS/UNU pour les adultes.' },
      lose: { label: 'Perdre du gras', hint: 'Protéines à 2,0 g par kg, le haut de la plage de 1,4–2,0 g/kg que donne l’ISSN pour les personnes qui s’entraînent.' },
      build: { label: 'Prendre du muscle', hint: 'Protéines à 1,7 g par kg, le milieu de cette même plage de 1,4–2,0 g/kg.' },
    },
    outOfRange: 'L’outil s’adresse aux adultes : de 1 000 à 6 000 kcal par jour et de 35 à 250 kg.',
  },
  result: {
    title: 'Votre résultat',
    protein: 'Protéines',
    carbs: 'Glucides',
    fat: 'Lipides',
    gramsValue: (grams) => `${grams} g`,
    percentValue: (percent) => `${percent} % des calories`,
    range: (low, high) => `Plage adulte ${low}–${high} %`,
    status: { below: 'en dessous', within: 'dans la plage', above: 'au-dessus' },
    proteinBasis: (perKg) => `Les protéines sont fixées à ${perKg} g par kg de poids et comptées à 4 kcal par gramme.`,
    fatBasis: (fatPercent) =>
      `Les lipides sont fixés à ${fatPercent} % des calories et comptés à 9 kcal par gramme. Les glucides prennent le reste, à 4 kcal par gramme.`,
    outsideNote:
      'Avec cet objectif et ce niveau de calories, au moins un macronutriment sort de la plage pour adultes des National Academies américaines. L’outil affiche les chiffres tels quels et ne les ajuste pas pour qu’ils rentrent.',
    allCaloriesNote:
      'Les protéines prévues pour ce poids utiliseraient toutes les calories : lipides et glucides n’obtiennent presque rien ou rien. Vérifiez les calories et le poids saisis.',
  },
  how: {
    title: 'Comment c’est calculé',
    paragraphs: [
      'L’outil compte l’énergie avec les facteurs généraux d’Atwater : 4 kcal par gramme de protéines, 4 kcal par gramme de glucides et 9 kcal par gramme de lipides (FAO, 2003). Les grammes de chaque macronutriment sont les calories qui lui sont attribuées divisées par son facteur.',
      'Les protéines sont fixées par kilogramme de poids, avec les mêmes chiffres que le calculateur de protéines. Pour « Maintenir », c’est 0,83 g/kg, le niveau d’apport sûr pour les adultes du rapport technique 935 de l’OMS. Pour « Perdre du gras » et « Prendre du muscle », elles viennent de la plage de 1,4–2,0 g/kg que donne la Société internationale de nutrition sportive (ISSN) pour les personnes qui s’entraînent : le haut de la plage, 2,0 g/kg, pour perdre du gras, car l’ISSN indique que les personnes qui restreignent leur énergie peuvent avoir besoin de plus que les valeurs basses, et le milieu, 1,7 g/kg, pour prendre du muscle. La page n’ajoute aucun chiffre de protéines qui lui soit propre.',
      'Les lipides sont fixés à 25 % des calories, valeur choisie par cet outil dans la plage adulte de 20–35 %, et les glucides prennent ce qui reste. Les 25 % sont un choix fait pour cette page, pas une recommandation d’une source.',
      'Pour lire le résultat : pour les adultes de 19 ans et plus, les Dietary Guidelines for Americans 2020–2025 indiquent les plages des National Academies : 10–35 % des calories en protéines, 45–65 % en glucides et 20–35 % en lipides. Chaque ligne dit si votre valeur est en dessous, dans ou au-dessus de sa plage. Avec l’objectif de perdre du gras et peu de calories, par exemple, les protéines peuvent dépasser 35 % et les glucides passer sous 45 %. L’outil le dit au lieu de le cacher.',
      'Les grammes sont arrondis au gramme et les pourcentages à l’unité ; les trois pourcentages font 100.',
    ],
  },
  limits: {
    title: 'Limites de ce calculateur',
    text: 'Ces chiffres sont des estimations pour un adulte en bonne santé, pas un plan de repas. Les protéines par kilogramme viennent de plages publiées pour les adultes en général et pour les personnes qui s’entraînent, et le poids seul ne rend compte ni de l’âge, ni de la composition corporelle, ni de l’entraînement. La part de 25 % de lipides est un choix fait pour cette page. Les plages valent pour les adultes ; elles ne s’appliquent pas aux enfants et aux adolescents, et les femmes enceintes ou qui allaitent ont d’autres besoins. Le résultat est une information générale, pas un avis médical ni un diagnostic. Demandez conseil à un médecin ou à un diététicien avant de changer votre alimentation, surtout si vous êtes enceinte, avez moins de 18 ans, avez une maladie ou avez eu un trouble des conduites alimentaires.',
  },
  faqTitle: 'Questions fréquentes',
  faq: [
    {
      question: 'Combien de calories contient un gramme de protéines, de glucides et de lipides ?',
      answer:
        'Les facteurs généraux d’Atwater utilisés par l’outil sont de 4 kcal par gramme de protéines et de glucides et de 9 kcal par gramme de lipides. La FAO (2003) les indique à 17 kJ/g (4,0 kcal/g) et 37 kJ/g (9,0 kcal/g), et décrit aussi des facteurs plus détaillés pour des aliments précis.',
    },
    {
      question: 'Quelles sont les plages de macronutriments pour les adultes ?',
      answer:
        'Pour les adultes de 19 ans et plus, les Dietary Guidelines for Americans 2020–2025 indiquent les plages des National Academies : 10–35 % des calories en protéines, 45–65 % en glucides et 20–35 % en lipides. L’outil compare chaque résultat à ces plages.',
    },
    {
      question: 'D’où vient le chiffre des protéines ?',
      answer:
        'Des mêmes sources que le calculateur de protéines : 0,83 g par kg pour les adultes (rapport technique 935 de l’OMS) et 1,4–2,0 g par kg pour les personnes qui s’entraînent (position de l’ISSN, 2017). L’ISSN ajoute que les personnes qui restreignent leur énergie peuvent avoir besoin de plus que le bas de cette plage ; l’outil ne dépasse pas 2,0 g/kg.',
    },
    {
      question: 'Pourquoi mon résultat montre-t-il un macronutriment hors plage ?',
      answer:
        'Parce que les protéines sont fixées d’après votre poids, pas d’après un pourcentage. Quand vos calories sont basses pour votre poids, ces protéines en forment une grande part et les glucides sont comprimés ; quand elles sont élevées, les protéines peuvent n’en être qu’une petite part. L’outil montre le résultat tel quel et le signale.',
    },
    {
      question: 'Je ne connais pas mes calories quotidiennes. Que saisir ?',
      answer:
        'Estimez-les avec le calculateur de TDEE pour le maintien ou le calculateur de déficit calorique pour une cible à un rythme choisi ; les deux sont reliés sous le champ des calories. Chacun de ces chiffres est une estimation, donc les grammes de macros aussi.',
    },
  ],
};
