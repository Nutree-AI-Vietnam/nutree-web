import type { ProteinCopy } from '../types';

export const PROTEIN_FR: ProteinCopy = {
  metaTitle: 'Calculateur de protéines : besoin quotidien selon votre poids | Nutree',
  metaDescription:
    'Calculez vos protéines quotidiennes selon votre poids et votre profil : adulte, 65 ans et plus, ou entraînement pour construire et garder du muscle, avec des repères en g/kg sourcés.',
  h1: 'Calculateur de protéines',
  intro:
    'Saisissez votre poids et choisissez votre profil pour voir une fourchette de protéines par jour fondée sur des valeurs de référence nutritionnelles et une prise de position scientifique, avec les sources.',
  form: {
    legend: 'Vos informations',
    profile: 'Votre profil',
    profiles: {
      general: {
        label: "Adulte, sans entraînement régulier",
        hint: "Le niveau d'apport sûr pour les adultes en bonne santé : 0,83 g/kg par jour",
      },
      older: {
        label: '65 ans ou plus',
        hint: "Au moins 1,0–1,2 g/kg par jour ; au moins 1,2 g/kg si vous faites de l'exercice",
      },
      active: {
        label: 'Entraînement pour construire ou garder du muscle',
        hint: '1,4–2,0 g/kg par jour, selon la Société internationale de nutrition sportive (ISSN)',
      },
    },
    outOfRange: "L'outil s'adresse aux adultes pesant de 35 à 250 kg.",
  },
  result: {
    title: 'Votre estimation',
    perDay: 'Protéines par jour',
    grams: (low, high) => (low === high ? `environ ${low} g` : `${low}–${high} g`),
    perKg: 'Par kilogramme de poids',
    perKgValue: (low, high) => (low === high ? `${low} g/kg` : `${low}–${high} g/kg`),
    perMeal: 'Par repas',
    perMealValue: (grams) => `environ ${grams} g (0,25 g/kg), ou 20–40 g, toutes les 3 à 4 heures`,
    note: "Il s'agit d'une estimation des protéines totales de la journée, issues de l'alimentation. Demandez conseil à un médecin en cas de maladie rénale.",
  },
  how: {
    title: 'Comment il est calculé',
    paragraphs: [
      'Les protéines quotidiennes en grammes correspondent à votre poids en kilogrammes multiplié par la valeur en g/kg du profil choisi.',
      "Adultes en bonne santé : 0,83 g/kg par jour est le niveau d'apport sûr du rapport de la consultation d'experts FAO/OMS/UNU de 2007, suffisant pour 97,5 % des adultes en bonne santé. L'apport nutritionnel recommandé aux États-Unis est de 0,8 g/kg, chiffre que reprend l'article de l'ISSN.",
      "65 ans ou plus : le groupe PROT-AGE recommande en moyenne au moins 1,0–1,2 g/kg par jour, et au moins 1,2 g/kg pour celles et ceux qui font de l'exercice et sont par ailleurs actifs.",
      "Entraînement pour construire et garder du muscle : l'ISSN indique que 1,4–2,0 g/kg par jour suffisent. Par repas, sa recommandation générale est de 0,25 g de protéines de haute qualité par kg de poids, ou 20–40 g, idéalement répartis de façon régulière toutes les 3 à 4 heures dans la journée.",
    ],
  },
  limits: {
    title: "Limites de l'outil",
    text: "Le résultat est une information générale, pas un avis médical, et l'outil ne promet aucun résultat sur le poids ou le muscle. Il ne s'adresse pas aux moins de 18 ans. Si vous êtes enceinte, allaitez, ou avez une maladie rénale, une maladie du foie, un diabète ou un régime prescrit, demandez l'avis d'un médecin avant de modifier vos protéines : le groupe PROT-AGE note que les personnes atteintes d'une maladie rénale sévère, non dialysées, peuvent devoir limiter les protéines.",
  },
  faqTitle: 'Questions fréquentes',
  faq: [
    {
      question: 'De combien de protéines ai-je besoin par jour ?',
      answer:
        "Pour les adultes en bonne santé, le rapport FAO/OMS/UNU donne un niveau d'apport sûr de 0,83 g par kg de poids et par jour, soit environ 50 g pour une personne de 60 kg. Les personnes qui s'entraînent, les personnes âgées et celles qui mangent moins de calories peuvent avoir besoin de plus, comme l'indiquent les réponses suivantes.",
    },
    {
      question: 'De combien de protéines ai-je besoin pour construire du muscle ?',
      answer:
        "La Société internationale de nutrition sportive indique que 1,4–2,0 g de protéines par kg et par jour suffisent pour construire et garder du muscle chez les personnes qui s'entraînent. Pour 70 kg, cela fait environ 98–140 g par jour.",
    },
    {
      question: 'De combien de protéines les plus de 65 ans ont-ils besoin ?',
      answer:
        "Le groupe PROT-AGE recommande en moyenne au moins 1,0–1,2 g/kg par jour pour garder et retrouver la masse maigre et la fonction, et au moins 1,2 g/kg pour celles et ceux qui font de l'exercice et sont par ailleurs actifs. Les personnes atteintes d'une maladie rénale sévère doivent demander l'avis d'un médecin.",
    },
    {
      question: 'Comment répartir les protéines entre les repas ?',
      answer:
        "La recommandation générale de l'ISSN par repas est de 0,25 g de protéines de haute qualité par kg de poids, ou 20–40 g, idéalement répartis régulièrement toutes les 3 à 4 heures. L'outil l'affiche pour le profil qui s'entraîne.",
    },
    {
      question: 'Un régime riche en protéines est-il sûr ?',
      answer:
        "L'outil n'utilise que les repères sourcés ci-dessus et ne conseille pas d'en manger davantage. En cas de maladie rénale, de maladie du foie ou de diabète, ou si vous êtes enceinte ou allaitez, demandez l'avis d'un médecin avant d'augmenter vos protéines.",
    },
  ],
};
