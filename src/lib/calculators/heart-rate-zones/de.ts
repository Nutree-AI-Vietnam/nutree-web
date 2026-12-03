import type { HeartRateZonesCopy } from './types';

export const HEART_RATE_ZONES_DE: HeartRateZonesCopy = {
  metaTitle: 'Herzfrequenz-Zonen-Rechner: Zielbereiche nach Alter | Nutree',
  metaDescription:
    'Schätze die maximale Herzfrequenz (220 − Alter, Tanaka) und die Zielbereiche für moderate und intensive Belastung nach American Heart Association, mit Quellen.',
  h1: 'Herzfrequenz-Zonen-Rechner',
  intro:
    'Gib dein Alter und, wenn du ihn kennst, deinen Ruhepuls ein. Du siehst zwei Schätzungen deiner maximalen Herzfrequenz und die daraus folgenden Zielbereiche für moderate und intensive Belastung, mit den Formeln und ihren Grenzen.',
  form: {
    legend: 'Deine Angaben',
    age: 'Alter (Jahre)',
    resting: 'Ruhepuls, optional (Schläge/min)',
    restingHint: 'In Ruhe gezählt, sitzend oder liegend. Lass das Feld leer, um die Version mit Herzfrequenzreserve auszulassen.',
    outOfRange: 'Der Rechner ist für Erwachsene von 18 bis 80 Jahren gedacht.',
    restingRejected: 'Der Ruhepuls muss eine ganze Zahl von 30 bis 120 Schlägen pro Minute sein, deshalb wird die Version mit Herzfrequenzreserve nicht angezeigt.',
  },
  result: {
    title: 'Dein Ergebnis',
    maxTitle: 'Geschätzte maximale Herzfrequenz',
    byAge: '220 − Alter',
    tanaka: 'Tanaka: 208 − 0,7 × Alter',
    bpm: 'Schläge/min',
    rangesTitle: 'Zielbereiche als Anteil des Maximums',
    moderate: 'Moderate Intensität, 50–70 %',
    vigorous: 'Intensive Belastung, 70–85 %',
    reserveTitle: 'Mit Herzfrequenzreserve (Karvonen-Methode)',
    reserveHint:
      'Gib einen Ruhepuls ein, um dieselben zwei Bereiche auf Grundlage deiner Herzfrequenzreserve zu sehen, also maximaler Herzfrequenz minus Ruhepuls.',
    spread:
      'Das sind Durchschnittswerte für Gruppen von Menschen. Dein eigenes Maximum kann deutlich von beiden Formeln abweichen. Nimm die Zahlen daher als grobe Orientierung, nicht als Grenze oder als Ziel, das du genau treffen musst.',
    medication:
      'Wenn du Herzmedikamente nimmst, zum Beispiel einen Betablocker, oder eine Herzerkrankung hast, reagiert deine Herzfrequenz anders, und diese Bereiche gelten für dich möglicherweise nicht. Frage deine Ärztin oder deinen Arzt, welche Herzfrequenz für dich passt.',
  },
  how: {
    title: 'So wird gerechnet',
    paragraphs: [
      'Die maximale Herzfrequenz wird auf zwei Arten geschätzt. Die American Heart Association nennt 220 minus dein Alter. Tanaka, Monahan und Seals (2001) fassten 351 Studien mit 18.712 Personen zusammen, fanden 208 − 0,7 × Alter und prüften die Formel an 514 gesunden Erwachsenen. Mit 40 Jahren stimmen beide überein; Tanakas Wert liegt bei jüngeren Erwachsenen etwas niedriger und bei älteren höher, und die Autoren stellten fest, dass 220 − Alter das Maximum bei älteren Erwachsenen unterschätzt.',
      'Die American Heart Association beschreibt Aktivität mit moderater Intensität als etwa 50–70 % der maximalen Herzfrequenz und intensive Aktivität als etwa 70–85 %. Der Rechner multipliziert jedes Maximum mit diesen Prozentsätzen und rundet auf einen ganzen Schlag. Mit 220 − Alter ergibt sich die Tabelle der Vereinigung selbst: Mit 30 Jahren sind 50–85 % zum Beispiel 95–162 Schläge pro Minute.',
      'Wenn du einen Ruhepuls eingibst, zeigt der Rechner zusätzlich die Version mit Herzfrequenzreserve, die Karvonen-Methode genannt wird. Die Reserve ist die maximale Herzfrequenz minus Ruhepuls, und das Ziel ist die Reserve mal Prozentsatz plus Ruhepuls. Weil sie von deinem Ruhepuls ausgeht, ergibt ein niedrigerer Ruhepuls bei gleichem Prozentsatz niedrigere Ziele.',
      'Diese Seite wendet dieselben 50–70 % und 70–85 % auf die Reserve an. Andere Empfehlungen nutzen für die Reserve andere Prozentsätze (der American College of Sports Medicine wird so zitiert, dass er 40–59 % der Reserve als moderat bezeichnet); die beiden Tabellen sind deshalb nicht austauschbar und werden getrennt gezeigt. Die moderaten und die intensiven Bereiche treffen sich bei 70 %.',
    ],
  },
  limits: {
    title: 'Grenzen des Rechners',
    text: 'Beide Formeln beschreiben Durchschnittswerte für Gruppen von Menschen, und die individuelle maximale Herzfrequenz schwankt stark: Eine Arbeit von 2025 berichtet, dass 220 − Alter um 7 bis 20 Schläge danebenliegen kann. Der Rechner ist für gesunde Erwachsene von 18 bis 80 Jahren gedacht; für Kinder und Jugendliche sowie Schwangere ist er nicht geeignet. Manche Arzneimittel beeinflussen die Herzfrequenz und können das Maximum senken, und eine Herzerkrankung verändert, was angemessen ist; wer Herzmedikamente nimmt, zum Beispiel einen Betablocker, oder eine Herzerkrankung hat, muss deshalb eine Ärztin oder einen Arzt fragen, welche Herzfrequenz angestrebt werden soll. Das Ergebnis ist eine allgemeine Information, keine medizinische Beratung, keine Diagnose und kein Trainingsplan. Frage eine Ärztin oder einen Arzt, bevor du mit Bewegung beginnst oder sie steigerst, besonders wenn du schwanger oder unter 18 bist, eine Erkrankung oder eine Herzerkrankung hast.',
  },
  faqTitle: 'Häufige Fragen',
  faq: [
    {
      question: 'Welche Formel für die maximale Herzfrequenz soll ich nehmen?',
      answer:
        'Keine ist genau. 220 − Alter ist die Formel, die die American Heart Association für ihre Zielbereiche verwendet. Tanakas Gleichung stammt aus 351 Studien und einer Laborprüfung an 514 gesunden Erwachsenen. Die Seite zeigt beide, damit du siehst, wie weit sie auseinanderliegen; jede ist nur eine Schätzung eines Werts, der von Mensch zu Mensch verschieden ist.',
    },
    {
      question: 'Was ist der Unterschied zwischen den beiden Tabellen?',
      answer:
        'Die erste wendet die Prozentsätze auf dein geschätztes Maximum an. Die zweite, die Methode der Herzfrequenzreserve (Karvonen), wendet sie auf den Abstand zwischen Maximum und Ruhepuls an und addiert dann den Ruhepuls wieder. Sie nutzt einen Wert, den du selbst gemessen hast, doch das darin enthaltene Maximum ist weiterhin eine Schätzung.',
    },
    {
      question: 'Warum zeigt die Seite keine fünf Zonen und keine „Fettverbrennungszone“?',
      answer:
        'Die Seite zeigt nur, was eine Quelle sagt, die wir geöffnet haben. Die American Heart Association beschreibt zwei Intensitäten, moderat und intensiv, mit Prozentsätzen des Maximums. Fünf-Zonen-Grafiken und der Begriff „Fettverbrennungszone“ sind verbreitet, aber wir haben keine maßgebliche Quelle gefunden, die eine einheitliche Liste von Grenzen dafür festlegt; die Seite stellt sie deshalb nicht als gesichert dar.',
    },
    {
      question: 'Kann ich die Intensität auch ohne Herzfrequenzmessung einschätzen?',
      answer:
        'Ja. Die CDC beschreiben Aktivität mit moderater Intensität als ein Niveau, bei dem man sprechen, aber nicht singen kann, und als 5 oder 6 auf einer Skala von 0 bis 10. Die Herzfrequenz ist ein Weg, die Anstrengung einzuschätzen, nicht der einzige, und sie hilft weniger, wenn ein Medikament deine Herzfrequenz verändert.',
    },
    {
      question: 'Ich nehme einen Betablocker oder habe eine Herzerkrankung. Kann ich diese Bereiche nutzen?',
      answer:
        'Nicht auf eigene Faust. Die American Heart Association weist darauf hin, dass manche Arzneimittel die Herzfrequenz beeinflussen, sodass deine maximale Herzfrequenz und dein Zielbereich niedriger liegen können, und rät, bei einer Herzerkrankung oder Medikamenteneinnahme das medizinische Fachpersonal zu fragen, welche Herzfrequenz richtig ist.',
    },
  ],
};
