import type { WaistToHeightCopy } from './types';

export const WAIST_TO_HEIGHT_FR: WaistToHeightCopy = {
  metaTitle: 'Rapport taille/hauteur : calculateur et seuils NICE | Nutree',
  metaDescription:
    'Divisez votre tour de taille par votre taille : voyez le rapport et sa catégorie NICE, comment mesurer, et le message de rester sous la moitié de la taille.',
  h1: 'Calculateur du rapport taille/hauteur',
  intro:
    'Saisissez votre tour de taille et votre taille (hauteur) dans la même unité pour obtenir votre rapport tour de taille/taille et la catégorie NICE dans laquelle il se situe. Le message simple du NICE est de garder le tour de taille sous la moitié de la taille.',
  form: {
    legend: 'Vos mesures',
    unitMetric: 'cm',
    unitImperial: 'in',
    waist: 'Tour de taille',
    height: 'Taille (hauteur)',
    measureTitle: 'Comment mesurer le tour de taille (NICE)',
    measureSteps: [
      'Repérez le bas des côtes et le haut des hanches.',
      'Placez un mètre ruban autour de la taille, à mi-chemin entre ces deux points, juste au-dessus du nombril.',
      'Expirez naturellement avant de prendre la mesure.',
      'Mesurez le tour de taille et la taille (hauteur) dans la même unité, toutes deux en centimètres ou toutes deux en pouces.',
    ],
    outOfRange: 'L’outil s’adresse aux adultes avec un tour de taille de 40 à 250 cm (16 à 98 in) et une taille de 120 à 230 cm (47 à 91 in).',
  },
  result: {
    title: 'Votre résultat',
    ratio: 'Rapport tour de taille/taille',
    band: 'Catégorie NICE',
    bands: {
      below: { label: 'Moins de 0,4', text: 'Le NICE ne donne aucune catégorie pour un rapport inférieur à 0,4.' },
      healthy: {
        label: 'Adiposité centrale saine (0,4 à 0,49)',
        text: 'Le NICE décrit cette catégorie comme n’indiquant pas de risque accru pour la santé.',
      },
      increased: {
        label: 'Adiposité centrale accrue (0,5 à 0,59)',
        text: 'Le NICE décrit cette catégorie comme indiquant un risque accru pour la santé.',
      },
      high: {
        label: 'Adiposité centrale élevée (0,6 ou plus)',
        text: 'Le NICE décrit cette catégorie comme indiquant un risque encore accru pour la santé.',
      },
    },
    message: 'Le message du NICE : essayez de garder votre tour de taille sous la moitié de votre taille, soit un rapport inférieur à 0,5.',
    halfHeight: (value, unit) => `La moitié de votre taille est ${value} ${unit}.`,
    appliesTo:
      'Le NICE indique que ces catégories peuvent servir pour les personnes dont l’IMC est inférieur à 35, de l’un et l’autre sexe et de toutes origines, y compris les adultes très musclés. Cet outil s’adresse aux adultes et ne connaît pas votre IMC.',
  },
  how: {
    title: 'Comment le calcul est fait',
    paragraphs: [
      'Le rapport tour de taille/taille est le tour de taille divisé par la taille (hauteur), dans la même unité. Par exemple, 96,5 cm ÷ 170 cm = 0,57 et 38 in ÷ 67 in = 0,57 ; le NICE donne ces deux exemples. L’outil arrondit le rapport à deux décimales, comme dans ces exemples.',
      'La recommandation NG246 du NICE (Prise en charge du surpoids et de l’obésité, 2025) classe l’adiposité centrale selon ce rapport. De 0,4 à 0,49 : adiposité centrale saine, n’indiquant pas de risque accru pour la santé. De 0,5 à 0,59 : adiposité centrale accrue, indiquant un risque accru. À partir de 0,6 : adiposité centrale élevée, indiquant un risque encore accru. Le NICE ne donne aucune catégorie sous 0,4. Les risques qu’il cite comprennent le diabète de type 2, l’hypertension et les maladies cardiovasculaires.',
      'Le NICE indique que ces catégories peuvent servir pour les personnes dont l’IMC est inférieur à 35, de l’un et l’autre sexe et de toutes origines, y compris les adultes très musclés. Il conseille d’utiliser le rapport en plus de l’IMC chez les adultes dont l’IMC est inférieur à 35, car les personnes dont l’IMC dépasse 35 ont presque toujours un rapport élevé.',
      'Le message simple du NICE est d’essayer de garder le tour de taille sous la moitié de la taille, soit un rapport inférieur à 0,5. Il encourage aussi les adultes dont l’IMC est inférieur à 35 à mesurer eux-mêmes leur rapport et à demander conseil à un professionnel de santé si la mesure indique un risque accru.',
      'Pour mesurer le tour de taille, le NICE indique de repérer le bas des côtes et le haut des hanches, de placer un mètre ruban autour de la taille à mi-chemin entre les deux (juste au-dessus du nombril) et d’expirer naturellement avant de prendre la mesure.',
    ],
  },
  limits: {
    title: 'Limites de ce calculateur',
    text: 'Le rapport vient de deux mesures et décrit la place du tour de taille par rapport à la taille. C’est une mesure de l’adiposité centrale, pas de la forme physique ni de la santé en général, et il ne dit rien d’une personne au-delà de ce chiffre. Les catégories du NICE s’adressent aux adultes, et l’outil ne connaît ni votre âge ni votre IMC : vérifiez qu’elles s’appliquent à vous. Le résultat est une information générale, pas un avis médical ni un diagnostic. Demandez conseil à un médecin ou à un autre professionnel de santé à propos de vos mesures, surtout si vous êtes enceinte, si vous avez moins de 18 ans, une maladie ou des antécédents de trouble du comportement alimentaire.',
  },
  faqTitle: 'Questions fréquentes',
  faq: [
    {
      question: 'Quel est un rapport tour de taille/taille sain ?',
      answer:
        'Le NICE appelle adiposité centrale saine un rapport de 0,4 à 0,49, n’indiquant pas de risque accru pour la santé. Son message simple est de garder le tour de taille sous la moitié de la taille, soit un rapport inférieur à 0,5.',
    },
    {
      question: 'Les mêmes catégories valent-elles pour les hommes, les femmes et toutes les origines ?',
      answer:
        'Le NICE indique que les classifications peuvent servir pour les personnes dont l’IMC est inférieur à 35, de l’un et l’autre sexe et de toutes origines, y compris les adultes très musclés. Son comité a constaté que les seuils issus des études individuelles se situaient en général autour de 0,5 pour toutes les origines et les deux sexes.',
    },
    {
      question: 'Pourquoi utiliser le rapport en plus de l’IMC ?',
      answer:
        'Le comité du NICE a noté que l’IMC n’est pas une mesure directe de l’adiposité centrale et que le rapport tour de taille/taille en donne une estimation plus fidèle, car il utilise le tour de taille. Le NICE conseille d’utiliser les deux chez les adultes dont l’IMC est inférieur à 35.',
    },
    {
      question: 'Que signifie un rapport de 0,5 ou plus ?',
      answer:
        'Le NICE décrit 0,5 à 0,59 comme indiquant un risque accru pour la santé et 0,6 ou plus comme un risque encore accru, et il encourage les personnes dont l’IMC est inférieur à 35 à demander conseil à un professionnel de santé si leur mesure indique un risque accru. L’outil ne peut pas dire ce que cela signifie pour vous ; un médecin le peut.',
    },
    {
      question: 'Où mesurer exactement le tour de taille ?',
      answer:
        'La méthode du NICE : repérez le bas des côtes et le haut des hanches, placez un mètre ruban autour de la taille à mi-chemin entre ces points, juste au-dessus du nombril, et expirez naturellement avant de lire le mètre. Mesurez votre taille (hauteur) dans la même unité.',
    },
  ],
};
