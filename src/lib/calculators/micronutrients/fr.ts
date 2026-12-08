import type { MicronutrientCopy } from './types';

export const MICRONUTRIENT_FR: MicronutrientCopy = {
  metaTitle: 'Calculateur de micronutriments : fer et fibres | Nutree',
  metaDescription:
    'Fer, fibres et potassium par jour, avec un maximum pour le sodium et les sucres ajoutés, selon l’âge et le sexe, plus les autres vitamines et minéraux.',
  h1: 'Calculateur de micronutriments',
  intro:
    'Choisissez le sexe, l’âge et le régime pour voir les objectifs quotidiens de l’app Nutree : fer, fibres et potassium, le maximum de sodium et de sucres ajoutés, et les autres vitamines et minéraux qu’elle cible.',
  form: {
    legend: 'Vos informations',
    diet: 'Régime',
    diets: {
      mixed: {
        label: 'Avec viande ou poisson',
        hint: 'Le fer utilise la colonne d’absorption à 15 % : plus de 90 g de viande ou de poisson par jour, ou plus de 75 mg de vitamine C.',
      },
      plant: {
        label: 'Végétarien ou végétalien',
        hint: 'Le fer utilise la colonne d’absorption à 10 %, celle des régimes végétariens et végétaliens.',
      },
    },
    outOfRange: 'Indiquez un âge entier de 12 à 120 ans.',
  },
  result: {
    title: 'Objectifs du jour',
    max: 'Max.',
    vitamins: 'Autres vitamines',
    minerals: 'Autres minéraux',
    note: 'Le fer, les fibres, le potassium, le sodium et les sucres ajoutés sont arrondis à l’entier, comme sur la carte de l’app.',
  },
  nutrients: {
    iron: 'Fer',
    fiber: 'Fibres',
    potassium: 'Potassium',
    sodium: 'Sodium',
    'added-sugar': 'Sucres ajoutés',
    'vitamin-a': 'Vitamine A',
    'vitamin-c': 'Vitamine C',
    'vitamin-d': 'Vitamine D',
    'vitamin-e': 'Vitamine E',
    'vitamin-k': 'Vitamine K',
    thiamin: 'Vitamine B1',
    riboflavin: 'Vitamine B2',
    niacin: 'Vitamine B3',
    'vitamin-b6': 'Vitamine B6',
    folate: 'Folates',
    'vitamin-b12': 'Vitamine B12',
    calcium: 'Calcium',
    magnesium: 'Magnésium',
    phosphorus: 'Phosphore',
    zinc: 'Zinc',
    selenium: 'Sélénium',
  },
  how: {
    title: 'Mode de calcul',
    paragraphs: [
      'La page cherche une quantité quotidienne publiée pour le sexe et l’âge indiqués. Elle n’utilise pas le poids. Le sodium et les sucres ajoutés ne changent ni avec l’âge ni avec le sexe : chacun est un plafond unique à partir de 12 ans.',
      'Les chiffres viennent des apports recommandés du Việt Nam en 2016 (Bộ Y tế – Viện Dinh dưỡng, Nhu cầu dinh dưỡng khuyến nghị cho người Việt Nam, avec la décision 2615/QĐ-BYT). Ce sont les tranches qu’utilise l’app Nutree. Les cinq valeurs de la carte d’accueil sont le fer, les fibres, le potassium, le sodium et les sucres ajoutés. Les vitamines et minéraux en dessous sont les autres objectifs de l’app.',
      'Le fer est le tableau 19. La colonne par défaut est l’absorption à 15 %, pour une alimentation avec plus de 90 g de viande ou de poisson par jour ou plus de 75 mg de vitamine C. Les régimes végétariens et végétaliens utilisent la colonne à 10 %. Les filles de 12 à 14 ans utilisent la ligne de celles qui ont leurs règles. Les hommes de 20 à 49 ans sont à 7,9 mg dans le tableau ; la carte de l’app arrondit à 8 mg, et cette page fait de même pour les cinq quantités de la carte.',
      'Les fibres sont le tableau 15. Les hommes de 20 à 49 ans sont à 38 g par jour et les femmes de 20 à 49 ans à 25 g. Pour les garçons de 12 à 14 ans, le livre imprime 29–31 g ; cette page retient 31 g, le haut de cette fourchette. Le potassium est l’apport suffisant de l’annexe 7, pas l’objectif alimentaire au-dessus de 3 510 mg : 2 500 mg pour les hommes et 2 000 mg pour les femmes à partir de 20 ans.',
      'Le sodium est l’objectif alimentaire de l’annexe 7 : moins de 2 000 mg par jour, environ 5 g de sel, à partir de 12 ans. Les sucres ajoutés sont un fixe de 25 g. La section 4.3 du livre cite l’OMS : sucres libres sous 10 % de l’énergie, et sous 5 % pour une réduction plus poussée. Cinq pour cent de 2 000 kcal font 25 g. L’app applique ces 25 g à tous les âges et sexes, et cette page aussi.',
    ],
  },
  limits: {
    title: 'Limites de cette page',
    text: 'Les résultats sont des valeurs de référence pour la population, pour les personnes qui ne sont ni enceintes ni allaitantes. Ce sont des informations générales, pas une prescription, un diagnostic ou une promesse sur la santé. Les tableaux utilisés ici commencent à 12 ans, et toute personne de moins de 18 ans devrait demander à un médecin ou à un diététicien avant de prendre un chiffre comme objectif personnel. Demandez à un professionnel si vous êtes enceinte, si vous allaitez, si vous avez moins de 18 ans, une maladie ou des antécédents de trouble du comportement alimentaire. La page ne mesure pas ce que vous avez mangé et n’affiche pas les graisses saturées, que l’app plafonne à partir des calories du jour.',
  },
  faqTitle: 'Questions fréquentes',
  faq: [
    {
      question: 'Quels micronutriments cette page reprend-elle ?',
      answer:
        'Les cinq premiers sont ceux de la carte d’accueil de Nutree : fer, fibres, potassium, et un maximum pour le sodium et les sucres ajoutés. Les vitamines et minéraux en dessous sont les autres objectifs quotidiens que l’app fixe avec les mêmes tableaux vietnamiens de 2016.',
    },
    {
      question: 'Pourquoi un homme de 30 ans a-t-il 8 mg de fer ?',
      answer:
        'Le tableau 19 imprime 7,9 mg par jour pour les hommes de 20 à 49 ans dans la colonne d’absorption à 15 %. La carte de l’app arrondit à un entier, 8 mg. Les femmes de 20 à 49 ans sont à 17,4 mg dans le tableau, affichés ici en 17 mg.',
    },
    {
      question: 'Pourquoi les sucres ajoutés sont-ils de 25 g pour tout le monde ?',
      answer:
        'L’app utilise un seul plafond, 25 g de sucres ajoutés par jour, à tout âge. C’est 5 % de 2 000 kcal, la réduction plus poussée citée à la section 4.3 du livre de 2016. Ce n’est pas recalculé à partir de votre propre objectif calorique.',
    },
    {
      question: 'La page couvre-t-elle la grossesse ?',
      answer:
        'Non. Ces tranches concernent les personnes qui ne sont ni enceintes ni allaitantes. Le livre de 2016 a des lignes à part pour la grossesse et l’allaitement. Demandez-les à un médecin ou à un diététicien.',
    },
    {
      question: 'Qu’est-ce qui change avec un régime végétarien ?',
      answer:
        'Seulement le fer. La page passe alors à la colonne d’absorption à 10 %. Pour une femme de 30 ans, cette colonne est de 26,1 mg, affichés en 26 mg. Les autres nutriments restent sur les mêmes lignes.',
    },
  ],
};
