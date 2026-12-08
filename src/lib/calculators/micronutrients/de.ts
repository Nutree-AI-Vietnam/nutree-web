import type { MicronutrientCopy } from './types';

export const MICRONUTRIENT_DE: MicronutrientCopy = {
  metaTitle: 'Mikronährstoff-Rechner: Eisen, Ballaststoffe | Nutree',
  metaDescription:
    'Eisen, Ballaststoffe und Kalium am Tag, dazu ein Maximum für Natrium und zugesetzten Zucker, nach Alter und Geschlecht, plus die übrigen Vitamine.',
  h1: 'Mikronährstoff-Rechner',
  intro:
    'Wähle Geschlecht, Alter und Ernährung und sieh die Tagesziele der Nutree-App: Eisen, Ballaststoffe und Kalium, das Maximum für Natrium und zugesetzten Zucker und die übrigen Vitamine und Mineralstoffe mit Ziel.',
  form: {
    legend: 'Deine Angaben',
    diet: 'Ernährung',
    diets: {
      mixed: {
        label: 'Mit Fleisch oder Fisch',
        hint: 'Eisen nutzt die Spalte mit 15 % Aufnahme: mehr als 90 g Fleisch oder Fisch am Tag oder mehr als 75 mg Vitamin C.',
      },
      plant: {
        label: 'Vegetarisch oder vegan',
        hint: 'Eisen nutzt die Spalte mit 10 % Aufnahme, die für vegetarische und vegane Ernährung.',
      },
    },
    outOfRange: 'Gib ein ganzes Alter von 12 bis 120 ein.',
  },
  result: {
    title: 'Tagesziele',
    max: 'Max.',
    vitamins: 'Weitere Vitamine',
    minerals: 'Weitere Mineralstoffe',
    note: 'Eisen, Ballaststoffe, Kalium, Natrium und zugesetzter Zucker werden auf eine ganze Zahl gerundet, wie auf der Karte in der App.',
  },
  nutrients: {
    iron: 'Eisen',
    fiber: 'Ballaststoffe',
    potassium: 'Kalium',
    sodium: 'Natrium',
    'added-sugar': 'Zugesetzter Zucker',
    'vitamin-a': 'Vitamin A',
    'vitamin-c': 'Vitamin C',
    'vitamin-d': 'Vitamin D',
    'vitamin-e': 'Vitamin E',
    'vitamin-k': 'Vitamin K',
    thiamin: 'Vitamin B1',
    riboflavin: 'Vitamin B2',
    niacin: 'Vitamin B3',
    'vitamin-b6': 'Vitamin B6',
    folate: 'Folat',
    'vitamin-b12': 'Vitamin B12',
    calcium: 'Calcium',
    magnesium: 'Magnesium',
    phosphorus: 'Phosphor',
    zinc: 'Zink',
    selenium: 'Selen',
  },
  how: {
    title: 'So wird gerechnet',
    paragraphs: [
      'Die Seite sucht eine veröffentlichte Tagesmenge für das Geschlecht und das Alter, das du eingibst. Das Körpergewicht fließt nicht ein. Natrium und zugesetzter Zucker ändern sich nicht mit Alter oder Geschlecht: jeder Wert ist eine Obergrenze für alle ab 12 Jahren.',
      'Die Zahlen stammen aus den vietnamesischen Zufuhrempfehlungen von 2016 (Bộ Y tế – Viện Dinh dưỡng, Nhu cầu dinh dưỡng khuyến nghị cho người Việt Nam, mit dem Beschluss 2615/QĐ-BYT). Das sind die Bänder, die die Nutree-App nutzt. Die fünf Werte auf der Startkarte sind Eisen, Ballaststoffe, Kalium, Natrium und zugesetzter Zucker. Die Vitamine und Mineralstoffe darunter sind die übrigen Ziele der App.',
      'Eisen steht in Tabelle 19. Die Standardspalte ist 15 % Aufnahme, für eine Ernährung mit mehr als 90 g Fleisch oder Fisch am Tag oder mehr als 75 mg Vitamin C. Vegetarische und vegane Ernährung nutzt die Spalte mit 10 %. Mädchen von 12 bis 14 Jahren nutzen die Zeile für die Menstruation. Männer von 20 bis 49 Jahren stehen in der Tabelle bei 7,9 mg; die Karte der App rundet auf 8 mg, und diese Seite macht das für alle fünf Kartenwerte.',
      'Ballaststoffe stehen in Tabelle 15. Männer von 20 bis 49 Jahren liegen bei 38 g am Tag, Frauen von 20 bis 49 Jahren bei 25 g. Für Jungen von 12 bis 14 Jahren druckt das Buch 29–31 g; diese Seite nutzt 31 g, das obere Ende dieser Spanne. Kalium ist die angemessene Zufuhr in Anhang 7, nicht das Ernährungsziel über 3.510 mg: 2.500 mg für Männer und 2.000 mg für Frauen ab 20 Jahren.',
      'Natrium ist das Ernährungsziel in Anhang 7: unter 2.000 mg am Tag, etwa 5 g Salz, ab 12 Jahren. Zugegebener Zucker ist fest 25 g. Abschnitt 4.3 des Buchs zitiert die WHO: freie Zucker unter 10 % der Energie und unter 5 % als weitere Senkung. Fünf Prozent von 2.000 kcal sind 25 g. Die App setzt diese 25 g für jedes Alter und Geschlecht, und diese Seite auch.',
    ],
  },
  limits: {
    title: 'Grenzen dieser Seite',
    text: 'Die Ergebnisse sind Referenzwerte für die Bevölkerung, für Menschen, die nicht schwanger sind und nicht stillen. Sie sind allgemeine Informationen, keine Vorgabe, keine Diagnose und kein Versprechen zur Gesundheit. Die Tabellen hier beginnen bei 12 Jahren, und wer unter 18 ist, sollte eine Ärztin, einen Arzt oder eine Ernährungsfachkraft fragen, bevor eine Zahl zum eigenen Ziel wird. Frag eine Fachperson, wenn du schwanger bist, stillst, unter 18 bist, eine Erkrankung hast oder früher eine Essstörung hattest. Die Seite misst nicht, was du gegessen hast, und zeigt kein gesättigtes Fett, das die App aus den Kalorien des Tages begrenzt.',
  },
  faqTitle: 'Häufige Fragen',
  faq: [
    {
      question: 'Welche Mikronährstoffe sind das?',
      answer:
        'Die ersten fünf sind die der Startkarte von Nutree: Eisen, Ballaststoffe, Kalium und ein Maximum für Natrium und zugesetzten Zucker. Die Vitamine und Mineralstoffe darunter sind die übrigen Tagesziele, die die App aus denselben vietnamesischen Tabellen von 2016 setzt.',
    },
    {
      question: 'Warum hat ein 30-jähriger Mann 8 mg Eisen?',
      answer:
        'Tabelle 19 druckt 7,9 mg am Tag für Männer von 20 bis 49 Jahren in der Spalte mit 15 % Aufnahme. Die Karte der App rundet auf eine ganze Zahl, 8 mg. Frauen von 20 bis 49 Jahren stehen bei 17,4 mg in der Tabelle, hier gezeigt als 17 mg.',
    },
    {
      question: 'Warum sind 25 g zugesetzter Zucker für alle gleich?',
      answer:
        'Die App nutzt eine Obergrenze, 25 g zugesetzten Zucker am Tag, in jedem Alter. Das sind 5 % von 2.000 kcal, die weitere Senkung, die Abschnitt 4.3 des Buchs von 2016 zitiert. Der Wert wird nicht aus deinem eigenen Kalorienziel neu gerechnet.',
    },
    {
      question: 'Gilt die Seite für eine Schwangerschaft?',
      answer:
        'Nein. Diese Bänder gelten für Menschen, die nicht schwanger sind und nicht stillen. Das Buch von 2016 hat eigene Zeilen für Schwangerschaft und Stillzeit. Frag dazu eine Ärztin, einen Arzt oder eine Ernährungsfachkraft.',
    },
    {
      question: 'Was ändert sich bei vegetarischer Ernährung?',
      answer:
        'Nur das Eisen. Die Seite nutzt dann die Spalte mit 10 % Aufnahme. Für eine 30-jährige Frau sind das 26,1 mg, gezeigt als 26 mg. Die übrigen Nährstoffe bleiben in denselben Zeilen.',
    },
  ],
};
