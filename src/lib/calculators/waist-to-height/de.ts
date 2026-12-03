import type { WaistToHeightCopy } from './types';

export const WAIST_TO_HEIGHT_DE: WaistToHeightCopy = {
  metaTitle: 'Taille-Größe-Verhältnis berechnen: NICE-Bereiche | Nutree',
  metaDescription:
    'Teile deinen Taillenumfang durch deine Körpergröße: Verhältnis, NICE-Bereich, Messanleitung und die Botschaft, die Taille unter der halben Größe zu halten.',
  h1: 'Taille-Größe-Verhältnis berechnen',
  intro:
    'Gib Taillenumfang und Körpergröße in derselben Einheit ein, um dein Taille-Größe-Verhältnis und den NICE-Bereich zu sehen, in den es fällt. Die schlichte Botschaft von NICE lautet: Halte deinen Taillenumfang unter der Hälfte deiner Körpergröße.',
  form: {
    legend: 'Deine Maße',
    unitMetric: 'cm',
    unitImperial: 'in',
    waist: 'Taillenumfang',
    height: 'Körpergröße',
    measureTitle: 'So misst du die Taille (NICE)',
    measureSteps: [
      'Suche den unteren Rand der Rippen und den oberen Rand der Hüftknochen.',
      'Lege ein Maßband um die Taille, in der Mitte zwischen diesen beiden Punkten, also knapp oberhalb des Bauchnabels.',
      'Atme vor dem Messen ganz normal aus.',
      'Miss Taille und Körpergröße in derselben Einheit, beide in Zentimetern oder beide in Zoll.',
    ],
    outOfRange: 'Das Tool ist für Erwachsene mit einem Taillenumfang von 40–250 cm (16–98 in) und einer Körpergröße von 120–230 cm (47–91 in).',
  },
  result: {
    title: 'Dein Ergebnis',
    ratio: 'Taille-Größe-Verhältnis',
    band: 'NICE-Bereich',
    bands: {
      below: { label: 'Unter 0,4', text: 'NICE gibt für Verhältnisse unter 0,4 keinen Bereich an.' },
      healthy: {
        label: 'Gesundes zentrales Körperfett (0,4 bis 0,49)',
        text: 'NICE beschreibt diesen Bereich als Hinweis auf kein erhöhtes Gesundheitsrisiko.',
      },
      increased: {
        label: 'Erhöhtes zentrales Körperfett (0,5 bis 0,59)',
        text: 'NICE beschreibt diesen Bereich als Hinweis auf ein erhöhtes Gesundheitsrisiko.',
      },
      high: {
        label: 'Hohes zentrales Körperfett (0,6 oder mehr)',
        text: 'NICE beschreibt diesen Bereich als Hinweis auf ein weiter erhöhtes Gesundheitsrisiko.',
      },
    },
    message: 'Die Botschaft von NICE: Versuche, deinen Taillenumfang unter der Hälfte deiner Körpergröße zu halten, also bei einem Verhältnis unter 0,5.',
    halfHeight: (value, unit) => `Die Hälfte deiner Körpergröße ist ${value} ${unit}.`,
    appliesTo:
      'NICE gibt an, dass diese Bereiche für Menschen mit einem BMI unter 35 beider Geschlechter und aller ethnischen Herkunft genutzt werden können, auch für Erwachsene mit viel Muskelmasse. Dieses Tool ist für Erwachsene gedacht und kennt deinen BMI nicht.',
  },
  how: {
    title: 'So wird gerechnet',
    paragraphs: [
      'Das Taille-Größe-Verhältnis ist der Taillenumfang geteilt durch die Körpergröße, beide in derselben Einheit. Beispiel: 96,5 cm ÷ 170 cm = 0,57 und 38 in ÷ 67 in = 0,57; NICE nennt beide als Beispiele. Das Tool rundet das Verhältnis wie diese Beispiele auf zwei Dezimalstellen.',
      'Die NICE-Leitlinie NG246 (Management von Übergewicht und Adipositas, 2025) ordnet das zentrale Körperfett nach diesem Verhältnis ein. Ein Verhältnis von 0,4 bis 0,49 bedeutet gesundes zentrales Körperfett und weist auf kein erhöhtes Gesundheitsrisiko hin. 0,5 bis 0,59 bedeutet erhöhtes zentrales Körperfett und weist auf erhöhte Gesundheitsrisiken hin. 0,6 oder mehr bedeutet hohes zentrales Körperfett und weist auf weiter erhöhte Gesundheitsrisiken hin. Unter 0,4 gibt NICE keinen Bereich an. Zu den genannten Risiken zählen Typ-2-Diabetes, Bluthochdruck und Herz-Kreislauf-Erkrankungen.',
      'NICE gibt an, dass diese Bereiche für Menschen mit einem BMI unter 35 beider Geschlechter und aller ethnischen Herkunft genutzt werden können, auch für Erwachsene mit viel Muskelmasse. NICE rät, bei Erwachsenen mit einem BMI unter 35 das Verhältnis zusätzlich zum BMI zu verwenden, weil Menschen mit einem BMI über 35 fast immer ein hohes Verhältnis haben.',
      'Die schlichte Botschaft von NICE lautet, den Taillenumfang unter der Hälfte der Körpergröße zu halten, also bei einem Verhältnis unter 0,5. NICE ermutigt Erwachsene mit einem BMI unter 35 außerdem, ihr Verhältnis selbst zu messen und sich von medizinischem Fachpersonal beraten zu lassen, wenn die Messung auf ein erhöhtes Gesundheitsrisiko hinweist.',
      'Zum Messen der Taille rät NICE, den unteren Rand der Rippen und den oberen Rand der Hüftknochen zu suchen, ein Maßband in der Mitte zwischen beiden (knapp oberhalb des Bauchnabels) um die Taille zu legen und vor dem Ablesen ganz normal auszuatmen.',
    ],
  },
  limits: {
    title: 'Grenzen dieses Rechners',
    text: 'Das Verhältnis entsteht aus zwei Messwerten und beschreibt, wie der Taillenumfang zur Körpergröße steht. Es misst das zentrale Körperfett, nicht Fitness oder die Gesundheit insgesamt, und sagt über einen Menschen nichts über diese Zahl hinaus. Die NICE-Bereiche gelten für Erwachsene, und das Tool kennt weder dein Alter noch deinen BMI, prüfe also, ob sie für dich zutreffen. Das Ergebnis ist eine allgemeine Information, keine medizinische Beratung und keine Diagnose. Frag eine Ärztin, einen Arzt oder eine andere Fachperson nach deinen Maßen, besonders wenn du schwanger oder unter 18 bist, eine Erkrankung hast oder früher eine Essstörung hattest.',
  },
  faqTitle: 'Häufige Fragen',
  faq: [
    {
      question: 'Was ist ein gesundes Taille-Größe-Verhältnis?',
      answer:
        'NICE nennt ein Verhältnis von 0,4 bis 0,49 gesundes zentrales Körperfett, das auf kein erhöhtes Gesundheitsrisiko hinweist. Die schlichte Botschaft lautet, den Taillenumfang unter der Hälfte der Körpergröße zu halten, also bei einem Verhältnis unter 0,5.',
    },
    {
      question: 'Gelten die gleichen Bereiche für Männer und Frauen und für jede ethnische Herkunft?',
      answer:
        'NICE gibt an, dass die Einteilungen für Menschen mit einem BMI unter 35 beider Geschlechter und aller ethnischen Herkunft genutzt werden können, auch für Erwachsene mit viel Muskelmasse. Das NICE-Gremium stellte fest, dass die Grenzwerte einzelner Studien für alle Herkünfte und beide Geschlechter meist bei etwa 0,5 lagen.',
    },
    {
      question: 'Warum wird das Verhältnis zusätzlich zum BMI verwendet?',
      answer:
        'Das NICE-Gremium hielt fest, dass der BMI das zentrale Körperfett nicht direkt misst und das Taille-Größe-Verhältnis es genauer abschätzt, weil es den Taillenumfang einbezieht. NICE rät, bei Erwachsenen mit einem BMI unter 35 beides zu verwenden.',
    },
    {
      question: 'Was bedeutet ein Verhältnis von 0,5 oder mehr?',
      answer:
        'NICE beschreibt 0,5 bis 0,59 als Hinweis auf erhöhte Gesundheitsrisiken und 0,6 oder mehr als Hinweis auf weiter erhöhte Risiken und ermutigt Menschen mit einem BMI unter 35, sich von medizinischem Fachpersonal beraten zu lassen, wenn die Messung auf ein erhöhtes Risiko hinweist. Das Tool kann nicht sagen, was ein Verhältnis für dich bedeutet; eine Ärztin oder ein Arzt kann es.',
    },
    {
      question: 'Wo genau messe ich die Taille?',
      answer:
        'Die NICE-Methode: Suche den unteren Rand der Rippen und den oberen Rand der Hüftknochen, lege ein Maßband in der Mitte zwischen diesen Punkten um die Taille, also knapp oberhalb des Bauchnabels, und atme vor dem Ablesen ganz normal aus. Miss deine Körpergröße in derselben Einheit.',
    },
  ],
};
