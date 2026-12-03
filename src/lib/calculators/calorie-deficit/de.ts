import type { CalorieDeficitCopy } from '../types';

export const CALORIE_DEFICIT_DE: CalorieDeficitCopy = {
  metaTitle: 'Kaloriendefizit-Rechner: Tagesziel nach Tempo | Nutree',
  metaDescription:
    'Schätze deinen Erhaltungsbedarf und das tägliche Defizit für ein Tempo von 0,25 bis 1 kg pro Woche, mit der niedrigsten angezeigten Zufuhr und den Quellen.',
  h1: 'Kaloriendefizit-Rechner',
  intro:
    'Gib deine Daten ein und wähle ein Tempo. Du siehst deinen geschätzten Erhaltungsbedarf, das tägliche Defizit für dieses Tempo und das Tagesziel, das daraus folgt, mit der Faustregel dahinter und ihren Grenzen.',
  form: {
    legend: 'Deine Angaben',
    pace: 'Tempo',
    paceOption: (amount, unit) => `${amount} ${unit} pro Woche`,
    outOfRange: 'Der Rechner ist für Erwachsene von 18 bis 80 Jahren, 130–220 cm groß und 35–250 kg schwer.',
  },
  result: {
    title: 'Dein Ergebnis',
    maintenance: 'Geschätzter Erhaltungsbedarf',
    deficit: 'Tägliches Defizit für dieses Tempo',
    target: 'Tagesziel',
    below: 'Unter dem Erhaltungsbedarf',
    perDay: 'kcal/Tag',
    belowValue: (percent) => `${percent} %`,
    floorTitle: 'Niedrigste angezeigte Zufuhr',
    floorText: (floor, sex) =>
      `Bei diesem Tempo läge das Ziel unter ${floor} kcal pro Tag, der niedrigsten Zufuhr, die Harvard Health Publishing für ${
        sex === 'female' ? 'Frauen' : 'Männer'
      } ohne Aufsicht einer Fachperson nennt. Der Rechner zeigt deshalb diese Untergrenze und keine Empfehlung: Das gewählte Tempo ist für deine Körpergröße zu schnell.`,
    slowerPace: (pace) => `Ein langsameres Tempo, ${pace}, würde das Ziel auf oder über der Untergrenze halten.`,
    noPaceFits:
      'Selbst das langsamste Tempo hier läge unter der Untergrenze. Sprich bitte mit einer Ärztin, einem Arzt oder einer Ernährungsfachkraft.',
    fastNote:
      'Dieses Tempo ist schneller als die 1 bis 2 Pfund (etwa 0,45–0,9 kg) pro Woche, die die CDC als allmählich und stetig beschreiben.',
    adaptNote:
      'Der tatsächliche Gewichtsverlust verläuft langsamer, als diese Faustregel vorhersagt: Beim Abnehmen passt sich der Körper an und verbraucht weniger Energie, sodass dasselbe Defizit mit der Zeit weniger bewirkt.',
  },
  how: {
    title: 'So wird gerechnet',
    paragraphs: [
      'Der Erhaltungsbedarf ist dein Ruheumsatz nach der Mifflin-St-Jeor-Gleichung (aus Messungen an 498 Erwachsenen abgeleitet), multipliziert mit der Mitte des FAO/WHO/UNU-Bereichs für dein Aktivitätsniveau. Es ist dieselbe Zahl wie im TDEE-Rechner.',
      'Körperfett enthält demnach etwa 7.700 kcal pro Kilogramm, die metrische Form der Faustregel „3.500 kcal pro Pfund“. Das tägliche Defizit ist das Tempo mal 7.700, geteilt durch sieben Tage. Beispiel: 0,5 kg pro Woche sind 0,5 × 7.700 ÷ 7 = 550 kcal pro Tag.',
      'Harvard Health Publishing nennt, dass die Zufuhr bei Frauen nicht unter 1.200 kcal pro Tag und bei Männern nicht unter 1.500 kcal fallen sollte, außer unter Aufsicht einer Fachperson im Gesundheitswesen. Läge das Tagesziel darunter, zeigt der Rechner statt des Ziels diese Untergrenze, weist darauf hin, dass das Tempo für deine Körpergröße zu schnell ist, und schlägt ein langsameres vor.',
      'So liest du das Ergebnis: Das Tagesziel ist der Erhaltungsbedarf minus das Defizit, und der Prozentwert zeigt, wie weit es darunter liegt. Die CDC beschreiben etwa 1 bis 2 Pfund (0,45–0,9 kg) pro Woche als allmähliches, stetiges Tempo; wer in diesem Tempo abnimmt, hält das Gewicht mit höherer Wahrscheinlichkeit. Die Option 1 kg ist schneller als dieser Bereich und wird markiert.',
      'Die Faustregel ist eine Vereinfachung. Hall und Kollegen (2011) zeigen, dass sie die Anpassung des Körpers an den Gewichtsverlust ignoriert und dass die Reaktion auf eine Änderung der Zufuhr langsam ist, mit einer Halbwertszeit von etwa einem Jahr. Der tatsächliche Verlust ist deshalb geringer als die Rechnung.',
    ],
  },
  limits: {
    title: 'Grenzen des Rechners',
    text: 'Alle Zahlen sind Schätzungen. Der Erhaltungsbedarf ist von Mensch zu Mensch verschieden, das Aktivitätsniveau ist ein grober Bereich, und die Faustregel mit 7.700 kcal beschreibt nicht, wie ein echter Körper über Wochen und Monate reagiert. Der Rechner ist für Erwachsene gedacht; für Kinder und Jugendliche, Schwangere und Stillende sowie Menschen mit einer Erkrankung ist er nicht geeignet. Das Ergebnis ist eine allgemeine Information, keine medizinische Beratung, keine Diagnose und kein Plan, und es sagt dir nicht, dass du abnehmen solltest. Frage eine Ärztin, einen Arzt oder eine Ernährungsfachkraft, bevor du Kalorien reduzierst, besonders wenn du schwanger oder unter 18 bist, eine Erkrankung hast oder früher eine Essstörung hattest.',
  },
  faqTitle: 'Häufige Fragen',
  faq: [
    {
      question: 'Welches Kaloriendefizit entspricht einem Tempo von 0,5 kg pro Woche?',
      answer:
        'Nach der Faustregel, dass ein Kilogramm Körperfett etwa 7.700 kcal enthält, entsprechen 0,5 kg pro Woche einem Defizit von 0,5 × 7.700 ÷ 7 = 550 kcal pro Tag. Der Rechner rundet jede Zahl auf die nächsten 10 kcal.',
    },
    {
      question: 'Warum nehme ich langsamer ab, als der Rechner sagt?',
      answer:
        'Weil die Regel mit 7.700 kcal pro Kilogramm die Anpassung des Körpers ignoriert. Mit sinkendem Gewicht verbraucht der Körper weniger Energie, und Hall und Kollegen (2011) fanden, dass die Reaktion auf eine Änderung der Zufuhr langsam ist, mit einer Halbwertszeit von etwa einem Jahr. Sieh das Tempo als obere Schätzung, nicht als Versprechen.',
    },
    {
      question: 'Wie wenige Kalorien sollte ich mindestens essen?',
      answer:
        'Harvard Health Publishing nennt, dass die Zufuhr bei Frauen nicht unter 1.200 kcal pro Tag und bei Männern nicht unter 1.500 kcal fallen sollte, außer unter Aufsicht einer Fachperson im Gesundheitswesen. Dieser Rechner zeigt nie ein Ziel unter diesen Untergrenzen.',
    },
    {
      question: 'Wann ist es zu schnell?',
      answer:
        'Die CDC beschreiben etwa 1 bis 2 Pfund (0,45–0,9 kg) pro Woche als allmähliches, stetiges Tempo und geben an, dass Menschen, die in diesem Tempo abnehmen, ihr Gewicht mit höherer Wahrscheinlichkeit halten. Der Rechner markiert die Option 1 kg pro Woche als schneller als dieser Bereich sowie jedes Tempo, das dich unter die Untergrenze bringen würde.',
    },
    {
      question: 'Wie genau ist der Erhaltungsbedarf?',
      answer:
        'Er ist eine Schätzung aus der Mifflin-St-Jeor-Gleichung und einem typischen Aktivitätsbereich, dein tatsächlicher Bedarf kann abweichen. Bleibt dein Gewicht einige Wochen stabil, sind die Kalorien, die du in dieser Zeit isst, ein besserer Hinweis auf deinen eigenen Erhaltungsbedarf.',
    },
  ],
};
