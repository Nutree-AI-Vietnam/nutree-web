import type { IdealWeightCopy } from './types';

export const IDEAL_WEIGHT_FR: IdealWeightCopy = {
  metaTitle: 'Calculateur de poids santé et poids idéal | Nutree',
  metaDescription:
    'Voyez la plage de poids correspondant à un IMC de 18,5–24,9 pour votre taille, à côté de quatre formules classiques de poids idéal présentées comme historiques.',
  h1: 'Calculateur de poids santé',
  intro:
    'Indiquez votre sexe et votre taille pour voir la plage de poids qui correspond à un IMC de 18,5–24,9 pour votre taille. En dessous, quatre formules classiques de « poids idéal » sont présentées comme des estimations historiques. Il n’existe pas de poids idéal unique.',
  form: {
    legend: 'Vos informations',
    outOfRange: 'L’outil s’adresse aux adultes mesurant de 120 à 230 cm (47 à 91 in).',
  },
  result: {
    title: 'Votre résultat',
    rangeTitle: 'Plage de poids pour un IMC de 18,5–24,9 (OMS)',
    rangeValue: (low, high, unit) => `${low}–${high} ${unit}`,
    rangeNote: 'C’est la plage d’IMC de 18,5–24,9 de l’OMS pour les adultes, appliquée à votre taille. C’est la référence de santé de cette page.',
    classicTitle: 'Formules classiques (estimations historiques)',
    classicNote:
      'Ces formules ont été construites à partir de tables taille-poids et pour doser des médicaments, pas comme des objectifs de santé. Elles transforment une taille en un seul chiffre et ignorent l’âge, la corpulence et l’origine. Elles ne sont données qu’à titre de référence.',
    formulas: {
      devine: { name: 'Devine', year: '1974' },
      robinson: { name: 'Robinson', year: '1983' },
      miller: { name: 'Miller', year: '1983' },
      hamwi: { name: 'Hamwi', year: '1964' },
    },
    formulaValue: (kg, unit) => `${kg} ${unit}`,
    belowFiveFeet:
      'Les formules classiques sont écrites pour des tailles à partir de 5 pieds (152,4 cm), elles ne sont donc pas affichées pour cette taille. La plage d’IMC ci-dessus reste valable.',
  },
  how: {
    title: 'Comment le calcul est fait',
    paragraphs: [
      'La plage est le poids correspondant à un IMC de 18,5 et à un IMC de 24,9 pour votre taille, soit IMC × taille en mètres au carré. L’IMC de 18,5–24,9 se situe dans la « plage normale » de la classification de l’OMS pour les adultes (18,50–24,99), et les valeurs sont les mêmes pour les hommes et les femmes. Par exemple, à 1,70 m, la plage va de 18,5 × 2,89 = 53,5 kg à 24,9 × 2,89 = 72,0 kg.',
      'Les quatre formules classiques estiment le poids à partir de la seule taille, sous la forme d’une constante plus un montant par pouce au-dessus de 5 pieds. Devine (1974) : hommes 50 kg + 2,3 kg par pouce, femmes 45,5 kg + 2,3 kg par pouce. Robinson (1983) : hommes 52 kg + 1,9 kg, femmes 49 kg + 1,7 kg. Miller (1983) : hommes 56,2 kg + 1,41 kg, femmes 53,1 kg + 1,36 kg. Hamwi (1964) : hommes 106 lb + 6 lb, femmes 100 lb + 5 lb, converties ici en kilogrammes.',
      'Pai et Paloucek (2000) ont retracé l’origine de ces équations jusqu’aux tables taille-poids et au dosage des médicaments. Les équations de Devine correspondent à une ancienne règle empirique tirée de ces tables, et les équations ultérieures ajustées sur des tables d’assureurs se sont révélées proches. Elles concordent entre elles parce que les tables dont elles viennent concordent globalement, pas parce qu’elles définissent un poids sain.',
      'Comme chaque formule donne un seul chiffre pour une taille, aucune ne peut vous dire quel est un poids sain pour vous. La plage d’IMC est la référence de santé utilisée sur cette page, et elle a ses propres limites, décrites plus bas.',
    ],
  },
  limits: {
    title: 'Limites de ce calculateur',
    text: 'Il n’existe pas de poids idéal unique. L’IMC n’utilise que la taille et le poids : il ne distingue pas le muscle de la graisse et n’indique pas où la graisse se situe, et les valeurs de l’OMS ne changent ni avec l’âge ni avec le sexe. L’OMS note qu’un même IMC peut ne pas correspondre au même degré d’adiposité selon les populations. Les formules classiques ont été construites pour doser des médicaments, et les cliniciens qui les utilisent encore préfèrent une plage de poids à un chiffre unique. L’outil s’adresse aux adultes. Le résultat est une information générale, pas un avis médical ni un diagnostic, et il ne dit pas que vous devriez prendre ou perdre du poids. Demandez conseil à un médecin au sujet de votre poids, surtout si vous êtes enceinte, si vous avez moins de 18 ans, une maladie ou des antécédents de trouble du comportement alimentaire.',
  },
  faqTitle: 'Questions fréquentes',
  faq: [
    {
      question: 'Quel est mon poids idéal ?',
      answer:
        'Il n’existe pas de poids idéal unique. Cette page montre la plage de poids correspondant à un IMC de 18,5–24,9 pour votre taille, qui est la plage de référence de l’OMS pour les adultes, et quatre formules classiques comme estimations historiques.',
    },
    {
      question: 'Pourquoi les quatre formules donnent-elles des chiffres différents ?',
      answer:
        'Elles viennent de tables et de règles empiriques différentes. Devine et Hamwi sont des règles simples, tandis que Robinson et Miller ont été ajustées sur les tables taille-poids de Metropolitan Life de 1959 et 1983. À 170 cm, les quatre chiffres diffèrent de moins de 2 kg, ce qui est peu face à la largeur de la plage d’IMC.',
    },
    {
      question: 'Ces formules sont-elles des objectifs de santé ?',
      answer:
        'Non. Elles ont été construites à partir de tables taille-poids et pour doser des médicaments, où elles servaient de substitut à la masse maigre. Elles n’ont pas été conçues pour dire quel poids est le plus sain, et la référence de santé est ici la plage d’IMC.',
    },
    {
      question: 'Pourquoi la plage d’IMC est-elle si large ?',
      answer:
        'Des personnes de même taille ont des corpulences différentes, donc un seul poids ne convient pas à tout le monde. À 1,70 m, la plage va de 53,5 kg à 72,0 kg, soit un écart d’environ 18 kg. Tout poids dans la plage donne un IMC compris entre 18,5 et 24,9.',
    },
    {
      question: 'Pourquoi les formules classiques manquent-elles pour ma taille ?',
      answer:
        'Elles sont écrites pour des tailles à partir de 5 pieds (152,4 cm), car elles ajoutent un montant fixe par pouce au-dessus de cette taille. En dessous de 152,4 cm, l’outil n’affiche que la plage d’IMC.',
    },
  ],
};
