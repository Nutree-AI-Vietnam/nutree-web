import type { BmrCopy } from './types';

export const BMR_FR: BmrCopy = {
  metaTitle: 'Calculateur de métabolisme de base : 3 équations | Nutree',
  metaDescription:
    'Estimez votre métabolisme de base avec Mifflin-St Jeor, Harris-Benedict révisée et, avec le taux de masse grasse, Katch-McArdle, côte à côte et avec sources.',
  h1: 'Calculateur de métabolisme de base (MB)',
  intro:
    'Saisissez vos informations pour voir votre métabolisme de base (MB), l’énergie que votre corps dépense au repos, selon trois équations publiées côte à côte.',
  form: {
    legend: 'Vos informations',
    bodyFat: 'Masse grasse (facultatif)',
    bodyFatHint: 'Seule l’équation de Katch-McArdle l’utilise. Laissez le champ vide pour voir les deux autres.',
    bodyFatInvalid: 'La masse grasse doit être comprise entre 3 % et 60 %. La valeur de Katch-McArdle n’est pas affichée.',
    outOfRange: 'L’outil s’adresse aux adultes de 18 à 80 ans, de 130 à 220 cm et de 35 à 250 kg.',
  },
  result: {
    title: 'Votre résultat',
    perDay: 'kcal/jour',
    mifflin: 'Mifflin-St Jeor',
    mifflinNote: 'L’équation qu’utilise le calculateur de TDEE.',
    harris: 'Harris-Benedict révisée',
    harrisNote: 'Roza et Shizgal, 1984.',
    katch: 'Katch-McArdle',
    katchNote: 'Utilise votre masse maigre : le poids moins la masse grasse.',
    katchMissing: 'Saisissez votre masse grasse pour voir celle-ci.',
    why: 'Les équations diffèrent parce que chacune a été ajustée sur un groupe de personnes différent et utilise des données différentes : deux utilisent le sexe, l’âge, la taille et le poids, alors que Katch-McArdle n’utilise que la masse maigre. Mifflin et ses collègues (1990) ont aussi constaté que les équations d’origine de Harris-Benedict, de 1919, surestimaient de 5 % l’énergie de repos mesurée dans leur échantillon.',
    next: { before: 'Pour vos besoins totaux de la journée, utilisez le ', after: '.' },
  },
  how: {
    title: 'Comment c’est calculé',
    paragraphs: [
      'Le MB est l’énergie que le corps dépense au repos complet. Cette page présente trois équations publiées pour l’estimer, afin que vous voyiez à quel point elles diffèrent.',
      'Mifflin-St Jeor (Mifflin et al., 1990) a été établie à partir de 498 adultes en bonne santé de 19 à 78 ans, dont l’énergie de repos a été mesurée par calorimétrie indirecte : 10 × poids (kg) + 6,25 × taille (cm) − 5 × âge (années), puis +5 pour les hommes ou −161 pour les femmes. C’est l’équation qu’utilise le calculateur de TDEE, donc les deux pages affichent le même chiffre.',
      'L’équation de Harris-Benedict révisée (Roza et Shizgal, 1984) a réajusté les équations d’origine de 1919 sur 337 personnes. Pour les hommes, c’est 88,362 + 13,397 × poids + 4,799 × taille − 5,677 × âge ; pour les femmes, 447,593 + 9,247 × poids + 3,098 × taille − 4,330 × âge, avec le poids en kg et la taille en cm. Les auteurs indiquent qu’elle estime la dépense énergétique de repos d’un sujet normal avec une précision de 14 %.',
      'Katch-McArdle est 370 + 21,6 × masse maigre (kg). La masse maigre est votre poids moins la part de masse grasse que vous saisissez. Elle n’a pas de terme pour le sexe ou l’âge, donc elle vaut ce que vaut votre chiffre de masse grasse : une estimation faussée passe directement dans le résultat.',
      'Pour lire le résultat : les trois nombres estiment la même chose, en kcal par jour, arrondis à 10 près, et ils ne coïncideront pas exactement. Le MB n’est pas ce que vous mangez en une journée ; l’énergie totale quotidienne comprend aussi l’activité, que le calculateur de TDEE ajoute.',
    ],
  },
  limits: {
    title: 'Limites de ce calculateur',
    text: 'Tous les chiffres sont des estimations. Les équations ont été ajustées sur des groupes d’adultes, donc l’énergie de repos réelle d’une personne peut différer ; Roza et Shizgal indiquent une précision de 14 % pour la leur. Katch-McArdle dépend de votre chiffre de masse grasse, qui est lui-même une estimation. L’outil s’adresse aux adultes ; il ne convient pas aux enfants et aux adolescents, aux femmes enceintes ou qui allaitent, ni aux personnes ayant une maladie. Le résultat est une information générale, pas un avis médical ni un diagnostic. Demandez conseil à un médecin ou à un diététicien avant de changer votre alimentation, surtout si vous êtes enceinte, avez moins de 18 ans, avez une maladie ou avez eu un trouble des conduites alimentaires.',
  },
  faqTitle: 'Questions fréquentes',
  faq: [
    {
      question: 'Qu’est-ce que le métabolisme de base ?',
      answer:
        'Le métabolisme de base est l’énergie que le corps dépense au repos. Les équations de cette page l’estiment en kcal par jour à partir du sexe, de l’âge, de la taille et du poids, ou de la masse maigre.',
    },
    {
      question: 'Quelle équation le calculateur de TDEE utilise-t-il ?',
      answer:
        'Mifflin-St Jeor. Le MB affiché ici pour cette équation est le chiffre dont part le calculateur de TDEE avant d’appliquer un niveau d’activité.',
    },
    {
      question: 'Pourquoi les trois résultats diffèrent-ils ?',
      answer:
        'Chaque équation a été ajustée sur des personnes différentes et utilise des données différentes. Mifflin-St Jeor (498 adultes, 1990) et Harris-Benedict révisée (337 personnes, 1984) utilisent le sexe, l’âge, la taille et le poids ; Katch-McArdle n’utilise que la masse maigre. Les trois nombres coïncident rarement exactement, et aucun n’est une mesure de votre propre corps.',
    },
    {
      question: 'Dois-je saisir ma masse grasse ?',
      answer:
        'Non. Sans elle, vous obtenez les deux premières équations. Avec elle, la page ajoute Katch-McArdle, qui utilise la masse maigre, et cette valeur vaut ce que vaut votre estimation de masse grasse.',
    },
    {
      question: 'Le MB est-il le nombre de calories que je dois manger ?',
      answer:
        'Non. Le MB est l’énergie au repos. L’énergie totale quotidienne comprend aussi l’activité, et ce que vous mangez dépend de votre situation ; le calculateur de TDEE ajoute un niveau d’activité au chiffre de Mifflin-St Jeor. Cette page donne une information, pas un plan.',
    },
  ],
};
