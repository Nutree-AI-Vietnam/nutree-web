import type { CalorieDeficitCopy } from '../types';

export const CALORIE_DEFICIT_FR: CalorieDeficitCopy = {
  metaTitle: 'Calculateur de déficit calorique : cible par jour | Nutree',
  metaDescription:
    'Estimez vos calories de maintien et le déficit quotidien pour un rythme de 0,25 à 1 kg par semaine, avec l’apport minimal affiché par l’outil et ses sources.',
  h1: 'Calculateur de déficit calorique',
  intro:
    'Saisissez vos données et choisissez un rythme pour voir vos calories de maintien estimées, le déficit quotidien de ce rythme et la cible quotidienne qui en résulte, avec la règle empirique sur laquelle il repose et ses limites.',
  form: {
    legend: 'Vos données',
    pace: 'Rythme',
    paceOption: (amount, unit) => `${amount} ${unit} par semaine`,
    outOfRange: 'L’outil s’adresse aux adultes de 18 à 80 ans, mesurant 130 à 220 cm et pesant 35 à 250 kg.',
  },
  result: {
    title: 'Votre résultat',
    maintenance: 'Maintien estimé',
    deficit: 'Déficit quotidien pour ce rythme',
    target: 'Cible quotidienne',
    below: 'Sous le maintien',
    perDay: 'kcal/jour',
    belowValue: (percent) => `${percent} %`,
    floorTitle: 'Apport minimal affiché',
    floorText: (floor, sex) =>
      `À ce rythme, la cible passerait sous ${floor} kcal par jour, l’apport le plus bas qu’Harvard Health Publishing indique pour ${
        sex === 'female' ? 'les femmes' : 'les hommes'
      } hors de la surveillance d’un professionnel de santé. L’outil affiche donc ce plancher, pas une recommandation : le rythme choisi est trop rapide pour votre corpulence.`,
    slowerPace: (pace) => `Un rythme plus lent, ${pace}, maintiendrait la cible au niveau du plancher ou au-dessus.`,
    noPaceFits:
      'Même le rythme le plus lent proposé ici passerait sous le plancher. Parlez-en à un médecin ou à un diététicien.',
    fastNote:
      'Ce rythme est plus rapide que les 1 à 2 livres (environ 0,45–0,9 kg) par semaine que les CDC décrivent comme progressifs et réguliers.',
    adaptNote:
      'La perte de poids réelle est plus lente que ne le prévoit cette règle empirique : en perdant du poids, le corps s’adapte et dépense moins d’énergie, si bien que le même déficit retire moins avec le temps.',
  },
  how: {
    title: 'Comment c’est calculé',
    paragraphs: [
      'Les calories de maintien sont votre dépense au repos selon l’équation de Mifflin–St Jeor (établie à partir de mesures sur 498 adultes), multipliée par la valeur centrale de la plage FAO/OMS/UNU correspondant à votre niveau d’activité. C’est le même chiffre que sur le calculateur TDEE.',
      'On considère que la graisse corporelle contient environ 7 700 kcal par kilogramme, la forme métrique de la règle empirique des « 3 500 kcal par livre ». Le déficit quotidien est le rythme multiplié par 7 700, divisé par sept jours. Par exemple, 0,5 kg par semaine représente 0,5 × 7 700 ÷ 7 = 550 kcal par jour.',
      'Harvard Health Publishing indique que l’apport ne devrait pas descendre sous 1 200 kcal par jour pour les femmes ni sous 1 500 kcal pour les hommes, sauf sous la surveillance d’un professionnel de santé. Si la cible quotidienne était plus basse, l’outil affiche ce plancher à la place de la cible, indique que le rythme est trop rapide pour votre corpulence et en propose un plus lent.',
      'Pour lire le résultat : la cible quotidienne est le maintien moins le déficit, et le pourcentage indique de combien elle est sous le maintien. Les CDC décrivent environ 1 à 2 livres (0,45–0,9 kg) par semaine comme un rythme progressif et régulier, et les personnes qui perdent du poids à ce rythme ont plus de chances de le maintenir ; l’option de 1 kg est plus rapide que cette plage et elle est signalée.',
      'La règle empirique est une simplification. Hall et ses collègues (2011) montrent qu’elle ignore l’adaptation du corps à la perte de poids et que la réponse à un changement d’apport est lente, avec une demi-vie d’environ un an : la perte réelle est donc inférieure à celle du calcul.',
    ],
  },
  limits: {
    title: 'Limites de l’outil',
    text: 'Tous les chiffres sont des estimations. Les calories de maintien varient d’une personne à l’autre, le niveau d’activité est une plage large et la règle des 7 700 kcal ne décrit pas la réponse d’un vrai corps sur des semaines et des mois. L’outil s’adresse aux adultes ; il ne convient pas aux enfants et aux adolescents, aux femmes enceintes ou qui allaitent, ni aux personnes ayant une maladie. Le résultat est une information générale, pas un conseil médical, un diagnostic ni un programme, et il ne dit pas que vous devriez perdre du poids. Demandez l’avis d’un médecin ou d’un diététicien avant de réduire vos calories, surtout si vous êtes enceinte, si vous avez moins de 18 ans, une maladie ou des antécédents de trouble du comportement alimentaire.',
  },
  faqTitle: 'Questions fréquentes',
  faq: [
    {
      question: 'Quel déficit calorique correspond à un rythme de 0,5 kg par semaine ?',
      answer:
        'Selon la règle empirique qu’un kilogramme de graisse corporelle contient environ 7 700 kcal, 0,5 kg par semaine correspond à un déficit de 0,5 × 7 700 ÷ 7 = 550 kcal par jour. Le calculateur arrondit chaque chiffre aux 10 kcal les plus proches.',
    },
    {
      question: 'Pourquoi ma perte de poids est-elle plus lente que celle annoncée par le calculateur ?',
      answer:
        'Parce que la règle des 7 700 kcal par kilogramme ignore l’adaptation du corps. En perdant du poids, le corps dépense moins d’énergie, et Hall et ses collègues (2011) ont constaté que la réponse à un changement d’apport est lente, avec une demi-vie d’environ un an. Considérez le rythme comme une estimation haute, pas comme une promesse.',
    },
    {
      question: 'Quel est le minimum de calories que je devrais manger ?',
      answer:
        'Harvard Health Publishing indique que l’apport ne devrait pas descendre sous 1 200 kcal par jour pour les femmes ni sous 1 500 kcal pour les hommes, sauf sous la surveillance d’un professionnel de santé. Cet outil n’affiche jamais de cible sous ces planchers.',
    },
    {
      question: 'À partir de quand est-ce trop rapide ?',
      answer:
        'Les CDC décrivent environ 1 à 2 livres (0,45–0,9 kg) par semaine comme un rythme progressif et régulier, et indiquent que les personnes qui perdent du poids à ce rythme ont plus de chances de le maintenir. L’outil signale l’option de 1 kg par semaine comme plus rapide que cette plage, ainsi que tout rythme qui vous ferait passer sous le plancher.',
    },
    {
      question: 'Quelle est la précision du chiffre de maintien ?',
      answer:
        'C’est une estimation fondée sur l’équation de Mifflin–St Jeor et une plage d’activité type : vos besoins réels peuvent différer. Si votre poids reste stable pendant quelques semaines, les calories que vous mangez sur cette période sont un meilleur repère de votre propre maintien.',
    },
  ],
};
