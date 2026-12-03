import type { HeartRateZonesCopy } from './types';

export const HEART_RATE_ZONES_FR: HeartRateZonesCopy = {
  metaTitle: 'Calculateur de zones cardiaques : plages par âge | Nutree',
  metaDescription:
    'Estimez votre fréquence cardiaque maximale (220 − âge et Tanaka), puis les plages cibles modérée et soutenue de l’American Heart Association, avec les sources.',
  h1: 'Calculateur de zones cardiaques',
  intro:
    'Saisissez votre âge et, si vous la connaissez, votre fréquence cardiaque au repos pour voir deux estimations de votre fréquence cardiaque maximale et les plages cibles modérée et soutenue qui en découlent, avec les formules et leurs limites.',
  form: {
    legend: 'Vos données',
    age: 'Âge (années)',
    resting: 'Fréquence cardiaque au repos, facultatif (bpm)',
    restingHint: 'À compter au calme, assis ou allongé. Laissez le champ vide pour ne pas afficher la version par réserve cardiaque.',
    outOfRange: 'L’outil s’adresse aux adultes de 18 à 80 ans.',
    restingRejected: 'La fréquence au repos doit être un nombre entier de 30 à 120 bpm ; la version par réserve cardiaque n’est donc pas affichée.',
  },
  result: {
    title: 'Votre résultat',
    maxTitle: 'Fréquence cardiaque maximale estimée',
    byAge: '220 − âge',
    tanaka: 'Tanaka : 208 − 0,7 × âge',
    bpm: 'bpm',
    rangesTitle: 'Plages cibles en pourcentage du maximum',
    moderate: 'Intensité modérée, 50–70 %',
    vigorous: 'Intensité soutenue, 70–85 %',
    reserveTitle: 'Avec la réserve de fréquence cardiaque (méthode de Karvonen)',
    reserveHint:
      'Saisissez une fréquence au repos pour voir les deux mêmes plages calculées à partir de votre réserve de fréquence cardiaque, c’est-à-dire le maximum moins la fréquence au repos.',
    spread:
      'Ce sont des moyennes de groupes de personnes. Votre propre maximum peut s’écarter nettement de l’une ou l’autre formule ; considérez donc ces chiffres comme un repère approximatif, pas comme une limite ni comme une cible exacte.',
    medication:
      'Si vous prenez un médicament pour le cœur, comme un bêtabloquant, ou si vous avez une maladie cardiaque, votre fréquence cardiaque réagit autrement et ces plages peuvent ne pas vous convenir. Demandez à votre médecin quelle fréquence cardiaque vous convient.',
  },
  how: {
    title: 'Comment c’est calculé',
    paragraphs: [
      'La fréquence cardiaque maximale est estimée de deux façons. L’American Heart Association donne 220 moins votre âge. Tanaka, Monahan et Seals (2001) ont réuni 351 études portant sur 18 712 personnes, obtenu 208 − 0,7 × âge et vérifié cette formule chez 514 adultes en bonne santé. Les deux coïncident à 40 ans ; le chiffre de Tanaka est un peu plus bas chez les adultes jeunes et plus haut chez les plus âgés, et ses auteurs ont constaté que 220 − âge sous-estime le maximum chez les personnes âgées.',
      'L’American Heart Association décrit l’activité d’intensité modérée comme environ 50–70 % de la fréquence cardiaque maximale et l’activité soutenue comme environ 70–85 %. L’outil multiplie chaque maximum par ces pourcentages et arrondit au battement près. Avec 220 − âge, il reproduit le tableau de l’association elle-même : à 30 ans, par exemple, 50–85 % donne 95–162 bpm.',
      'Si vous saisissez une fréquence au repos, l’outil affiche aussi la version par réserve de fréquence cardiaque, appelée méthode de Karvonen. La réserve est le maximum moins la fréquence au repos, et la cible est la réserve multipliée par le pourcentage, plus la fréquence au repos. Comme elle part de votre fréquence au repos, une fréquence au repos plus basse donne des cibles plus basses au même pourcentage.',
      'Cette page applique les mêmes 50–70 % et 70–85 % à la réserve. D’autres recommandations utilisent d’autres pourcentages pour la réserve (l’American College of Sports Medicine est cité comme qualifiant de modérée la plage de 40–59 % de la réserve) ; les deux tableaux ne sont donc pas interchangeables et sont présentés séparément. Les plages modérée et soutenue se rejoignent à 70 %.',
    ],
  },
  limits: {
    title: 'Limites de l’outil',
    text: 'Les deux formules décrivent des moyennes de groupes de personnes, et la fréquence cardiaque maximale individuelle varie beaucoup : un article de 2025 indique que 220 − âge peut s’écarter de 7 à 20 battements. L’outil s’adresse aux adultes en bonne santé de 18 à 80 ans ; il ne convient pas aux enfants et aux adolescents ni aux femmes enceintes. Certains médicaments agissent sur la fréquence cardiaque et peuvent abaisser le maximum, et une maladie cardiaque change ce qui est approprié ; toute personne qui prend un médicament pour le cœur, comme un bêtabloquant, ou qui a une maladie cardiaque doit donc demander à un médecin quelle fréquence cardiaque viser. Le résultat est une information générale, pas un conseil médical, un diagnostic ni un programme d’entraînement. Demandez l’avis d’un médecin avant de commencer ou d’augmenter l’exercice, surtout si vous êtes enceinte, si vous avez moins de 18 ans, une maladie ou une maladie cardiaque.',
  },
  faqTitle: 'Questions fréquentes',
  faq: [
    {
      question: 'Quelle formule de fréquence cardiaque maximale utiliser ?',
      answer:
        'Aucune n’est exacte. 220 − âge est celle que l’American Heart Association utilise pour ses plages cibles. L’équation de Tanaka vient de 351 études et d’une vérification en laboratoire chez 514 adultes en bonne santé. La page affiche les deux pour que vous voyiez leur écart ; chacune n’est qu’une estimation d’une valeur qui varie d’une personne à l’autre.',
    },
    {
      question: 'Quelle est la différence entre les deux tableaux ?',
      answer:
        'Le premier applique les pourcentages à votre maximum estimé. Le second, la méthode de la réserve de fréquence cardiaque (Karvonen), les applique à l’écart entre votre maximum et votre fréquence au repos, puis rajoute la fréquence au repos. Il utilise une valeur que vous avez mesurée vous-même, mais le maximum qu’il contient reste une estimation.',
    },
    {
      question: 'Pourquoi la page n’affiche-t-elle pas cinq zones ni une « zone de combustion des graisses » ?',
      answer:
        'La page n’affiche que ce qu’énonce une source que nous avons ouverte. L’American Heart Association décrit deux intensités, modérée et soutenue, avec des pourcentages du maximum. Les schémas à cinq zones et les étiquettes « zone de combustion des graisses » sont courants, mais nous n’avons pas trouvé de source faisant autorité qui fixe une liste unique de limites ; la page ne les présente donc pas comme établis.',
    },
    {
      question: 'Peut-on évaluer l’intensité sans mesurer la fréquence cardiaque ?',
      answer:
        'Oui. Les CDC décrivent l’activité d’intensité modérée comme un niveau où l’on peut parler mais pas chanter, et comme un 5 ou un 6 sur une échelle de 0 à 10. La fréquence cardiaque est une façon d’évaluer l’effort, pas la seule, et elle est moins utile si un médicament modifie votre fréquence cardiaque.',
    },
    {
      question: 'Je prends un bêtabloquant ou j’ai une maladie cardiaque. Puis-je utiliser ces plages ?',
      answer:
        'Pas seul. L’American Heart Association indique que certains médicaments agissent sur la fréquence cardiaque, de sorte que votre fréquence maximale et votre zone cible peuvent être plus basses, et conseille de demander à votre professionnel de santé quelle fréquence cardiaque viser si vous avez une maladie cardiaque ou prenez un médicament.',
    },
  ],
};
