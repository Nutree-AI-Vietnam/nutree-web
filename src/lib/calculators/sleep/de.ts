import type { SleepCopy } from './types';

export const SLEEP_DE: SleepCopy = {
  metaTitle: 'Schlafrechner: Zubettgehen und Aufstehen nach Alter | Nutree',
  metaDescription:
    'Finde Schlafens- oder Aufstehzeiten passend zur AASM-Empfehlung für deine Altersgruppe, mit Einschlafzeit und optionalen 90-Minuten-Zyklen.',
  h1: 'Schlafrechner',
  intro:
    'Wähle eine Altersgruppe, gib die Zeit ein, zu der du aufstehen musst oder ins Bett gehen willst, und füge die Minuten hinzu, die du zum Einschlafen brauchst. So siehst du Zeiten, die zur empfohlenen Schlafmenge passen, mit Quellen und Grenzen.',
  form: {
    legend: 'Deine Angaben',
    ageGroup: 'Altersgruppe',
    ageGroups: {
      child: { label: 'Kind, 6 bis 12 Jahre', hint: 'AASM: 9 bis 12 Stunden Schlaf' },
      teen: { label: 'Jugendliche, 13 bis 17 Jahre', hint: 'AASM: 8 bis 10 Stunden Schlaf' },
      adult: { label: 'Erwachsene, ab 18 Jahren', hint: 'AASM und Sleep Research Society: 7 oder mehr Stunden Schlaf' },
    },
    modeLegend: 'Ich kenne meine',
    modeWake: 'Aufstehzeit',
    modeBed: 'Schlafenszeit',
    wakeTime: 'Aufstehzeit',
    bedTime: 'Schlafenszeit',
    latency: 'Minuten zum Einschlafen',
    latencyHint: 'Ein Startwert von 15, den du ändern kannst; er ist kein Durchschnitt.',
    outOfRange: 'Gib eine Uhrzeit und eine ganze Zahl von 0 bis 120 Minuten zum Einschlafen ein.',
  },
  result: {
    title: 'Dein Ergebnis',
    bedtimes: 'Ins Bett gehen um',
    wakeTimes: 'Aufwachen um',
    recommended: {
      child: 'Die AASM empfiehlt für Kinder von 6 bis 12 Jahren regelmäßig 9 bis 12 Stunden Schlaf pro 24 Stunden.',
      teen: 'Die AASM empfiehlt für Jugendliche von 13 bis 18 Jahren regelmäßig 8 bis 10 Stunden Schlaf pro 24 Stunden.',
      adult: 'Die AASM und die Sleep Research Society empfehlen für Erwachsene regelmäßig 7 oder mehr Stunden Schlaf pro Nacht.',
    },
    duration: (hours) => `${hours} Stunden Schlaf`,
    cyclesTitle: 'Als 90-Minuten-Zyklen',
    cyclesNote:
      'Ein Schlafzyklus beginnt alle 80 bis 100 Minuten von vorn, 90 Minuten sind also ein gerundeter Wert, und die Zyklen unterscheiden sich zwischen Menschen und im Verlauf der Nacht. Die empfohlene Dauer oben ist der belegte Teil; Zyklen sind nur eine andere Art, dieselben Zeiten zu lesen.',
    cycle: (count, hours, minutes) => `${count} Zyklen, ${minutes === '0' ? `${hours} Std.` : `${hours} Std. ${minutes} Min.`}`,
    evidenceNote:
      'Die Zeiten gehen davon aus, dass du nach den eingegebenen Minuten einschläfst und dann durchschläfst. Sie passen zur empfohlenen Dauer; sie versprechen nicht, wie du dich fühlen wirst.',
    hour12: false,
  },
  how: {
    title: 'So wird gerechnet',
    paragraphs: [
      'Die Seite rechnet von einer Uhrzeit aus rückwärts oder vorwärts. Gibst du eine Aufstehzeit ein, zieht sie die Schlafdauer und die Einschlafminuten ab und nennt eine Schlafenszeit. Gibst du eine Schlafenszeit ein, addiert sie die Einschlafminuten und die Schlafdauer und nennt eine Aufstehzeit. Die Zeiten laufen über Mitternacht: Aufstehen um 07:00 Uhr mit 8 Stunden Schlaf und 15 Minuten Einschlafzeit ergibt 22:45 Uhr am Vorabend.',
      'Die Schlafdauern stammen aus zwei Konsensstatements der American Academy of Sleep Medicine (AASM). Für Erwachsene empfehlen die AASM und die Sleep Research Society regelmäßig 7 oder mehr Stunden pro Nacht und ergänzen, dass mehr als 9 Stunden bei jungen Erwachsenen, bei Menschen mit Schlafschuld und bei Menschen mit Erkrankungen angemessen sein kann. Für Kinder von 6 bis 12 Jahren empfiehlt die AASM 9 bis 12 Stunden pro 24 Stunden, für Jugendliche von 13 bis 18 Jahren 8 bis 10 Stunden. Die Seite zeigt ganze Stunden innerhalb dieser Bereiche; bei Erwachsenen 7, 8 und 9 Stunden.',
      'Für Erwachsene zeigt die Seite die Zeiten auch als Vielfache von 90 Minuten. Das NHLBI sagt, dass ein Schlafzyklus alle 80 bis 100 Minuten von vorn beginnt und es meist vier bis sechs Zyklen pro Nacht gibt; 90 Minuten sind also ein gerundeter Wert, fünf Zyklen sind 7 Stunden 30 Minuten und sechs sind 9 Stunden. Auch die Mischung der Schlafstadien ändert sich im Lauf der Nacht, und die empfohlene Dauer ist der belegte Teil; Zyklen sind nur eine andere Art, dieselben Zeiten zu lesen. Für Kinder und Jugendliche werden sie nicht gezeigt, weil das NHLBI darauf hinweist, dass sich Schlafmuster mit dem Älterwerden verändern.',
      'Die AASM-Statements für Kinder unter 6 Jahren zählen Nickerchen zu den 24 Stunden, daraus lässt sich also keine Schlafenszeit nur für die Nacht ableiten; diese Altersgruppen sind deshalb nicht enthalten.',
    ],
  },
  limits: {
    title: 'Grenzen des Rechners',
    text: 'Die empfohlenen Dauern sind Schlafmengen für Gruppen von Menschen, kein Versprechen darüber, wie du dich fühlen oder wie gut du schlafen wirst, und der individuelle Schlafbedarf hängt von genetischen, verhaltensbezogenen, medizinischen und Umweltfaktoren ab, wie das AASM-Statement festhält. Der Rechner geht davon aus, dass du nach den eingegebenen Minuten einschläfst und durchschläfst; echte Nächte sind weniger regelmäßig. Die Zeiten sind allgemeine Informationen, keine medizinische Beratung, und der Rechner diagnostiziert oder behandelt kein Schlafproblem. Wenn du dauerhaft schlecht schläfst, sprich mit einer Ärztin oder einem Arzt. Frage auch dann, wenn du schwanger oder unter 18 bist oder eine Erkrankung hast und unsicher bist, wie viel Schlaf richtig für dich ist.',
  },
  faqTitle: 'Häufige Fragen',
  faq: [
    {
      question: 'Wie viele Stunden Schlaf brauche ich?',
      answer:
        'Die AASM und die Sleep Research Society empfehlen für Erwachsene regelmäßig 7 oder mehr Stunden pro Nacht. Die AASM empfiehlt 9 bis 12 Stunden für Kinder von 6 bis 12 Jahren und 8 bis 10 Stunden für Jugendliche von 13 bis 18 Jahren. Der individuelle Bedarf schwankt, das sind also Empfehlungen für Gruppen, keine Zahl, die für jeden Menschen passt.',
    },
    {
      question: 'Wann sollte ich ins Bett gehen, wenn ich um 06:30 Uhr aufstehe?',
      answer:
        'Wenn du 15 Minuten zum Einschlafen brauchst, bedeuten 7 Stunden Schlaf: um 23:15 Uhr im Bett, 8 Stunden um 22:15 Uhr und 9 Stunden um 21:15 Uhr. Gib oben deine eigene Aufstehzeit und Einschlafminuten ein, um deine Zeiten zu sehen.',
    },
    {
      question: 'Dauert ein Schlafzyklus wirklich 90 Minuten?',
      answer:
        'Ungefähr. Das NHLBI sagt, ein Zyklus beginnt alle 80 bis 100 Minuten von vorn, meist mit vier bis sechs Zyklen pro Nacht, und Tiefschlaf kommt eher früh in der Nacht vor, REM-Schlaf später. 90 Minuten sind also ein gerundeter Wert, und Zyklen zu zählen ersetzt nicht die empfohlene Dauer.',
    },
    {
      question: 'Warum gibt es keine Zeiten für Babys und Kleinkinder?',
      answer:
        'Die AASM-Empfehlungen für Kinder unter 6 Jahren gelten pro 24 Stunden einschließlich Nickerchen, lassen sich also nicht in eine einzige Schlafenszeit für die Nacht umrechnen. Für Säuglinge unter 4 Monaten gab die AASM keine Empfehlung ab, wegen der großen normalen Schwankung und der begrenzten Datenlage.',
    },
    {
      question: 'Kann dieser Rechner bei Schlaflosigkeit oder schlechtem Schlaf helfen?',
      answer:
        'Nein. Er rechnet nur mit der empfohlenen Dauer und den Zeiten, die du eingibst, und diagnostiziert oder behandelt nichts. Wenn du dauerhaft schlecht schläfst, sprich mit einer Ärztin oder einem Arzt.',
    },
  ],
};
