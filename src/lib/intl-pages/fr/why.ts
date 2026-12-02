import type { IntlPagesContent } from '../types';

export const why: IntlPagesContent['why'] = {
  title: 'Pourquoi Nutree aide les actifs à quitter le skinny fat',
  description:
    'Pourquoi les personnes occupées restent bloquées dans le skinny fat, et comment Nutree réduit les décisions alimentaires avec des objectifs adaptés à vos repas.',
  copy: {
    badge: 'Sortez du skinny fat',
    heroTitle: 'Pourquoi Nutree convient aux personnes très occupées qui veulent sortir du skinny fat',
    heroSubtitle:
      'Vous ne manquez pas de discipline. Vous manquez de place dans la tête. Nutree prend en charge le comptage, la planification et les ajustements, pour que bien manger cesse d’être un deuxième travail.',
    dropout: {
      title: 'Part des personnes qui avaient arrêté de noter leurs repas, mois par mois',
      month: 'Mois {n}',
      caption:
        'Un programme de perte de poids de 6 mois avec 142 personnes qui notaient leurs repas à la main sur un site web. Au sixième mois, environ une sur trois avait complètement arrêté. L’étude n’a pas évalué Nutree.',
      alt: 'Diagramme en barres : 6 % des participants avaient arrêté de noter au mois 2, 13 % au mois 3, 22 % au mois 4, 31 % au mois 5 et 34 % au mois 6.',
    },
    problem: {
      title: 'Le skinny fat n’est pas un défaut de caractère. C’est une tête pleine.',
      p1: 'Votre journée est déjà une longue série de choix : à quoi répondre en premier, quoi remettre à demain, que dire en réunion, quel chemin prendre pour rentrer. Chacun coûte un peu d’attention.',
      p2: 'Le soir, il n’en reste plus beaucoup. Et c’est précisément là que se pose la question alimentaire la plus difficile de la journée :',
      quote: 'Que manger ce soir pour rester en léger déficit, atteindre mes protéines et pouvoir m’entraîner demain ?',
      p3: 'Alors vous prenez ce qui est facile et vous sautez la salle. La balance reste où elle était, et le miroir aussi. Un soir comme celui-là ne change rien. Ce sont des mois de soirs comme celui-là qui font durer le skinny fat.',
      chartTitle: 'Attention restante au fil de la journée',
      chartTimes: ['Matin', 'Midi', 'Soir'],
      chartQuestion: '« Que manger ce soir ? »',
      chartNote: 'Illustration de l’idée, pas une mesure.',
    },
    cost: {
      title: 'Noter à la main, ça marche. La plupart des gens ne tiennent pas.',
      intro:
        'Noter ce que l’on mange est l’une des habitudes les mieux étudiées dans le suivi du poids. Le problème, c’est le prix à payer chaque jour.',
      stats: [
        { stat: '23 min', label: 'par jour passées à noter ses repas durant le premier mois d’un programme de 6 mois', source: 'harvey' },
        { stat: '34,5 %', label: 'des participants avaient complètement arrêté de noter au sixième mois', source: 'harvey' },
        { stat: 'Plus de 50 %', label: 'du poids perdu était repris en deux ans, d’après 29 études à long terme', source: 'hall' },
      ],
      note: 'Dans ce même programme, ceux qui ont perdu le plus notaient environ trois fois par jour. Être présent souvent comptait plus que noter parfaitement.',
    },
    friction: {
      title: 'Un compteur de calories vous donne un deuxième travail',
      intro:
        'Le skinny fat touche à la composition corporelle, pas seulement aux calories : assez de protéines pour garder et construire du muscle, un petit déficit pour perdre de la graisse, et un entraînement régulier. Un compteur classique vous laisse tout le travail de chaque repas.',
      manualLabel: 'Un repas, à la manière habituelle',
      steps: [
        'Peser 150 g de blanc de poulet',
        'Scanner le code-barres de la boîte de riz',
        'Chercher « huile d’olive, 1 cuillère à soupe »',
        'Corriger la saisie à la main si vous avez mangé plus',
        'Recommencer trois à cinq fois par jour',
      ],
      nutreeLabel: 'Un repas avec Nutree',
      nutreeStep: 'Prenez une photo',
      nutreeDetail:
        'Nutree reconnaît les aliments, estime les calories et les macros, et met à jour ce qu’il vous reste pour la journée. Vous ne corrigez que lorsque c’est à côté.',
      outro: 'Moins de travail par repas, ce sont moins de raisons d’abandonner dès la deuxième semaine.',
    },
    formula: {
      title: 'La formule est simple. La difficulté, c’est de l’appliquer chaque jour.',
      p1: 'Sortir du skinny fat, c’est faire une recomposition corporelle : perdre de la graisse tout en conservant ou en construisant du muscle. Elle repose sur trois éléments qui fonctionnent ensemble.',
      parts: [
        { name: 'Un petit déficit calorique', desc: 'Assez pour perdre de la graisse, assez petit pour pouvoir continuer à vous entraîner.' },
        { name: 'Assez de protéines', desc: 'Pour que le poids perdu soit de la graisse, pas le muscle que vous voulez garder.' },
        { name: 'Une musculation régulière', desc: 'Le signal qui dit à votre corps de garder et de construire du muscle.' },
      ],
      result: 'Recomposition',
      p2: 'Rien de tout cela n’est nouveau. Le difficile, c’est de mener les trois de front, chaque jour, sans s’épuiser. Nutree fait les calculs et les ajustements ; vous mangez et vous vous entraînez.',
    },
    solution: {
      title: 'Ce que Nutree vous enlève des épaules',
      intro: 'Quatre choses que vous n’avez plus à calculer vous-même.',
      features: [
        {
          title: 'Photographiez votre repas',
          desc: 'Une photo. Nutree reconnaît les ingrédients et estime les calories, les protéines, les glucides et les lipides. Pas de balance, pas de recherche dans des listes.',
        },
        {
          title: 'Des objectifs qui s’adaptent dans la journée',
          desc: 'Déjeuner léger ? Votre objectif de protéines pour le dîner augmente tout seul. Vous voyez ce qu’il reste, pas un calcul à faire.',
        },
        {
          title: 'Un budget hebdomadaire qui se rééquilibre',
          desc: 'Vous avez mangé plus ou moins que prévu aujourd’hui ? Nutree répartit la différence sur les jours restants, pour que la semaine reste équilibrée.',
        },
        {
          title: 'Savoir quoi manger ensuite',
          desc: 'Des idées de repas adaptées aux calories et aux protéines qu’il vous reste, construites autour d’aliments que vous aimez.',
        },
      ],
    },
    weekly: {
      title: 'Une journée chargée n’annule pas la semaine',
      p1: 'Beaucoup de plans échouent à cause d’un seul dîner. Vous dépassez, vous décidez que la journée est fichue, puis la semaine, puis le plan. Les psychologues appellent cela l’effet « tant pis ».',
      p2: 'Nutree compte en semaines. Un mercredi chargé devient des objectifs légèrement plus bas du jeudi au dimanche. Il n’y a rien à rattraper et rien à recommencer.',
      days: ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'],
      legendPlan: 'Plan quotidien',
      legendOver: 'Une journée plus chargée',
      legendAdjusted: 'Objectifs ajustés',
      note: 'Illustration du fonctionnement du budget hebdomadaire, pas des données. Nutree garde les protéines stables et applique une limite basse aux calories quotidiennes.',
      alt: 'Illustration : sept barres quotidiennes. Le mercredi dépasse la ligne du plan ; du jeudi au dimanche, les barres sont un peu en dessous pour que le total de la semaine reste le même.',
    },
    day: {
      title: 'Une journée avec Nutree',
      steps: [
        { time: 'Matin', text: 'Ouvrez Nutree et voyez un petit-déjeuner adapté à votre journée. Pas de recherche, pas de devinettes.' },
        { time: 'Midi', text: 'Photographiez votre assiette. Ce qu’il vous reste de protéines et de calories se met à jour aussitôt.' },
        { time: 'Après-midi', text: 'Une envie de snack ? Regardez combien de protéines il vous manque et choisissez parmi des idées adaptées.' },
        { time: 'Soir', text: 'Vos objectifs tiennent déjà compte de la journée. Les idées de dîner vous attendent. Vous mangez.' },
      ],
      outro: 'Moins de décisions alimentaires laissent plus d’attention pour ce que vous seul pouvez faire, y compris aller à la salle.',
    },
    journey: {
      title: 'À quoi ressemblent les trois premiers mois',
      intro: 'La recomposition est lente et elle se cumule. Voici ce qui change dans ce que vous faites, mois après mois.',
      monthLabel: 'Mois {n}',
      months: [
        { title: 'Noter devient un réflexe', desc: 'Une photo à chaque repas. Vous vous habituez à votre objectif de protéines et à voir ce qu’il reste pour la journée.' },
        { title: 'Vous commencez à penser en semaines', desc: 'Un dîner au restaurant n’est plus une raison d’abandonner. Le budget bouge et vous continuez.' },
        { title: 'Ça tourne presque tout seul', desc: 'Vous connaissez vos repas habituels et vos points faibles. L’alimentation occupe moins votre tête ; l’entraînement, davantage.' },
      ],
      note: 'Les corps évoluent à des rythmes différents, et Nutree ne promet aucun résultat. Il allège la partie quotidienne. Ce sont des conseils de nutrition générale, pas un avis médical.',
    },
    sources: {
      title: 'Sources',
      intro: 'Les chiffres de cette page proviennent de ces deux articles.',
      researchLink: 'Comment Nutree calcule ses objectifs, avec la liste complète des sources',
    },
    cta: {
      title: 'Sortez du skinny fat sans perdre la tête.',
      subtext: 'Obtenez un plan nutritionnel construit autour de vous et des conseils plus clairs à chaque repas.',
      fineprint: 'Sur iOS et Android. Les prix sont affichés dans l’appli avant que vous vous abonniez.',
    },
  },
};
