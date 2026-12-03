import type { SleepCopy } from './types';

export const SLEEP_FR: SleepCopy = {
  metaTitle: 'Calculateur de sommeil : coucher et réveil par âge | Nutree',
  metaDescription:
    'Trouvez des heures de coucher ou de réveil qui suivent la durée de sommeil recommandée par l’AASM pour votre âge, avec temps d’endormissement et cycles.',
  h1: 'Calculateur de sommeil',
  intro:
    'Choisissez une tranche d’âge, saisissez l’heure à laquelle vous devez vous réveiller ou celle à laquelle vous comptez vous coucher, et ajoutez le temps que vous mettez à vous endormir, pour voir des horaires qui correspondent à la quantité de sommeil recommandée, avec les sources et les limites.',
  form: {
    legend: 'Vos données',
    ageGroup: 'Tranche d’âge',
    ageGroups: {
      child: { label: 'Enfant, de 6 à 12 ans', hint: 'AASM : 9 à 12 heures de sommeil' },
      teen: { label: 'Adolescent, de 13 à 17 ans', hint: 'AASM : 8 à 10 heures de sommeil' },
      adult: { label: 'Adulte, 18 ans et plus', hint: 'AASM et Sleep Research Society : 7 heures de sommeil ou plus' },
    },
    modeLegend: 'Je connais mon',
    modeWake: 'Heure de réveil',
    modeBed: 'Heure de coucher',
    wakeTime: 'Heure de réveil',
    bedTime: 'Heure de coucher',
    latency: 'Minutes pour vous endormir',
    latencyHint: 'Une valeur de départ de 15 que vous pouvez modifier ; ce n’est pas une moyenne.',
    outOfRange: 'Saisissez une heure et un nombre entier de minutes pour vous endormir, de 0 à 120.',
  },
  result: {
    title: 'Votre résultat',
    bedtimes: 'Couchez-vous à',
    wakeTimes: 'Réveillez-vous à',
    recommended: {
      child: 'L’AASM recommande 9 à 12 heures de sommeil par 24 heures pour les enfants de 6 à 12 ans, de façon régulière.',
      teen: 'L’AASM recommande 8 à 10 heures de sommeil par 24 heures pour les adolescents de 13 à 18 ans, de façon régulière.',
      adult: 'L’AASM et la Sleep Research Society recommandent 7 heures de sommeil ou plus par nuit pour les adultes, de façon régulière.',
    },
    duration: (hours) => `${hours} heures de sommeil`,
    cyclesTitle: 'En cycles de 90 minutes',
    cyclesNote:
      'Un cycle de sommeil recommence toutes les 80 à 100 minutes ; 90 minutes est donc un chiffre arrondi, et les cycles varient d’une personne à l’autre et au fil de la nuit. La durée recommandée ci-dessus est la partie appuyée par des preuves ; les cycles ne sont qu’une autre façon de lire les mêmes horaires.',
    cycle: (count, hours, minutes) => `${count} cycles, ${minutes === '0' ? `${hours} h` : `${hours} h ${minutes} min`}`,
    evidenceNote:
      'Les horaires supposent que vous vous endormez après le nombre de minutes saisi, puis que vous dormez sans interruption. Ils correspondent à la durée recommandée ; ils ne promettent pas comment vous vous sentirez.',
    hour12: false,
  },
  how: {
    title: 'Comment c’est calculé',
    paragraphs: [
      'La page calcule en arrière ou en avant à partir d’une heure. Si vous saisissez une heure de réveil, elle retire la durée de sommeil et le temps d’endormissement pour donner une heure de coucher. Si vous saisissez une heure de coucher, elle ajoute le temps d’endormissement et la durée de sommeil pour donner une heure de réveil. Les heures passent minuit : un réveil à 07:00 avec 8 heures de sommeil et 15 minutes pour s’endormir donne 22:45 la veille au soir.',
      'Les durées viennent de deux déclarations de consensus de l’American Academy of Sleep Medicine (AASM). Pour les adultes, l’AASM et la Sleep Research Society recommandent 7 heures ou plus par nuit de façon régulière, et ajoutent que plus de 9 heures peut convenir aux jeunes adultes, aux personnes qui rattrapent une dette de sommeil et à celles qui ont une maladie. Pour les enfants de 6 à 12 ans, l’AASM recommande 9 à 12 heures par 24 heures, et pour les adolescents de 13 à 18 ans, 8 à 10 heures. La page affiche des heures entières dans ces plages ; pour les adultes, 7, 8 et 9 heures.',
      'Pour les adultes, la page affiche aussi les horaires en multiples de 90 minutes. Le NHLBI indique qu’un cycle de sommeil recommence toutes les 80 à 100 minutes et qu’il y a généralement quatre à six cycles par nuit ; 90 minutes est donc un chiffre arrondi ; cinq cycles font 7 heures 30 et six cycles font 9 heures. La répartition des stades du sommeil change aussi au cours de la nuit, et la durée recommandée est la partie appuyée par des preuves ; les cycles ne sont qu’une autre façon de lire les mêmes horaires. Ils ne sont pas affichés pour les enfants et les adolescents, car le NHLBI note que les schémas de sommeil changent avec l’âge.',
      'Les déclarations de l’AASM pour les enfants de moins de 6 ans comptent les siestes dans les 24 heures ; on ne peut donc pas en tirer une heure de coucher pour la seule nuit, et ces âges ne sont pas inclus.',
    ],
  },
  limits: {
    title: 'Limites de l’outil',
    text: 'Les durées recommandées sont des quantités de sommeil pour des groupes de personnes, pas une promesse sur la façon dont vous vous sentirez ni sur la qualité de votre sommeil, et le besoin de sommeil varie d’une personne à l’autre selon des facteurs génétiques, comportementaux, médicaux et environnementaux, comme le note la déclaration de l’AASM. L’outil suppose que vous vous endormez après le nombre de minutes saisi et que vous dormez sans interruption ; les vraies nuits sont moins régulières. Les horaires sont une information générale, pas un conseil médical, et l’outil ne diagnostique ni ne traite aucun trouble du sommeil. Si vous avez des difficultés de sommeil durables, parlez-en à un médecin. Demandez aussi l’avis d’un médecin si vous êtes enceinte, si vous avez moins de 18 ans ou une maladie et si vous ne savez pas quelle quantité de sommeil vous convient.',
  },
  faqTitle: 'Questions fréquentes',
  faq: [
    {
      question: 'De combien d’heures de sommeil ai-je besoin ?',
      answer:
        'L’AASM et la Sleep Research Society recommandent 7 heures ou plus par nuit pour les adultes, de façon régulière. L’AASM recommande 9 à 12 heures pour les enfants de 6 à 12 ans et 8 à 10 heures pour les adolescents de 13 à 18 ans. Le besoin varie d’une personne à l’autre ; ce sont donc des recommandations pour des groupes, pas un chiffre valable pour tout le monde.',
    },
    {
      question: 'À quelle heure me coucher si je me réveille à 06:30 ?',
      answer:
        'Si vous mettez 15 minutes à vous endormir, 7 heures de sommeil signifient être au lit à 23:15, 8 heures à 22:15 et 9 heures à 21:15. Saisissez plus haut votre propre heure de réveil et votre temps d’endormissement pour voir vos horaires.',
    },
    {
      question: 'Un cycle de sommeil dure-t-il vraiment 90 minutes ?',
      answer:
        'À peu près. Le NHLBI indique qu’un cycle recommence toutes les 80 à 100 minutes, avec généralement quatre à six cycles par nuit, et que le sommeil profond est plus fréquent en début de nuit et le sommeil paradoxal (REM) plus tard. 90 minutes est donc un chiffre arrondi, et compter les cycles ne remplace pas la durée recommandée.',
    },
    {
      question: 'Pourquoi n’y a-t-il pas d’horaires pour les bébés et les jeunes enfants ?',
      answer:
        'Les recommandations de l’AASM pour les enfants de moins de 6 ans sont données par 24 heures siestes comprises ; elles ne se traduisent donc pas en une seule heure de coucher pour la nuit. Pour les nourrissons de moins de 4 mois, l’AASM n’a donné aucune recommandation, en raison de la grande variation normale et du manque de données.',
    },
    {
      question: 'Cet outil peut-il aider en cas d’insomnie ou de mauvais sommeil ?',
      answer:
        'Non. Il ne fait que des calculs avec la durée recommandée et les heures que vous saisissez, et il ne diagnostique ni ne traite rien. Si vous avez des difficultés de sommeil durables, parlez-en à un médecin.',
    },
  ],
};
