import type { CaloriesBurnedCopy } from './types';

export const CALORIES_BURNED_FR: CaloriesBurnedCopy = {
  metaTitle: 'Calculateur de calories brûlées : par activité | Nutree',
  metaDescription:
    'Estimez les calories brûlées en marchant, courant, pédalant ou nageant selon votre poids et la durée, avec les valeurs MET du Compendium of Physical Activities.',
  h1: 'Calculateur de calories brûlées',
  intro:
    'Saisissez votre poids, choisissez une activité et la durée pour voir les calories de la séance et d’une heure, calculées à partir de la valeur MET de l’activité dans le Compendium of Physical Activities.',
  form: {
    legend: 'Vos données',
    activity: 'Activité',
    minutes: 'Minutes',
    outOfRange: 'L’outil accepte un poids de 35 à 250 kg (77–551 lb) et une durée de 1 à 600 minutes.',
  },
  activities: {
    'walking-moderate': 'Marche à allure modérée, 4,5–5,5 km/h (2,8–3,4 mph)',
    'walking-brisk': 'Marche rapide, 5,6–6,3 km/h (3,5–3,9 mph)',
    'walking-very-brisk': 'Marche très rapide, 6,4–7,1 km/h (4,0–4,4 mph)',
    hiking: 'Randonnée à travers champs',
    stairs: 'Montée d’escaliers',
    'running-easy': 'Course à pied, 8,0–8,4 km/h (5,0–5,2 mph)',
    'running-moderate': 'Course à pied, 9,7–10,1 km/h (6,0–6,3 mph)',
    'running-fast': 'Course à pied, 10,8 km/h (6,7 mph)',
    'cycling-leisure': 'Vélo de loisir, moins de 16 km/h (10 mph)',
    'cycling-moderate': 'Vélo, 19–22 km/h (12–13,9 mph), effort modéré',
    'swimming-easy': 'Natation, crawl en longueurs, lent, loisir',
    'swimming-fast': 'Natation, crawl, vitesse moyenne, effort soutenu',
    strength: 'Musculation, plusieurs exercices, 8 à 15 répétitions',
    yoga: 'Yoga hatha',
    housework: 'Ménage, nettoyage général',
    dancing: 'Danse de salon de loisir (valse, foxtrot, swing)',
  },
  result: {
    title: 'Votre résultat',
    session: 'Calories de cette séance',
    perHour: 'Calories pour une heure',
    kcal: 'kcal',
    metLine: (met, code) => `Valeur MET ${met}, code du Compendium ${code}`,
    restNote: 'Le chiffre inclut les calories que votre corps aurait de toute façon dépensées au repos pendant ce temps.',
    averageNote: 'Les valeurs MET décrivent un adulte moyen ; votre propre chiffre peut donc être plus élevé ou plus bas.',
  },
  how: {
    title: 'Comment c’est calculé',
    paragraphs: [
      'Le calculateur utilise la méthode MET : calories = MET × poids en kilogrammes × durée en heures. Un MET est un multiple de la dépense d’énergie au repos, et le site du Compendium donne l’équivalence 1 MET = 1 kcal par kg et par heure. Sa formule par minute (MET × 3,5 × poids ÷ 200) donne un résultat supérieur d’environ 5 % ; cette page utilise le chiffre rond de 1.',
      'La valeur MET et le code de chaque activité viennent du 2024 Adult Compendium of Physical Activities, une mise à jour du Compendium de 2011 (Ainsworth et collègues), créé pour rendre les résultats comparables d’une étude à l’autre et utilisé pour quantifier le coût énergétique de l’activité physique chez l’adulte. Par exemple, marcher à plat à 3,5–3,9 mph correspond au code 17200 avec une valeur MET de 4,8 ; pour 70 kg pendant 30 minutes, cela donne 4,8 × 70 × 0,5 = 168 kcal.',
      'Pour lire le résultat : le premier chiffre concerne votre séance, et le second montre ce que donnerait une heure complète de la même activité à votre poids. La valeur MET correspond à l’activité telle que le Compendium la décrit ; une autre allure ou un autre effort donne donc un autre chiffre. Les vitesses de marche et de course s’entendent sur un sol plat et ferme.',
      'Le chiffre compte toute l’énergie dépensée pendant l’activité, y compris les calories que le corps aurait de toute façon utilisées au repos pendant ce temps. Ce n’est pas l’énergie supplémentaire apportée par l’activité.',
    ],
  },
  limits: {
    title: 'Limites de l’outil',
    text: 'Les valeurs du Compendium décrivent un adulte moyen de 19 à 59 ans qui pratique l’activité, et le Compendium ne les corrige ni pour l’âge, ni pour la masse corporelle, ni pour le sexe ; son site indique que les valeurs MET standard sous-estiment souvent la dépense d’énergie mesurée, et davantage chez les personnes plus âgées ou de masse corporelle plus élevée. L’effort réel varie aussi selon la vitesse, la pente, la technique et la condition physique, alors que le tableau donne une seule valeur par activité décrite ; considérez donc le résultat comme une estimation. L’outil s’adresse aux adultes ; il ne convient pas aux enfants et aux adolescents ni aux femmes enceintes. Le résultat est une information générale, pas un conseil médical, un diagnostic ni un plan de poids ou d’alimentation. Demandez l’avis d’un médecin avant de commencer ou d’augmenter l’exercice, surtout si vous êtes enceinte, si vous avez moins de 18 ans, une maladie ou une maladie cardiaque.',
  },
  faqTitle: 'Questions fréquentes',
  faq: [
    {
      question: 'Combien de calories brûle une marche de 30 minutes ?',
      answer:
        'Cela dépend de votre poids et de l’allure. Avec 70 kg, une marche rapide à 3,5–3,9 mph (MET 4,8) donne 4,8 × 70 × 0,5 = 168 kcal en 30 minutes ; au même poids, une allure modérée de 2,8–3,4 mph (MET 3,8) donne 133 kcal.',
    },
    {
      question: 'Qu’est-ce qu’un MET ?',
      answer:
        'Un MET est un équivalent métabolique, un multiple de la dépense d’énergie au repos. Le site du Compendium le définit comme 3,5 ml d’oxygène par kg et par minute et convertit 1 MET en environ 1 kcal par kg et par heure ; une activité de valeur MET 6 est donc comptée comme dépensant six fois l’énergie du repos.',
    },
    {
      question: 'Le résultat inclut-il les calories que je dépenserais de toute façon au repos ?',
      answer:
        'Oui. MET × poids × durée compte toute l’énergie dépensée pendant l’activité, y compris ce que le corps aurait utilisé au repos pendant le même temps. Cet outil ne retranche pas la part du repos pour n’afficher que l’énergie supplémentaire de l’activité.',
    },
    {
      question: 'Pourquoi mon chiffre réel peut-il différer du résultat ?',
      answer:
        'Le Compendium donne une seule valeur MET par activité décrite, mais la dépense réelle dépend aussi de la vitesse, de la pente, de la technique, de la condition physique, de l’âge et du sexe. Le site du Compendium indique que les valeurs MET standard sous-estiment souvent la dépense d’énergie mesurée ; considérez donc le résultat comme une estimation.',
    },
    {
      question: 'Pourquoi seulement ces activités ?',
      answer:
        'La page propose seize activités courantes, chacune tirée d’une ligne du 2024 Adult Compendium, avec son code affiché dans le résultat. Une activité n’est listée que si sa valeur a pu être lue dans le tableau.',
    },
  ],
};
