import type { BodyFatCopy } from './types';

export const BODY_FAT_FR: BodyFatCopy = {
  metaTitle: 'Calculateur de masse grasse : méthode de la Navy | Nutree',
  metaDescription:
    'Estimez la masse grasse avec la taille, le cou et le tour de taille (et de hanches pour les femmes) selon la méthode de la Navy américaine, et son erreur.',
  h1: 'Calculateur de masse grasse',
  intro:
    'Saisissez votre taille, votre tour de cou et votre tour de taille (et de hanches pour une femme) pour obtenir une estimation du pourcentage de masse grasse avec la méthode des circonférences de la Marine américaine. C’est une estimation avec une erreur de plusieurs points de pourcentage, pas une mesure.',
  form: {
    legend: 'Vos mesures',
    neck: 'Tour de cou',
    waist: 'Tour de taille',
    hip: 'Tour de hanches',
    optional: 'facultatif',
    measureTitle: 'Comment mesurer',
    measure: {
      height: 'Taille : debout, bien droit, sans chaussures.',
      neck: 'Cou : mesurez juste sous le larynx (pomme d’Adam), le mètre ruban posé à plat sur la peau.',
      waist: 'Taille : mesurez à l’endroit le plus étroit du tronc, le mètre ruban horizontal et à plat sur la peau.',
      waistMale: 'Taille : mesurez au niveau du nombril, le mètre ruban horizontal et à plat sur la peau.',
      hip: 'Hanches : mesurez autour de la partie la plus large des fesses, le mètre ruban horizontal.',
    },
    outOfRange:
      'Vérifiez les mesures. L’outil accepte une taille de 120 à 230 cm (47 à 91 in), un cou de 20 à 70 cm (8 à 28 in), un tour de taille de 40 à 250 cm (16 à 98 in) et un tour de hanches de 50 à 250 cm (20 à 98 in).',
    failures: {
      'waist-not-above-neck': 'Le tour de taille (plus le tour de hanches, pour les femmes) doit être supérieur au tour de cou. Vérifiez ces mesures.',
      implausible: 'Ces mesures donnent une valeur que la méthode ne peut pas exprimer. Vérifiez-les.',
    },
  },
  result: {
    title: 'Votre résultat',
    bodyFat: 'Masse grasse estimée',
    percent: '%',
    fatMass: 'Masse grasse estimée (en poids)',
    leanMass: 'Masse maigre estimée',
    estimateNote:
      'C’est une estimation. L’erreur standard de la méthode est indiquée à 3 à 4 points de pourcentage de masse grasse, donc une valeur mesurée peut être plus haute ou plus basse de plusieurs points. Une absorptiométrie DEXA ou une mesure comparable donne une valeur mesurée.',
  },
  how: {
    title: 'Comment le calcul est fait',
    paragraphs: [
      'La méthode de la Marine américaine estime la densité corporelle à partir des circonférences et de la taille, puis convertit la densité en masse grasse avec l’équation de Siri : % de masse grasse = 495 ÷ densité − 450. Les équations sont de Hodgdon et Beckett (Naval Health Research Center, 1984), qui les ont établies sur un échantillon de marins.',
      'Avec les longueurs en centimètres et des logarithmes en base 10, la densité chez l’homme est 1,0324 − 0,19077 × log10(tour de taille − tour de cou) + 0,15456 × log10(hauteur). Chez la femme, c’est 1,29579 − 0,35004 × log10(tour de taille + tour de hanches − tour de cou) + 0,22100 × log10(hauteur). La « hauteur » est votre taille debout.',
      'Par exemple, un homme de 178 cm avec 38 cm de tour de cou et 86 cm de tour de taille a un écart tour de taille − cou de 48 cm. Sa densité est 1,0324 − 0,19077 × 1,6812 + 0,15456 × 2,2504 = 1,0595, donc sa masse grasse est 495 ÷ 1,0595 − 450 = 17,2 %.',
      'Si vous saisissez aussi votre poids, l’outil le multiplie par le pourcentage estimé pour obtenir la masse grasse, puis le soustrait pour obtenir la masse maigre, c’est-à-dire tout ce qui n’est pas de la graisse : muscles, os, eau et organes.',
      'L’outil vous donne le chiffre et l’erreur de la méthode, sans y accoler de catégorie.',
    ],
  },
  limits: {
    title: 'Limites de ce calculateur',
    text: 'Tout chiffre est une estimation. L’erreur standard de l’estimation de la méthode est indiquée à 3 à 4 points de pourcentage de masse grasse. Dans une étude sur des Marines américains, la méthode tendait à donner des valeurs hautes chez les personnes minces et basses chez les personnes ayant plus de masse grasse, et dans une étude de 2023 sur des recrues, elle donnait en moyenne environ 6 points de moins que la DXA : l’erreur n’est donc pas seulement aléatoire. Les auteurs de l’étude sur les Marines concluent que la méthode ne convient pas quand il faut une mesure quantitative de la composition corporelle. L’endroit et la façon de placer le mètre ruban modifient aussi le résultat. L’outil s’adresse aux adultes. Le résultat est une information générale, pas un avis médical ni un diagnostic, et il ne dit pas comment votre corps devrait être. Demandez conseil à un médecin ou à un autre professionnel de santé à propos de la composition corporelle, surtout si vous êtes enceinte, si vous avez moins de 18 ans, une maladie ou des antécédents de trouble du comportement alimentaire.',
  },
  faqTitle: 'Questions fréquentes',
  faq: [
    {
      question: 'Quelle est la précision de la méthode de la Navy ?',
      answer:
        'Son erreur standard de l’estimation est indiquée à 3 à 4 points de pourcentage de masse grasse, et des observateurs entraînés répètent les mesures à environ 1 point près. Par rapport à la DXA, elle a donné des valeurs tantôt plus hautes, tantôt plus basses selon le groupe : prenez le résultat comme une estimation approximative.',
    },
    {
      question: 'L’outil dit-il si mon chiffre est bon ou mauvais ?',
      answer:
        'Non. Il donne un chiffre, pas un jugement. Une estimation avec une erreur de plusieurs points en dit peu sur une personne, et une catégorie suggérerait plus de précision que la méthode n’en a. Si votre composition corporelle ou votre santé vous préoccupe, demandez conseil à un médecin.',
    },
    {
      question: 'Comment mesurer le cou, la taille et les hanches ?',
      answer:
        'Utilisez un mètre ruban souple posé à plat sur la peau. Mesurez le cou juste sous le larynx. Mesurez le tour de taille au niveau du nombril pour un homme et à l’endroit le plus étroit du tronc pour une femme. Pour une femme, mesurez les hanches autour de la partie la plus large des fesses. Mesurez votre taille debout, sans chaussures.',
    },
    {
      question: 'Pourquoi le tour de taille doit-il dépasser le tour de cou chez l’homme ?',
      answer:
        'L’équation utilise le logarithme de la différence taille − cou, qui n’existe que si cette différence est positive. Si l’outil n’affiche aucun résultat, vérifiez que vous avez mesuré les deux endroits et saisi les valeurs dans la même unité.',
    },
    {
      question: 'En quoi est-ce différent de l’IMC ?',
      answer:
        'L’IMC n’utilise que le poids et la taille. Cette méthode utilise la taille et les circonférences, et le poids est facultatif : il sert seulement à répartir votre poids en masse grasse et masse maigre. Les deux sont des estimations et aucun n’est un diagnostic.',
    },
  ],
};
