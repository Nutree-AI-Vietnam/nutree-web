import type { WaterIntakeCopy } from './types';

export const WATER_INTAKE_FR: WaterIntakeCopy = {
  metaTitle: 'Calculateur d’apport en eau : EFSA et États-Unis | Nutree',
  metaDescription:
    'Voyez l’apport adéquat en eau totale par jour selon l’EFSA et les National Academies américaines, par sexe, grossesse ou allaitement, en litres et en verres.',
  h1: 'Calculateur d’apport en eau',
  intro:
    'Choisissez votre groupe pour voir l’apport adéquat en eau totale par jour selon deux références publiées, côte à côte : l’EFSA en Europe et les National Academies aux États-Unis.',
  form: {
    legend: 'Vos informations',
    group: 'Groupe',
    groups: { woman: 'Femme', man: 'Homme', pregnant: 'Femme enceinte', breastfeeding: 'Femme qui allaite' },
    reference: 'Référence à afficher',
    references: { both: 'Les deux côte à côte', efsa: 'EFSA (Europe)', nam: 'National Academies (États-Unis)' },
    adultsOnly: 'Les valeurs concernent les adultes (EFSA : 18 ans et plus). Les enfants et les adolescents ont d’autres valeurs que cette page n’affiche pas.',
  },
  result: {
    title: 'Valeurs de référence',
    efsaTitle: 'EFSA, Autorité européenne de sécurité des aliments (2010)',
    efsaNote: 'Apport adéquat en eau totale : eau de boisson, autres boissons et eau contenue dans les aliments.',
    namTitle: 'National Academies américaines (2004)',
    namNote: 'Apport adéquat en eau totale pour des personnes en bonne santé, sédentaires, en climat tempéré.',
    total: 'Eau totale par jour',
    litres: (litres) => `${litres} L`,
    drinksShare: (percent) => `Provenant des boissons (environ ${percent} %)`,
    drinks: 'En verres',
    glasses: (glasses, ml) => `Environ ${glasses} verres de ${ml} ml`,
    efsaNoSplit: 'Cette page ne répartit pas la valeur de l’EFSA entre boissons et aliments.',
    namNotShown: 'Cette page n’affiche pas de valeur des National Academies pour la grossesse ou l’allaitement.',
    heatNote:
      'Les besoins en eau augmentent avec la chaleur et avec l’exercice. Ces valeurs ne couvrent pas ces cas et cette page ne donne aucun chiffre pour eux.',
  },
  how: {
    title: 'Comment ça marche',
    paragraphs: [
      'Cette page ne calcule pas à partir de votre poids ni de votre activité. Elle affiche côte à côte deux apports adéquats publiés pour le groupe choisi, afin que vous voyiez que les autorités donnent des chiffres différents.',
      'L’EFSA (2010) fixe un apport adéquat en eau totale pour les adultes de 18 ans et plus de 2,0 L par jour pour les femmes et 2,5 L pour les hommes, 2,3 L pendant la grossesse et 2,7 L pendant l’allaitement. Le tableau de l’EFSA précise que les valeurs incluent l’eau des boissons de toutes sortes, y compris l’eau de boisson et l’eau minérale, et l’humidité des aliments.',
      'Les National Academies américaines (2004) donnent environ 2,7 L d’eau totale par jour pour les femmes et 3,7 L pour les hommes, pour des personnes en bonne santé, sédentaires, en climat tempéré. Elles indiquent qu’environ 80 pour cent de l’eau totale provient de l’eau de boisson et des boissons, y compris celles qui contiennent de la caféine, et les 20 pour cent restants des aliments. La page applique cette part pour afficher les boissons seules : 80 % de 2,7 L font 2,2 L, et 80 % de 3,7 L font 3,0 L.',
      'Les verres font 250 ml, une taille choisie pour cette page. Pour les boissons seules, 2,2 L font environ 9 verres et 3,0 L environ 12 verres.',
      'Pour lire le résultat : les chiffres des National Academies sont plus élevés que ceux de l’EFSA. Cette page ne dit pas lesquels sont justes ; elle affiche les deux pour que vous voyiez l’écart. Ce sont deux totaux qui incluent les aliments, pas un objectif pour les boissons seules.',
    ],
  },
  limits: {
    title: 'Limites de ce calculateur',
    text: 'Ce sont des valeurs de référence pour des adultes en bonne santé, pas un objectif ni une prescription. Elles décrivent l’eau totale provenant des boissons et des aliments ensemble, pas des boissons seules. Les besoins en eau augmentent avec la chaleur et avec l’exercice, et cette page ne donne aucun chiffre pour ces cas. Les enfants, les adolescents et les personnes ayant une maladie peuvent avoir d’autres besoins. Le résultat est une information générale, pas un avis médical ni un diagnostic. Demandez à un médecin ou à un diététicien combien boire, surtout si vous êtes enceinte, avez moins de 18 ans, avez une maladie ou avez eu un trouble des conduites alimentaires.',
  },
  faqTitle: 'Questions fréquentes',
  faq: [
    {
      question: 'Combien d’eau dois-je boire par jour ?',
      answer:
        'Cette page ne fixe pas d’objectif personnel. L’apport adéquat en eau totale de l’EFSA est de 2,0 L par jour pour les femmes et 2,5 L pour les hommes, et celui des National Academies américaines d’environ 2,7 L et 3,7 L. Ces chiffres incluent l’eau des aliments, donc les boissons seules en représentent moins : les National Academies indiquent qu’environ 80 pour cent de l’eau totale provient des boissons.',
    },
    {
      question: 'Pourquoi l’EFSA et les National Academies donnent-elles des chiffres différents ?',
      answer:
        'Ce sont des évaluations distinctes menées par des organismes distincts, et les chiffres des National Academies sont plus élevés que ceux de l’EFSA. Cette page ne dit pas lesquels sont justes ; elle affiche les deux. Prenez l’un ou l’autre comme une référence, pas comme une règle pour votre propre corps.',
    },
    {
      question: 'Le café et le thé comptent-ils ?',
      answer:
        'Les National Academies indiquent qu’environ 80 pour cent de l’eau totale provient de l’eau de boisson et des boissons, y compris celles qui contiennent de la caféine. Le tableau de l’EFSA compte l’eau des boissons de toutes sortes. Les deux comptent les boissons dans l’eau totale.',
    },
    {
      question: 'Ai-je besoin de plus d’eau quand je fais du sport ou quand il fait chaud ?',
      answer:
        'Oui, les besoins en eau augmentent avec la chaleur et avec l’exercice. Les National Academies indiquent que les personnes très actives et celles qui vivent dans des climats chauds peuvent avoir besoin de plus que leurs chiffres. Cette page ne donne aucun chiffre pour cela.',
    },
    {
      question: 'Les valeurs sont-elles différentes pendant la grossesse et l’allaitement ?',
      answer:
        'L’apport adéquat de l’EFSA est de 2,3 L par jour pendant la grossesse et 2,7 L pendant l’allaitement, contre 2,0 L pour les autres femmes. Cette page n’affiche pas de valeur des National Academies pour ces groupes. Demandez à votre médecin ou à votre sage-femme ce qui vous convient.',
    },
  ],
};
