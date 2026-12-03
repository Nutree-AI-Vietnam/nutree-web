import type { CaloriesBurnedCopy } from './types';

export const CALORIES_BURNED_DE: CaloriesBurnedCopy = {
  metaTitle: 'Kalorienverbrauch-Rechner: Aktivität und Gewicht | Nutree',
  metaDescription:
    'Schätze den Kalorienverbrauch beim Gehen, Laufen, Radfahren oder Schwimmen aus Gewicht und Minuten, mit MET-Werten aus dem Compendium of Physical Activities.',
  h1: 'Kalorienverbrauch-Rechner',
  intro:
    'Gib dein Gewicht ein, wähle eine Aktivität und die Minuten. Du siehst den Verbrauch für die Einheit und für eine Stunde, berechnet aus dem MET-Wert der Aktivität im Compendium of Physical Activities.',
  form: {
    legend: 'Deine Angaben',
    activity: 'Aktivität',
    minutes: 'Minuten',
    outOfRange: 'Der Rechner nimmt ein Gewicht von 35 bis 250 kg (77–551 lb) und 1 bis 600 Minuten.',
  },
  activities: {
    'walking-moderate': 'Gehen, mäßiges Tempo, 4,5–5,5 km/h (2,8–3,4 mph)',
    'walking-brisk': 'Zügiges Gehen, 5,6–6,3 km/h (3,5–3,9 mph)',
    'walking-very-brisk': 'Sehr zügiges Gehen, 6,4–7,1 km/h (4,0–4,4 mph)',
    hiking: 'Wandern, querfeldein',
    stairs: 'Treppensteigen',
    'running-easy': 'Laufen, 8,0–8,4 km/h (5,0–5,2 mph)',
    'running-moderate': 'Laufen, 9,7–10,1 km/h (6,0–6,3 mph)',
    'running-fast': 'Laufen, 10,8 km/h (6,7 mph)',
    'cycling-leisure': 'Radfahren, gemütlich, unter 16 km/h (10 mph)',
    'cycling-moderate': 'Radfahren, 19–22 km/h (12–13,9 mph), mittlere Anstrengung',
    'swimming-easy': 'Bahnen schwimmen, Kraul, langsam, Freizeit',
    'swimming-fast': 'Kraulschwimmen, mittleres Tempo, hohe Anstrengung',
    strength: 'Krafttraining, mehrere Übungen, 8–15 Wiederholungen',
    yoga: 'Hatha-Yoga',
    housework: 'Hausarbeit, allgemeines Putzen',
    dancing: 'Gesellschaftstanz in der Freizeit (Walzer, Foxtrott, Swing)',
  },
  result: {
    title: 'Dein Ergebnis',
    session: 'Kalorien für diese Einheit',
    perHour: 'Kalorien für eine Stunde',
    kcal: 'kcal',
    metLine: (met, code) => `MET-Wert ${met}, Compendium-Code ${code}`,
    restNote: 'Die Zahl enthält die Kalorien, die dein Körper in dieser Zeit auch in Ruhe verbraucht hätte.',
    averageNote: 'MET-Werte beschreiben einen durchschnittlichen Erwachsenen, dein eigener Wert kann also höher oder niedriger liegen.',
  },
  how: {
    title: 'So wird gerechnet',
    paragraphs: [
      'Der Rechner nutzt die MET-Methode: Kalorien = MET × Körpergewicht in Kilogramm × Zeit in Stunden. Ein MET ist ein Vielfaches des Energieverbrauchs in Ruhe, und die Website des Compendiums nennt die Umrechnung 1 MET = 1 kcal pro kg und Stunde. Ihre Formel pro Minute (MET × 3,5 × Gewicht ÷ 200) ergibt etwa 5 % mehr; diese Seite verwendet die rundere Zahl 1.',
      'MET-Wert und Code jeder Aktivität stammen aus dem 2024 Adult Compendium of Physical Activities, einer Aktualisierung des Compendiums von 2011 (Ainsworth und Kollegen), das geschaffen wurde, damit Ergebnisse verschiedener Studien vergleichbar sind, und mit dem der Energiebedarf körperlicher Aktivität bei Erwachsenen beziffert wird. Zum Beispiel ist Gehen auf ebenem Boden mit 3,5–3,9 mph der Code 17200 mit einem MET-Wert von 4,8; bei 70 kg und 30 Minuten sind das 4,8 × 70 × 0,5 = 168 kcal.',
      'So liest du das Ergebnis: Die erste Zahl gilt für deine Einheit, die zweite zeigt, was eine volle Stunde derselben Aktivität bei deinem Gewicht ergäbe. Der MET-Wert gehört zur Aktivität, wie das Compendium sie beschreibt; ein anderes Tempo oder eine andere Anstrengung ergibt also eine andere Zahl. Geh- und Lauftempo gelten für ebenen, festen Untergrund.',
      'Die Zahl umfasst die gesamte Energie, die während der Aktivität verbraucht wird, einschließlich der Kalorien, die der Körper in dieser Zeit ohnehin in Ruhe verbraucht hätte. Sie ist nicht die zusätzliche Energie, die die Aktivität bringt.',
    ],
  },
  limits: {
    title: 'Grenzen des Rechners',
    text: 'Die Werte des Compendiums beschreiben einen durchschnittlichen Erwachsenen von 19 bis 59 Jahren bei der Aktivität, und das Compendium korrigiert sie nicht nach Alter, Körpermasse oder Geschlecht; seine Website berichtet, dass Standard-MET-Werte den gemessenen Energieverbrauch oft unterschätzen, und zwar stärker bei älteren Menschen oder bei höherer Körpermasse. Die tatsächliche Anstrengung hängt außerdem von Tempo, Steigung, Technik und Fitness ab, während die Tabelle für jede beschriebene Aktivität nur einen Wert angibt; nimm das Ergebnis daher als Schätzung. Der Rechner ist für Erwachsene gedacht; für Kinder und Jugendliche sowie Schwangere ist er nicht geeignet. Das Ergebnis ist eine allgemeine Information, keine medizinische Beratung, keine Diagnose und kein Plan für Gewicht oder Ernährung. Frage eine Ärztin oder einen Arzt, bevor du mit Bewegung beginnst oder sie steigerst, besonders wenn du schwanger oder unter 18 bist, eine Erkrankung oder eine Herzerkrankung hast.',
  },
  faqTitle: 'Häufige Fragen',
  faq: [
    {
      question: 'Wie viele Kalorien verbraucht ein 30-minütiger Spaziergang?',
      answer:
        'Das hängt von Gewicht und Tempo ab. Bei 70 kg ergibt zügiges Gehen mit 3,5–3,9 mph (MET 4,8) in 30 Minuten 4,8 × 70 × 0,5 = 168 kcal; bei gleichem Gewicht ergibt ein mäßiges Tempo von 2,8–3,4 mph (MET 3,8) 133 kcal.',
    },
    {
      question: 'Was ist ein MET?',
      answer:
        'Ein MET ist ein metabolisches Äquivalent, ein Vielfaches des Energieverbrauchs in Ruhe. Die Website des Compendiums definiert es als 3,5 ml Sauerstoff pro kg und Minute und rechnet 1 MET in etwa 1 kcal pro kg und Stunde um; eine Aktivität mit einem MET-Wert von 6 zählt also als sechsfacher Energieverbrauch der Ruhe.',
    },
    {
      question: 'Enthält das Ergebnis die Kalorien, die ich ohnehin in Ruhe verbrauchen würde?',
      answer:
        'Ja. MET × Gewicht × Zeit zählt die gesamte Energie, die während der Aktivität verbraucht wird, einschließlich dessen, was der Körper in derselben Zeit in Ruhe verbraucht hätte. Der Rechner zieht den Ruheanteil nicht ab, um nur die zusätzliche Energie der Aktivität zu zeigen.',
    },
    {
      question: 'Warum kann mein tatsächlicher Wert vom Ergebnis abweichen?',
      answer:
        'Das Compendium nennt für jede beschriebene Aktivität nur einen MET-Wert, aber der tatsächliche Verbrauch hängt auch von Tempo, Steigung, Technik, Fitness, Alter und Geschlecht ab. Die Website des Compendiums berichtet, dass Standard-MET-Werte den gemessenen Energieverbrauch oft unterschätzen; nimm das Ergebnis daher als Schätzung.',
    },
    {
      question: 'Warum stehen nur diese Aktivitäten zur Auswahl?',
      answer:
        'Die Seite listet sechzehn verbreitete Aktivitäten, jede aus einer Zeile des 2024 Adult Compendium, mit ihrem Code im Ergebnis. Eine Aktivität steht nur dann in der Liste, wenn ihr Wert in der Tabelle gelesen werden konnte.',
    },
  ],
};
