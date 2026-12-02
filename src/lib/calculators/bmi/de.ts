import type { BmiCopy } from '../types';

export const BMI_DE: BmiCopy = {
  metaTitle: 'BMI-Rechner: Body-Mass-Index nach WHO-Kategorien | Nutree',
  metaDescription:
    'Berechne deinen BMI aus Größe und Gewicht, sieh die WHO-Kategorie für Erwachsene, die zusätzlichen WHO-Aktionspunkte für asiatische Bevölkerungen und den Gewichtsbereich für deine Größe.',
  h1: 'BMI-Rechner (Body-Mass-Index)',
  intro:
    'Gib Alter, Größe und Gewicht ein, um deinen Body-Mass-Index (BMI) und seine Kategorie für Erwachsene nach der Weltgesundheitsorganisation (WHO) zu erhalten.',
  form: {
    legend: 'Deine Angaben',
    asian: 'Zusätzlich die WHO-Aktionspunkte für asiatische Bevölkerungen anzeigen',
    asianHint: 'Die WHO stellte fest, dass viele Menschen in Asien schon bei einem BMI unter 25 ein höheres Risiko für Typ-2-Diabetes und Herzerkrankungen haben.',
    outOfRange: 'Das Tool ist für Erwachsene von 18 bis 100 Jahren, 120–230 cm groß und 30–300 kg schwer.',
  },
  result: {
    title: 'Dein Ergebnis',
    bmi: 'BMI',
    category: 'WHO-Kategorie',
    healthy: 'Gewicht bei einem BMI von 18,5–24,9',
    healthyValue: (low, high, unit) => `${low}–${high} ${unit}`,
    asianBelow: 'Dein BMI liegt unter dem ersten Aktionspunkt für asiatische Bevölkerungen (23,0).',
    asianReached: (point) =>
      `Dein BMI hat den Punkt ${point} der WHO-Aktionspunkte für asiatische Bevölkerungen erreicht (23,0; 27,5; 32,5; 37,5).`,
  },
  categories: {
    underweight: 'Untergewicht',
    normal: 'Normalbereich',
    overweight: 'Übergewicht (Präadipositas)',
    obese1: 'Adipositas Grad I',
    obese2: 'Adipositas Grad II',
    obese3: 'Adipositas Grad III',
  },
  how: {
    title: 'So wird gerechnet',
    paragraphs: [
      'Der BMI ist das Gewicht in Kilogramm geteilt durch die Größe in Metern zum Quadrat. Beispiel: 65 kg und 1,70 m ergeben 65 ÷ 2,89 = 22,5.',
      'Die WHO teilt Erwachsene so ein: unter 18,50 Untergewicht; 18,50–24,99 Normalbereich; 25,00–29,99 Übergewicht (Präadipositas); 30,00–34,99 Adipositas Grad I; 35,00–39,99 Grad II; ab 40,00 Grad III. Diese Werte gelten für Männer und Frauen und in jedem Alter gleich.',
      'Im Jahr 2004 behielt eine WHO-Expertenkonsultation diese Grenzen als internationale Einteilung bei und nannte weitere Aktionspunkte für asiatische Bevölkerungen bei 23,0, 27,5, 32,5 und 37,5. Das Tool zeigt dir, welchen Punkt du erreicht hast; die Kategorie oben ändert es nicht.',
      'Der Gewichtsbereich ist das Gewicht bei einem BMI von 18,5 und 24,9 für die eingegebene Größe.',
    ],
  },
  limits: {
    title: 'Grenzen des BMI',
    text: 'Der BMI nutzt nur Größe und Gewicht. Er unterscheidet nicht zwischen Muskeln und Fett und zeigt nicht, wo das Fett sitzt. Derselbe BMI kann unterschiedlich viel Körperfett bedeuten, und die WHO-Werte ändern sich nicht mit dem Alter; bei älteren Menschen ist die Zahl daher nur ein grober Anhaltspunkt. Der BMI gilt für Erwachsene, nicht für Kinder und Jugendliche; Schwangere und Sportler müssen anders beurteilt werden. Das Ergebnis ist eine allgemeine Information, keine medizinische Beratung und keine Diagnose. Sprich mit einer Ärztin oder einem Arzt über dein Gewicht, besonders bei Schwangerschaft, Vorerkrankungen oder einer Essstörung in der Vorgeschichte.',
  },
  faqTitle: 'Häufige Fragen',
  faq: [
    {
      question: 'Welcher BMI ist normal?',
      answer:
        'Nach der WHO-Einteilung für Erwachsene liegt ein BMI von 18,5 bis 24,99 im Normalbereich. Für asiatische Bevölkerungen ergänzt die WHO einen Aktionspunkt bei 23,0, weil viele Menschen in Asien schon bei einem BMI unter 25 ein höheres Risiko für Typ-2-Diabetes und Herzerkrankungen haben.',
    },
    {
      question: 'Wie wird der BMI berechnet?',
      answer:
        'Der BMI ist das Gewicht in Kilogramm geteilt durch das Quadrat der Größe in Metern. Wer 65 kg wiegt und 1,70 m groß ist, hat einen BMI von etwa 22,5.',
    },
    {
      question: 'Warum zeigt der BMI meinen Körper vielleicht nicht richtig?',
      answer:
        'Der BMI unterscheidet nicht zwischen Muskeln und Fett, daher kann ein muskulöser Mensch einen hohen BMI bei wenig Körperfett haben. Er zeigt auch nicht, wo das Fett gespeichert ist: Bauchfett birgt mehr Stoffwechselrisiko als Fett an Hüfte und Oberschenkeln, weshalb die WHO sagt, der BMI solle zusammen mit einem Maß für die Fettverteilung wie dem Taillenumfang gelesen werden. Für Schwangere und Sportler gilt der BMI nicht.',
    },
    {
      question: 'Was mache ich mit meinem BMI-Ergebnis?',
      answer:
        'Sieh ihn als eine Referenzzahl neben Taillenumfang, Gesundheit und Lebensstil und sprich mit einer Ärztin oder einem Arzt, wenn du dir Sorgen machst. Dieses Tool rät dir weder zu- noch abzunehmen.',
    },
  ],
};
