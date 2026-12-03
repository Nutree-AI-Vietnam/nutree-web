import type { BmrCopy } from './types';

export const BMR_DE: BmrCopy = {
  metaTitle: 'Grundumsatz-Rechner: drei Gleichungen im Vergleich | Nutree',
  metaDescription:
    'Schätze deinen Grundumsatz nach Mifflin-St Jeor, überarbeiteter Harris-Benedict und mit Körperfettanteil nach Katch-McArdle, nebeneinander und mit Quellen.',
  h1: 'Grundumsatz-Rechner',
  intro:
    'Gib deine Daten ein und sieh deinen Grundumsatz, die Energie, die dein Körper in Ruhe verbraucht, nach drei veröffentlichten Gleichungen nebeneinander.',
  form: {
    legend: 'Deine Angaben',
    bodyFat: 'Körperfettanteil (optional)',
    bodyFatHint: 'Nur die Gleichung von Katch-McArdle nutzt ihn. Lass das Feld leer, um die anderen beiden zu sehen.',
    bodyFatInvalid: 'Der Körperfettanteil sollte zwischen 3 % und 60 % liegen. Der Wert nach Katch-McArdle wird nicht angezeigt.',
    outOfRange: 'Das Tool ist für Erwachsene von 18 bis 80 Jahren, 130–220 cm groß und 35–250 kg schwer.',
  },
  result: {
    title: 'Dein Ergebnis',
    perDay: 'kcal/Tag',
    mifflin: 'Mifflin-St Jeor',
    mifflinNote: 'Die Gleichung, die der TDEE-Rechner nutzt.',
    harris: 'Überarbeitete Harris-Benedict',
    harrisNote: 'Roza und Shizgal, 1984.',
    katch: 'Katch-McArdle',
    katchNote: 'Nutzt deine Magermasse: Gewicht minus Körperfett.',
    katchMissing: 'Gib deinen Körperfettanteil ein, um diese zu sehen.',
    why: 'Die Gleichungen unterscheiden sich, weil jede an einer anderen Personengruppe angepasst wurde und andere Eingaben nutzt: Zwei verwenden Geschlecht, Alter, Größe und Gewicht, Katch-McArdle nur die Magermasse. Mifflin und Kollegen (1990) fanden außerdem, dass die ursprünglichen Harris-Benedict-Gleichungen von 1919 die gemessene Ruheenergie in ihrer Stichprobe um 5 % überschätzten.',
    next: { before: 'Für deinen gesamten Tagesbedarf nutze den ', after: '.' },
  },
  how: {
    title: 'So wird gerechnet',
    paragraphs: [
      'Der Grundumsatz ist die Energie, die der Körper in völliger Ruhe verbraucht. Diese Seite zeigt drei veröffentlichte Gleichungen dafür, damit du siehst, wie weit sie auseinanderliegen.',
      'Mifflin-St Jeor (Mifflin et al., 1990) wurde aus 498 gesunden Erwachsenen von 19–78 Jahren abgeleitet, deren Ruheenergie per indirekter Kalorimetrie gemessen wurde: 10 × Gewicht (kg) + 6,25 × Größe (cm) − 5 × Alter (Jahre), dann +5 für Männer oder −161 für Frauen. Es ist die Gleichung des TDEE-Rechners, beide Seiten zeigen also dieselbe Zahl.',
      'Die überarbeitete Harris-Benedict-Gleichung (Roza und Shizgal, 1984) passte die ursprünglichen Gleichungen von 1919 an 337 Personen neu an. Für Männer lautet sie 88,362 + 13,397 × Gewicht + 4,799 × Größe − 5,677 × Alter; für Frauen 447,593 + 9,247 × Gewicht + 3,098 × Größe − 4,330 × Alter, mit Gewicht in kg und Größe in cm. Die Autoren geben an, dass sie den Ruheenergieverbrauch einer normalen Person mit einer Genauigkeit von 14 % schätzt.',
      'Katch-McArdle lautet 370 + 21,6 × Magermasse (kg). Die Magermasse ist dein Gewicht minus den eingegebenen Körperfettanteil. Es gibt keinen Term für Geschlecht oder Alter, die Gleichung ist also nur so gut wie dein Körperfettwert: Eine ungenaue Schätzung geht direkt ins Ergebnis ein.',
      'So liest du das Ergebnis: Die drei Zahlen schätzen dasselbe in kcal pro Tag, auf 10 gerundet, und sie stimmen nicht genau überein. Der Grundumsatz ist nicht das, was du an einem Tag isst; der gesamte Tagesenergiebedarf umfasst auch Aktivität, die der TDEE-Rechner hinzufügt.',
    ],
  },
  limits: {
    title: 'Grenzen dieses Rechners',
    text: 'Alle Zahlen sind Schätzungen. Die Gleichungen wurden an Gruppen von Erwachsenen angepasst, die tatsächliche Ruheenergie einer einzelnen Person kann also abweichen; Roza und Shizgal nennen für ihre Gleichung eine Genauigkeit von 14 %. Katch-McArdle hängt von deinem Körperfettwert ab, der selbst eine Schätzung ist. Das Tool ist für Erwachsene; für Kinder und Jugendliche, Schwangere oder Stillende und Menschen mit einer Erkrankung ist es nicht geeignet. Das Ergebnis ist eine allgemeine Information, keine medizinische Beratung und keine Diagnose. Sprich mit einer Ärztin, einem Arzt oder einer Ernährungsfachkraft, bevor du deine Ernährung änderst, besonders wenn du schwanger bist, unter 18 bist, eine Erkrankung hast oder früher eine Essstörung hattest.',
  },
  faqTitle: 'Häufige Fragen',
  faq: [
    {
      question: 'Was ist der Grundumsatz?',
      answer:
        'Der Grundumsatz ist die Energie, die der Körper in Ruhe verbraucht. Die Gleichungen auf dieser Seite schätzen ihn in kcal pro Tag aus Geschlecht, Alter, Größe und Gewicht oder aus der Magermasse.',
    },
    {
      question: 'Welche Gleichung nutzt der TDEE-Rechner?',
      answer:
        'Mifflin-St Jeor. Der hier für diese Gleichung angezeigte Grundumsatz ist die Zahl, von der der TDEE-Rechner ausgeht, bevor er ein Aktivitätsniveau anwendet.',
    },
    {
      question: 'Warum unterscheiden sich die drei Ergebnisse?',
      answer:
        'Jede Gleichung wurde an anderen Personen angepasst und nutzt andere Eingaben. Mifflin-St Jeor (498 Erwachsene, 1990) und die überarbeitete Harris-Benedict (337 Personen, 1984) nutzen Geschlecht, Alter, Größe und Gewicht; Katch-McArdle nutzt nur die Magermasse. Die drei Zahlen stimmen selten genau überein, und keine ist eine Messung deines eigenen Körpers.',
    },
    {
      question: 'Muss ich meinen Körperfettanteil eingeben?',
      answer:
        'Nein. Ohne ihn erhältst du die ersten beiden Gleichungen. Mit ihm ergänzt die Seite Katch-McArdle, das die Magermasse nutzt, und dieser Wert ist nur so gut wie deine Schätzung des Körperfetts.',
    },
    {
      question: 'Ist der Grundumsatz die Kalorienmenge, die ich essen sollte?',
      answer:
        'Nein. Der Grundumsatz ist die Energie in Ruhe. Der gesamte Tagesbedarf umfasst auch Aktivität, und was du isst, hängt von deiner Situation ab; der TDEE-Rechner addiert ein Aktivitätsniveau zur Zahl nach Mifflin-St Jeor. Diese Seite gibt Information, keinen Plan.',
    },
  ],
};
