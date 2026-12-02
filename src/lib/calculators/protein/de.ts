import type { ProteinCopy } from '../types';

export const PROTEIN_DE: ProteinCopy = {
  metaTitle: 'Proteinrechner: Eiweißbedarf pro Tag nach Körpergewicht | Nutree',
  metaDescription:
    'Berechne deinen täglichen Proteinbedarf nach Körpergewicht und Gruppe: Erwachsene, ab 65 Jahren oder Training für Muskelaufbau und -erhalt, mit g/kg-Richtwerten samt Quellen.',
  h1: 'Proteinrechner',
  intro:
    'Gib dein Gewicht ein und wähle deine Gruppe, um einen Tagesbereich für Protein zu sehen, der auf Referenzwerten und einem wissenschaftlichen Positionspapier beruht, mit Quellen.',
  form: {
    legend: 'Deine Angaben',
    profile: 'Deine Gruppe',
    profiles: {
      general: {
        label: 'Erwachsene, kein regelmäßiges Training',
        hint: 'Die sichere Zufuhr für gesunde Erwachsene: 0,83 g/kg pro Tag',
      },
      older: {
        label: '65 Jahre oder älter',
        hint: 'Mindestens 1,0–1,2 g/kg pro Tag; mindestens 1,2 g/kg bei Bewegung',
      },
      active: {
        label: 'Training für Muskelaufbau oder -erhalt',
        hint: '1,4–2,0 g/kg pro Tag laut International Society of Sports Nutrition (ISSN)',
      },
    },
    outOfRange: 'Das Tool ist für Erwachsene mit 35–250 kg Körpergewicht.',
  },
  result: {
    title: 'Deine Schätzung',
    perDay: 'Protein pro Tag',
    grams: (low, high) => (low === high ? `etwa ${low} g` : `${low}–${high} g`),
    perKg: 'Pro Kilogramm Körpergewicht',
    perKgValue: (low, high) => (low === high ? `${low} g/kg` : `${low}–${high} g/kg`),
    perMeal: 'Pro Mahlzeit',
    perMealValue: (grams) => `etwa ${grams} g (0,25 g/kg) oder 20–40 g, alle 3–4 Stunden`,
    note: 'Das ist eine Schätzung des gesamten Proteins des Tages aus Lebensmitteln. Frage bei einer Nierenerkrankung eine Ärztin oder einen Arzt.',
  },
  how: {
    title: 'So wird gerechnet',
    paragraphs: [
      'Das tägliche Protein in Gramm ist dein Gewicht in Kilogramm mal dem g/kg-Wert der gewählten Gruppe.',
      'Gesunde Erwachsene: 0,83 g/kg pro Tag ist die sichere Zufuhr im Bericht der FAO/WHO/UNU-Expertenkonsultation von 2007 und reicht für 97,5 % der gesunden Erwachsenen. Der empfohlene Tagesbedarf (RDA) in den USA liegt bei 0,8 g/kg, eine Zahl, die das ISSN-Papier wiedergibt.',
      'Ab 65 Jahren: Die PROT-AGE-Studiengruppe empfiehlt im Durchschnitt mindestens 1,0–1,2 g/kg pro Tag und mindestens 1,2 g/kg für Menschen, die Sport treiben und sonst aktiv sind.',
      'Training für Muskelaufbau und -erhalt: Die ISSN nennt 1,4–2,0 g/kg pro Tag als ausreichend. Pro Mahlzeit empfiehlt sie allgemein 0,25 g hochwertiges Protein pro kg Körpergewicht oder 20–40 g, idealerweise gleichmäßig über den Tag verteilt alle 3–4 Stunden.',
    ],
  },
  limits: {
    title: 'Grenzen des Tools',
    text: 'Das Ergebnis ist eine allgemeine Information, keine medizinische Beratung, und das Tool verspricht kein Ergebnis bei Gewicht oder Muskeln. Es ist nicht für unter 18-Jährige gedacht. Bei Schwangerschaft, Stillzeit, Nieren- oder Lebererkrankung, Diabetes oder verordneter Diät frage vor einer Änderung der Proteinmenge eine Ärztin oder einen Arzt: Die PROT-AGE-Gruppe weist darauf hin, dass Menschen mit schwerer Nierenerkrankung ohne Dialyse Protein womöglich begrenzen müssen.',
  },
  faqTitle: 'Häufige Fragen',
  faq: [
    {
      question: 'Wie viel Protein brauche ich pro Tag?',
      answer:
        'Für gesunde Erwachsene nennt der FAO/WHO/UNU-Bericht eine sichere Zufuhr von 0,83 g pro kg Körpergewicht und Tag, etwa 50 g bei 60 kg. Wer trainiert, ältere Menschen und Menschen mit weniger Kalorien brauchen womöglich mehr, wie die folgenden Antworten zeigen.',
    },
    {
      question: 'Wie viel Protein brauche ich für den Muskelaufbau?',
      answer:
        'Die International Society of Sports Nutrition nennt 1,4–2,0 g Protein pro kg und Tag als ausreichend, um bei Trainierenden Muskeln aufzubauen und zu erhalten. Bei 70 kg sind das etwa 98–140 g pro Tag.',
    },
    {
      question: 'Wie viel Protein brauchen Menschen über 65?',
      answer:
        'Die PROT-AGE-Studiengruppe empfiehlt im Durchschnitt mindestens 1,0–1,2 g/kg pro Tag, um fettfreie Masse und Funktion zu erhalten und wiederzugewinnen, und mindestens 1,2 g/kg für Menschen, die Sport treiben und sonst aktiv sind. Bei schwerer Nierenerkrankung bitte ärztlich nachfragen.',
    },
    {
      question: 'Wie verteile ich das Protein auf die Mahlzeiten?',
      answer:
        'Die allgemeine ISSN-Empfehlung pro Mahlzeit ist 0,25 g hochwertiges Protein pro kg Körpergewicht oder 20–40 g, idealerweise gleichmäßig alle 3–4 Stunden. Das Tool zeigt dies für die Trainingsgruppe an.',
    },
    {
      question: 'Ist eine eiweißreiche Ernährung sicher?',
      answer:
        'Das Tool nutzt nur die oben genannten Richtwerte mit Quelle und rät nicht, mehr zu essen. Bei Nieren- oder Lebererkrankung oder Diabetes sowie in Schwangerschaft und Stillzeit frage vor einer höheren Proteinzufuhr eine Ärztin oder einen Arzt.',
    },
  ],
};
