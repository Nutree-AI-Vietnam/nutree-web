import type { WaterIntakeCopy } from './types';

export const WATER_INTAKE_DE: WaterIntakeCopy = {
  metaTitle: 'Wasserbedarf-Rechner: Referenzwerte EFSA und USA | Nutree',
  metaDescription:
    'Angemessene Gesamtwasserzufuhr pro Tag nach EFSA und US National Academies nebeneinander, nach Gruppe und in Litern und Gläsern.',
  h1: 'Wasserbedarf-Rechner',
  intro:
    'Wähle deine Gruppe und sieh die angemessene Zufuhr an Gesamtwasser pro Tag nach zwei veröffentlichten Referenzen nebeneinander: der EFSA in Europa und den National Academies in den USA.',
  form: {
    legend: 'Deine Angaben',
    group: 'Gruppe',
    groups: { woman: 'Frau', man: 'Mann', pregnant: 'Schwangere', breastfeeding: 'Stillende' },
    reference: 'Anzuzeigende Referenz',
    references: { both: 'Beide nebeneinander', efsa: 'EFSA (Europa)', nam: 'National Academies (USA)' },
    adultsOnly: 'Die Werte gelten für Erwachsene (EFSA: ab 18 Jahren). Kinder und Jugendliche haben andere Werte, die diese Seite nicht zeigt.',
  },
  result: {
    title: 'Referenzwerte',
    efsaTitle: 'EFSA, Europäische Behörde für Lebensmittelsicherheit (2010)',
    efsaNote: 'Angemessene Zufuhr an Gesamtwasser: Trinkwasser, andere Getränke und das Wasser in Lebensmitteln.',
    namTitle: 'US-amerikanische National Academies (2004)',
    namNote: 'Angemessene Zufuhr an Gesamtwasser für gesunde, wenig aktive Menschen in gemäßigtem Klima.',
    total: 'Gesamtwasser pro Tag',
    litres: (litres) => `${litres} l`,
    drinksShare: (percent) => `Aus Getränken (etwa ${percent} %)`,
    drinks: 'In Gläsern',
    glasses: (glasses, ml) => `Etwa ${glasses} Gläser à ${ml} ml`,
    efsaNoSplit: 'Diese Seite teilt den Wert der EFSA nicht in Getränke und Lebensmittel auf.',
    namNotShown: 'Diese Seite zeigt keinen Wert der National Academies für Schwangerschaft oder Stillzeit.',
    heatNote:
      'Der Wasserbedarf steigt bei Hitze und bei Bewegung. Diese Werte decken solche Fälle nicht ab, und diese Seite nennt dafür keine Zahl.',
  },
  how: {
    title: 'So funktioniert es',
    paragraphs: [
      'Diese Seite rechnet nicht mit deinem Körpergewicht oder deiner Aktivität. Sie zeigt zwei veröffentlichte angemessene Zufuhrmengen für die gewählte Gruppe nebeneinander, damit du siehst, dass Behörden unterschiedliche Zahlen nennen.',
      'Die EFSA (2010) legt für Erwachsene ab 18 Jahren eine angemessene Zufuhr an Gesamtwasser von 2,0 l pro Tag für Frauen und 2,5 l für Männer fest, 2,3 l in der Schwangerschaft und 2,7 l in der Stillzeit. Die Tabelle der EFSA nennt als Inhalt Wasser aus Getränken aller Art, einschließlich Trink- und Mineralwasser, und die Feuchtigkeit aus Lebensmitteln.',
      'Die US-amerikanischen National Academies (2004) nennen etwa 2,7 l Gesamtwasser pro Tag für Frauen und 3,7 l für Männer, für gesunde, wenig aktive Menschen in gemäßigtem Klima. Sie geben an, dass etwa 80 Prozent des Gesamtwassers aus Trinkwasser und Getränken stammen, auch koffeinhaltigen, und die übrigen 20 Prozent aus Lebensmitteln. Die Seite wendet diesen Anteil an, um nur die Getränke zu zeigen: 80 % von 2,7 l sind 2,2 l und 80 % von 3,7 l sind 3,0 l.',
      'Ein Glas sind 250 ml, eine für diese Seite gewählte Größe. Allein an Getränken sind 2,2 l etwa 9 Gläser und 3,0 l etwa 12 Gläser.',
      'So liest du das Ergebnis: Die Zahlen der National Academies sind höher als die der EFSA. Diese Seite sagt nicht, welche richtig ist; sie zeigt beide, damit du die Spanne siehst. Beides sind Gesamtmengen einschließlich Lebensmitteln, kein Ziel für Getränke allein.',
    ],
  },
  limits: {
    title: 'Grenzen dieses Rechners',
    text: 'Das sind Referenzwerte für gesunde Erwachsene, kein Ziel und keine Verordnung. Sie beschreiben das Gesamtwasser aus Getränken und Lebensmitteln zusammen, nicht aus Getränken allein. Der Wasserbedarf steigt bei Hitze und bei Bewegung, und diese Seite nennt dafür keine Zahl. Kinder, Jugendliche und Menschen mit einer Erkrankung können andere Bedürfnisse haben. Das Ergebnis ist eine allgemeine Information, keine medizinische Beratung und keine Diagnose. Frage eine Ärztin, einen Arzt oder eine Ernährungsfachkraft, wie viel du trinken solltest, besonders wenn du schwanger bist, unter 18 bist, eine Erkrankung hast oder früher eine Essstörung hattest.',
  },
  faqTitle: 'Häufige Fragen',
  faq: [
    {
      question: 'Wie viel Wasser sollte ich am Tag trinken?',
      answer:
        'Diese Seite legt kein persönliches Ziel fest. Die angemessene Zufuhr an Gesamtwasser der EFSA beträgt 2,0 l pro Tag für Frauen und 2,5 l für Männer, die der US-amerikanischen National Academies etwa 2,7 l und 3,7 l. Diese Zahlen schließen das Wasser aus Lebensmitteln ein, Getränke allein machen also weniger aus: Die National Academies geben an, dass etwa 80 Prozent des Gesamtwassers aus Getränken stammen.',
    },
    {
      question: 'Warum nennen EFSA und National Academies unterschiedliche Zahlen?',
      answer:
        'Es sind getrennte Bewertungen getrennter Einrichtungen, und die Zahlen der National Academies sind höher als die der EFSA. Diese Seite sagt nicht, welche richtig ist; sie zeigt beide. Nimm jede als Referenz, nicht als Regel für deinen eigenen Körper.',
    },
    {
      question: 'Zählen Kaffee und Tee mit?',
      answer:
        'Die National Academies geben an, dass etwa 80 Prozent des Gesamtwassers aus Trinkwasser und Getränken stammen, auch koffeinhaltigen. Die Tabelle der EFSA zählt Wasser aus Getränken aller Art. Beide rechnen Getränke zum Gesamtwasser.',
    },
    {
      question: 'Brauche ich mehr Wasser bei Sport oder Hitze?',
      answer:
        'Ja, der Wasserbedarf steigt bei Hitze und bei Bewegung. Die National Academies geben an, dass sehr aktive Menschen und Menschen in heißem Klima mehr als ihre Zahlen brauchen können. Diese Seite nennt dafür keine Zahl.',
    },
    {
      question: 'Gelten in Schwangerschaft und Stillzeit andere Werte?',
      answer:
        'Die angemessene Zufuhr der EFSA beträgt 2,3 l pro Tag in der Schwangerschaft und 2,7 l in der Stillzeit, gegenüber 2,0 l für andere Frauen. Diese Seite zeigt keinen Wert der National Academies für diese Gruppen. Frage deine Ärztin, deinen Arzt oder deine Hebamme, was für dich passt.',
    },
  ],
};
