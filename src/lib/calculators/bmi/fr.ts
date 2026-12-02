import type { BmiCopy } from '../types';

export const BMI_FR: BmiCopy = {
  metaTitle: "Calculateur d'IMC : indice de masse corporelle selon l'OMS | Nutree",
  metaDescription:
    "Calculez votre IMC à partir de votre taille et de votre poids, voyez la catégorie adulte de l'OMS, les seuils d'action pour les populations asiatiques et la plage de poids pour votre taille.",
  h1: "Calculateur d'IMC (indice de masse corporelle)",
  intro:
    "Saisissez votre âge, votre taille et votre poids pour obtenir votre indice de masse corporelle (IMC) et sa catégorie adulte selon l'Organisation mondiale de la santé (OMS).",
  form: {
    legend: 'Vos informations',
    asian: "Afficher aussi les seuils d'action de l'OMS pour les populations asiatiques",
    asianHint: "L'OMS a constaté que beaucoup de personnes asiatiques ont déjà un risque plus élevé de diabète de type 2 et de maladie cardiovasculaire pour un IMC inférieur à 25.",
    outOfRange: "L'outil s'adresse aux adultes de 18 à 100 ans, mesurant de 120 à 230 cm et pesant de 30 à 300 kg.",
  },
  result: {
    title: 'Votre résultat',
    bmi: 'IMC',
    category: "Catégorie de l'OMS",
    healthy: 'Poids pour un IMC de 18,5 à 24,9',
    healthyValue: (low, high, unit) => `${low}–${high} ${unit}`,
    asianBelow: "Votre IMC est inférieur au premier seuil d'action pour les populations asiatiques (23,0).",
    asianReached: (point) =>
      `Votre IMC a atteint le seuil ${point} des seuils d'action de l'OMS pour les populations asiatiques (23,0 ; 27,5 ; 32,5 ; 37,5).`,
  },
  categories: {
    underweight: 'Insuffisance pondérale',
    normal: 'Plage normale',
    overweight: 'Surpoids (pré-obésité)',
    obese1: 'Obésité de classe I',
    obese2: 'Obésité de classe II',
    obese3: 'Obésité de classe III',
  },
  how: {
    title: 'Comment il est calculé',
    paragraphs: [
      "L'IMC est le poids en kilogrammes divisé par la taille en mètres au carré. Par exemple, 65 kg et 1,70 m donnent 65 ÷ 2,89 = 22,5.",
      "L'OMS classe les adultes ainsi : moins de 18,50, insuffisance pondérale ; de 18,50 à 24,99, plage normale ; de 25,00 à 29,99, surpoids (pré-obésité) ; de 30,00 à 34,99, obésité de classe I ; de 35,00 à 39,99, classe II ; 40,00 et plus, classe III. Ces valeurs sont les mêmes pour les hommes et les femmes, à tout âge.",
      "En 2004, une consultation d'experts de l'OMS a conservé ces seuils comme classification internationale et identifié d'autres seuils d'action de santé publique pour les populations asiatiques : 23,0 ; 27,5 ; 32,5 et 37,5. L'outil vous indique le seuil atteint ; il ne change pas la catégorie ci-dessus.",
      "La plage de poids correspond au poids pour un IMC de 18,5 et de 24,9 à la taille saisie.",
    ],
  },
  limits: {
    title: "Limites de l'IMC",
    text: "L'IMC n'utilise que la taille et le poids : il ne distingue pas le muscle de la graisse et n'indique pas où se trouve la graisse. Un même IMC peut correspondre à des quantités différentes de masse grasse, et les valeurs de l'OMS ne varient pas avec l'âge ; chez les personnes âgées, le chiffre n'est donc qu'un repère approximatif. L'IMC s'applique aux adultes, pas aux enfants ni aux adolescents ; les femmes enceintes et les sportifs doivent être évalués autrement. Le résultat est une information générale, pas un avis médical ni un diagnostic. Parlez de votre poids à un médecin, surtout si vous êtes enceinte, avez une maladie ou des antécédents de trouble du comportement alimentaire.",
  },
  faqTitle: 'Questions fréquentes',
  faq: [
    {
      question: 'Quel IMC est normal ?',
      answer:
        "Selon la classification adulte de l'OMS, un IMC de 18,5 à 24,99 est dans la plage normale. Pour les populations asiatiques, l'OMS ajoute un seuil d'action à 23,0, car beaucoup de personnes asiatiques ont déjà un risque plus élevé de diabète de type 2 et de maladie cardiovasculaire pour un IMC inférieur à 25.",
    },
    {
      question: "Comment l'IMC est-il calculé ?",
      answer:
        "L'IMC est le poids en kilogrammes divisé par le carré de la taille en mètres. Une personne de 65 kg et 1,70 m a un IMC d'environ 22,5.",
    },
    {
      question: "Pourquoi l'IMC peut-il ne pas refléter mon corps ?",
      answer:
        "L'IMC ne distingue pas le muscle de la graisse : une personne musclée peut avoir un IMC élevé avec peu de masse grasse. Il n'indique pas non plus où la graisse est stockée : la graisse abdominale présente plus de risque métabolique que celle des hanches et des cuisses, c'est pourquoi l'OMS précise qu'il faut lire l'IMC avec une mesure de la répartition de la graisse, comme le tour de taille. L'IMC ne s'applique ni aux femmes enceintes ni aux sportifs.",
    },
    {
      question: 'Que faire de mon résultat ?',
      answer:
        "Considérez-le comme un chiffre de référence, à lire avec votre tour de taille, votre santé et votre mode de vie, et parlez-en à un médecin si vous avez des doutes. Cet outil ne vous conseille ni de prendre ni de perdre du poids.",
    },
  ],
};
