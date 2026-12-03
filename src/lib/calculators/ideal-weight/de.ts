import type { IdealWeightCopy } from './types';

export const IDEAL_WEIGHT_DE: IdealWeightCopy = {
  metaTitle: 'Gesunder Gewichtsbereich und Idealgewicht berechnen | Nutree',
  metaDescription:
    'Sieh den Gewichtsbereich, der bei deiner Größe einem BMI von 18,5–24,9 entspricht, neben vier klassischen Idealgewicht-Formeln als historische Schätzungen.',
  h1: 'Rechner für den gesunden Gewichtsbereich',
  intro:
    'Gib Geschlecht und Größe ein, um den Gewichtsbereich zu sehen, der bei deiner Größe einem BMI von 18,5–24,9 entspricht. Darunter stehen vier klassische „Idealgewicht“-Formeln als historische Schätzungen. Ein einziges Idealgewicht gibt es nicht.',
  form: {
    legend: 'Deine Angaben',
    outOfRange: 'Das Tool ist für Erwachsene mit einer Größe von 120–230 cm (47–91 in).',
  },
  result: {
    title: 'Dein Ergebnis',
    rangeTitle: 'Gewichtsbereich bei BMI 18,5–24,9 (WHO)',
    rangeValue: (low, high, unit) => `${low}–${high} ${unit}`,
    rangeNote: 'Das ist der BMI-Bereich 18,5–24,9 der WHO für Erwachsene, angewendet auf deine Größe. Er ist auf dieser Seite die Referenz für die Gesundheit.',
    classicTitle: 'Klassische Formeln (historische Schätzungen)',
    classicNote:
      'Diese Formeln wurden aus Größen-Gewichts-Tabellen und für die Medikamentendosierung entwickelt, nicht als Gesundheitsziele. Sie machen aus einer Größe eine einzige Zahl und ignorieren Alter, Körperbau und Herkunft. Sie stehen nur zur Orientierung hier.',
    formulas: {
      devine: { name: 'Devine', year: '1974' },
      robinson: { name: 'Robinson', year: '1983' },
      miller: { name: 'Miller', year: '1983' },
      hamwi: { name: 'Hamwi', year: '1964' },
    },
    formulaValue: (kg, unit) => `${kg} ${unit}`,
    belowFiveFeet:
      'Die klassischen Formeln sind für Größen ab 5 Fuß (152,4 cm) aufgestellt, deshalb werden sie bei dieser Größe nicht gezeigt. Der BMI-Bereich oben gilt weiterhin.',
  },
  how: {
    title: 'So wird gerechnet',
    paragraphs: [
      'Der Bereich ist das Gewicht bei BMI 18,5 und bei BMI 24,9 für deine Größe, also BMI × Größe in Metern zum Quadrat. Der BMI 18,5–24,9 liegt im „Normalbereich“ der WHO-Klassifikation für Erwachsene (18,50–24,99); die Werte sind für Männer und Frauen gleich. Beispiel: Bei 1,70 m reicht der Bereich von 18,5 × 2,89 = 53,5 kg bis 24,9 × 2,89 = 72,0 kg.',
      'Die vier klassischen Formeln schätzen das Gewicht allein aus der Größe, als Konstante plus einen Betrag für jeden Zoll über 5 Fuß. Devine (1974): Männer 50 kg + 2,3 kg pro Zoll, Frauen 45,5 kg + 2,3 kg pro Zoll. Robinson (1983): Männer 52 kg + 1,9 kg, Frauen 49 kg + 1,7 kg. Miller (1983): Männer 56,2 kg + 1,41 kg, Frauen 53,1 kg + 1,36 kg. Hamwi (1964): Männer 106 lb + 6 lb, Frauen 100 lb + 5 lb, hier in Kilogramm umgerechnet.',
      'Pai und Paloucek (2000) haben diese Gleichungen auf Größen-Gewichts-Tabellen und auf die Medikamentendosierung zurückgeführt. Devines Gleichungen entsprechen einer alten Faustregel aus solchen Tabellen, und spätere, an Versicherungstabellen angepasste Gleichungen fielen ähnlich aus. Sie stimmen untereinander überein, weil die Tabellen, aus denen sie stammen, im Großen und Ganzen übereinstimmen, nicht weil sie ein gesundes Gewicht definieren.',
      'Da jede Formel für eine Größe nur eine Zahl liefert, kann keine sagen, welches Gewicht für dich gesund ist. Der BMI-Bereich ist die Referenz für die Gesundheit auf dieser Seite, und auch er hat eigene Grenzen, die unten beschrieben sind.',
    ],
  },
  limits: {
    title: 'Grenzen dieses Rechners',
    text: 'Ein einziges Idealgewicht gibt es nicht. Der BMI nutzt nur Größe und Gewicht, kann also Muskeln nicht von Fett unterscheiden und zeigt nicht, wo Fett gespeichert ist; die WHO-Werte ändern sich weder mit Alter noch mit Geschlecht. Die WHO weist darauf hin, dass derselbe BMI in verschiedenen Bevölkerungsgruppen nicht denselben Grad an Körperfett bedeuten muss. Die klassischen Formeln wurden für die Medikamentendosierung entwickelt, und Kliniker, die sie noch nutzen, bevorzugen einen Gewichtsbereich gegenüber einer einzelnen Zahl. Das Tool ist für Erwachsene gedacht. Das Ergebnis ist eine allgemeine Information, keine medizinische Beratung und keine Diagnose, und es sagt nicht, dass du zu- oder abnehmen solltest. Frag eine Ärztin oder einen Arzt nach deinem Gewicht, besonders wenn du schwanger oder unter 18 bist, eine Erkrankung hast oder früher eine Essstörung hattest.',
  },
  faqTitle: 'Häufige Fragen',
  faq: [
    {
      question: 'Was ist mein Idealgewicht?',
      answer:
        'Ein einziges Idealgewicht gibt es nicht. Diese Seite zeigt den Gewichtsbereich, der bei deiner Größe einem BMI von 18,5–24,9 entspricht, also den WHO-Referenzbereich für Erwachsene, sowie vier klassische Formeln als historische Schätzungen.',
    },
    {
      question: 'Warum liefern die vier Formeln unterschiedliche Zahlen?',
      answer:
        'Sie stammen aus verschiedenen Tabellen und Faustregeln. Devine und Hamwi sind einfache Regeln, Robinson und Miller wurden an die Größen-Gewichts-Tabellen von Metropolitan Life von 1959 und 1983 angepasst. Bei 170 cm unterscheiden sich die vier Zahlen um weniger als 2 kg, das ist wenig im Vergleich zur Breite des BMI-Bereichs.',
    },
    {
      question: 'Sind diese Formeln Gesundheitsziele?',
      answer:
        'Nein. Sie wurden aus Größen-Gewichts-Tabellen und für die Medikamentendosierung entwickelt, wo sie als Ersatz für die fettfreie Körpermasse dienten. Sie waren nicht dafür gedacht, das gesündeste Gewicht zu benennen, und die Gesundheitsreferenz ist hier der BMI-Bereich.',
    },
    {
      question: 'Warum ist der BMI-Bereich so breit?',
      answer:
        'Menschen gleicher Größe unterscheiden sich im Körperbau, ein einziges Gewicht passt also nicht für alle. Bei 1,70 m reicht der Bereich von 53,5 kg bis 72,0 kg, eine Spanne von rund 18 kg. Jedes Gewicht im Bereich ergibt einen BMI zwischen 18,5 und 24,9.',
    },
    {
      question: 'Warum fehlen die klassischen Formeln bei meiner Größe?',
      answer:
        'Sie sind für Größen ab 5 Fuß (152,4 cm) aufgestellt, weil sie für jeden Zoll darüber einen festen Betrag addieren. Unter 152,4 cm zeigt das Tool nur den BMI-Bereich.',
    },
  ],
};
