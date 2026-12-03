import type { MacroCopy } from './types';

export const MACRO_DE: MacroCopy = {
  metaTitle: 'Makro-Rechner: Eiweiß, Kohlenhydrate, Fett in Gramm | Nutree',
  metaDescription:
    'Verteile deine Tageskalorien je nach Ziel auf Gramm Eiweiß, Kohlenhydrate und Fett und vergleiche jedes mit den Bereichen für Erwachsene, mit Quellen.',
  h1: 'Makro-Rechner',
  intro:
    'Gib deine Tageskalorien und dein Gewicht ein und wähle ein Ziel, dann siehst du Gramm und Prozentanteile von Eiweiß, Kohlenhydraten und Fett, verglichen mit den Bereichen für Erwachsene.',
  form: {
    legend: 'Deine Angaben',
    calories: 'Kalorien pro Tag',
    caloriesUnit: 'kcal',
    calorieHelp: { before: 'Du kennst deine Tageskalorien nicht? Probiere den ', between: ' oder den ', after: '.' },
    goal: 'Ziel',
    goalOptions: {
      maintain: { label: 'Halten', hint: 'Eiweiß mit 0,83 g pro kg Körpergewicht, der sicheren Zufuhr für Erwachsene laut FAO/WHO/UNU-Bericht.' },
      lose: { label: 'Fett abbauen', hint: 'Eiweiß mit 2,0 g pro kg, dem oberen Ende des Bereichs von 1,4–2,0 g/kg, den die ISSN für Trainierende nennt.' },
      build: { label: 'Muskeln aufbauen', hint: 'Eiweiß mit 1,7 g pro kg, der Mitte desselben Bereichs von 1,4–2,0 g/kg.' },
    },
    outOfRange: 'Das Tool ist für Erwachsene: 1.000–6.000 kcal pro Tag und 35–250 kg Körpergewicht.',
  },
  result: {
    title: 'Dein Ergebnis',
    protein: 'Eiweiß',
    carbs: 'Kohlenhydrate',
    fat: 'Fett',
    gramsValue: (grams) => `${grams} g`,
    percentValue: (percent) => `${percent} % der Kalorien`,
    range: (low, high) => `Bereich für Erwachsene ${low}–${high} %`,
    status: { below: 'darunter', within: 'innerhalb', above: 'darüber' },
    proteinBasis: (perKg) => `Eiweiß ist auf ${perKg} g pro kg Körpergewicht gesetzt und mit 4 kcal pro Gramm gerechnet.`,
    fatBasis: (fatPercent) =>
      `Fett ist auf ${fatPercent} % der Kalorien gesetzt und mit 9 kcal pro Gramm gerechnet. Die Kohlenhydrate bekommen den Rest, mit 4 kcal pro Gramm.`,
    outsideNote:
      'Bei diesem Ziel und dieser Kalorienmenge liegt mindestens ein Makronährstoff außerhalb des Bereichs für Erwachsene der amerikanischen National Academies. Das Tool zeigt die Zahlen, wie sie sind, und biegt sie nicht zurecht.',
    allCaloriesNote:
      'Das Eiweiß für dieses Körpergewicht würde alle Kalorien verbrauchen, sodass für Fett und Kohlenhydrate wenig oder nichts bleibt. Prüfe die Kalorien und das eingegebene Gewicht.',
  },
  how: {
    title: 'So wird gerechnet',
    paragraphs: [
      'Das Tool rechnet die Energie mit den allgemeinen Atwater-Faktoren: 4 kcal pro Gramm Eiweiß, 4 kcal pro Gramm Kohlenhydrate und 9 kcal pro Gramm Fett (FAO, 2003). Die Gramm je Makronährstoff sind die ihm zugeteilten Kalorien geteilt durch seinen Faktor.',
      'Eiweiß wird pro Kilogramm Körpergewicht festgelegt, mit denselben Werten wie im Eiweißrechner. Bei „Halten“ sind es 0,83 g/kg, der sichere Zufuhrwert für Erwachsene aus dem WHO Technical Report Series 935. Bei „Fett abbauen“ und „Muskeln aufbauen“ stammt der Wert aus dem Bereich von 1,4–2,0 g/kg, den die International Society of Sports Nutrition (ISSN) für Trainierende nennt: das obere Ende, 2,0 g/kg, zum Fettabbau, weil die ISSN schreibt, wer die Energiezufuhr einschränkt, könne mehr als die niedrigeren Werte brauchen, und die Mitte, 1,7 g/kg, für den Muskelaufbau. Die Seite fügt keinen eigenen Eiweißwert hinzu.',
      'Fett wird auf 25 % der Kalorien gesetzt, einen Wert, den dieses Tool innerhalb des Bereichs von 20–35 % für Erwachsene gewählt hat; die Kohlenhydrate bekommen den Rest. Die 25 % sind eine Entscheidung für diese Seite, keine Empfehlung einer Quelle.',
      'So liest du das Ergebnis: Für Erwachsene ab 19 Jahren nennen die Dietary Guidelines for Americans 2020–2025 die Bereiche der National Academies mit 10–35 % der Kalorien aus Eiweiß, 45–65 % aus Kohlenhydraten und 20–35 % aus Fett. Jede Zeile sagt, ob dein Wert darunter, innerhalb oder darüber liegt. Beim Ziel Fettabbau und wenigen Kalorien kann das Eiweiß zum Beispiel über 35 % steigen und die Kohlenhydrate unter 45 % fallen. Das Tool sagt es, statt es zu verbergen.',
      'Die Gramm sind auf ganze Gramm und die Prozente auf ganze Prozent gerundet; die drei Prozentwerte ergeben 100.',
    ],
  },
  limits: {
    title: 'Grenzen dieses Rechners',
    text: 'Diese Zahlen sind Schätzungen für gesunde Erwachsene, kein Ernährungsplan. Das Eiweiß pro Kilogramm stammt aus Bereichen für Erwachsene allgemein und für Trainierende, und das Körpergewicht allein erfasst weder Alter noch Körperzusammensetzung noch Training. Der Fettanteil von 25 % ist eine Entscheidung für diese Seite. Die Bereiche gelten für Erwachsene; für Kinder und Jugendliche gelten sie nicht, und Schwangere oder Stillende haben andere Bedürfnisse. Das Ergebnis ist eine allgemeine Information, keine medizinische Beratung und keine Diagnose. Sprich mit einer Ärztin, einem Arzt oder einer Ernährungsfachkraft, bevor du deine Ernährung änderst, besonders wenn du schwanger bist, unter 18 bist, eine Erkrankung hast oder früher eine Essstörung hattest.',
  },
  faqTitle: 'Häufige Fragen',
  faq: [
    {
      question: 'Wie viele Kalorien hat ein Gramm Eiweiß, Kohlenhydrate und Fett?',
      answer:
        'Die allgemeinen Atwater-Faktoren, die das Tool nutzt, sind 4 kcal pro Gramm Eiweiß und Kohlenhydrate und 9 kcal pro Gramm Fett. Die FAO (2003) nennt sie mit 17 kJ/g (4,0 kcal/g) und 37 kJ/g (9,0 kcal/g) und beschreibt auch genauere Faktoren für einzelne Lebensmittel.',
    },
    {
      question: 'Welche Bereiche gelten für Makronährstoffe bei Erwachsenen?',
      answer:
        'Für Erwachsene ab 19 Jahren nennen die Dietary Guidelines for Americans 2020–2025 die Bereiche der National Academies mit 10–35 % der Kalorien aus Eiweiß, 45–65 % aus Kohlenhydraten und 20–35 % aus Fett. Das Tool vergleicht jedes Ergebnis damit.',
    },
    {
      question: 'Woher stammt der Eiweißwert?',
      answer:
        'Aus denselben Quellen wie der Eiweißrechner: 0,83 g pro kg für Erwachsene (WHO Technical Report Series 935) und 1,4–2,0 g pro kg für Trainierende (ISSN-Positionspapier, 2017). Die ISSN fügt hinzu, wer die Energiezufuhr einschränkt, könne mehr als das untere Ende dieses Bereichs brauchen; das Tool geht nicht über 2,0 g/kg hinaus.',
    },
    {
      question: 'Warum zeigt mein Ergebnis einen Makronährstoff außerhalb des Bereichs?',
      answer:
        'Weil das Eiweiß nach deinem Körpergewicht festgelegt wird, nicht nach einem Prozentsatz. Sind deine Kalorien für dein Gewicht niedrig, macht dieses Eiweiß einen großen Teil aus und die Kohlenhydrate werden eng; sind sie hoch, kann das Eiweiß nur ein kleiner Teil sein. Das Tool zeigt das Ergebnis, wie es ist, und markiert es.',
    },
    {
      question: 'Ich kenne meine Tageskalorien nicht. Was soll ich eintragen?',
      answer:
        'Schätze sie mit dem TDEE-Rechner für den Erhalt oder dem Kaloriendefizit-Rechner für ein Ziel bei gewähltem Tempo; beide sind unter dem Kalorienfeld verlinkt. Beide Zahlen sind Schätzungen, also sind auch die Makro-Gramm eine Schätzung.',
    },
  ],
};
