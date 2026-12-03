import type { BodyFatCopy } from './types';

export const BODY_FAT_DE: BodyFatCopy = {
  metaTitle: 'Körperfett-Rechner: Schätzung nach US-Navy-Methode | Nutree',
  metaDescription:
    'Schätze den Körperfettanteil aus Größe, Hals- und Taillenumfang (bei Frauen auch Hüfte) mit der Umfangsmethode der US Navy, mit Messanleitung und Fehlerbereich.',
  h1: 'Körperfett-Rechner',
  intro:
    'Gib Größe, Hals- und Taillenumfang (bei Frauen auch den Hüftumfang) ein, um den Körperfettanteil mit der Umfangsmethode der US Navy zu schätzen. Das Ergebnis ist eine Schätzung mit einem Fehler von mehreren Prozentpunkten, keine Messung.',
  form: {
    legend: 'Deine Maße',
    neck: 'Halsumfang',
    waist: 'Taillenumfang',
    hip: 'Hüftumfang',
    optional: 'optional',
    measureTitle: 'So misst du',
    measure: {
      height: 'Größe: aufrecht und ohne Schuhe stehen.',
      neck: 'Hals: direkt unterhalb des Kehlkopfs (Adamsapfel) messen, das Maßband liegt flach auf der Haut.',
      waist: 'Taille: an der schmalsten Stelle des Rumpfes messen, das Maßband waagerecht und flach auf der Haut.',
      waistMale: 'Taille: auf Höhe des Bauchnabels messen, das Maßband waagerecht und flach auf der Haut.',
      hip: 'Hüfte: an der breitesten Stelle des Gesäßes herum messen, das Maßband waagerecht.',
    },
    outOfRange:
      'Bitte prüfe die Maße. Das Tool akzeptiert eine Größe von 120–230 cm (47–91 in), einen Hals von 20–70 cm (8–28 in), eine Taille von 40–250 cm (16–98 in) und eine Hüfte von 50–250 cm (20–98 in).',
    failures: {
      'waist-not-above-neck': 'Die Taille (bei Frauen plus Hüfte) muss größer sein als der Hals. Bitte prüfe diese Maße.',
      implausible: 'Diese Maße ergeben einen Wert, den die Methode nicht ausdrücken kann. Bitte prüfe sie.',
    },
  },
  result: {
    title: 'Dein Ergebnis',
    bodyFat: 'Geschätzter Körperfettanteil',
    percent: '%',
    fatMass: 'Geschätzte Fettmasse',
    leanMass: 'Geschätzte fettfreie Masse',
    estimateNote:
      'Das ist eine Schätzung. Der Standardfehler der Methode wird mit 3 bis 4 Prozentpunkten Körperfett angegeben, ein gemessener Wert kann also mehrere Punkte höher oder niedriger liegen. Eine DEXA-Untersuchung oder eine ähnliche Messung liefert einen gemessenen Wert.',
  },
  how: {
    title: 'So wird gerechnet',
    paragraphs: [
      'Die Methode der US Navy schätzt die Körperdichte aus Umfängen und Größe und rechnet die Dichte mit der Siri-Gleichung in Körperfett um: Körperfett % = 495 ÷ Dichte − 450. Die Gleichungen stammen von Hodgdon und Beckett (Naval Health Research Center, 1984), die sie an einer Stichprobe von Marinesoldaten entwickelten.',
      'Mit Längen in Zentimetern und dem Logarithmus zur Basis 10 lautet die Dichte bei Männern 1,0324 − 0,19077 × log10(Taille − Hals) + 0,15456 × log10(Größe). Bei Frauen ist sie 1,29579 − 0,35004 × log10(Taille + Hüfte − Hals) + 0,22100 × log10(Größe).',
      'Ein Beispiel: Ein Mann mit 178 cm Größe, 38 cm Halsumfang und 86 cm Taillenumfang hat Taille − Hals = 48 cm. Seine Dichte ist 1,0324 − 0,19077 × 1,6812 + 0,15456 × 2,2504 = 1,0595, also ist das Körperfett 495 ÷ 1,0595 − 450 = 17,2 %.',
      'Wenn du auch dein Gewicht eingibst, multipliziert das Tool es mit dem geschätzten Prozentsatz zur Fettmasse und zieht diese ab, um die fettfreie Masse zu erhalten, also alles, was kein Fett ist: Muskeln, Knochen, Wasser und Organe.',
      'Das Tool gibt dir die Zahl und den Fehler der Methode an und versieht die Zahl mit keiner Kategorie.',
    ],
  },
  limits: {
    title: 'Grenzen dieses Rechners',
    text: 'Jede Zahl ist eine Schätzung. Der Standardfehler der Schätzung wird mit 3 bis 4 Prozentpunkten Körperfett angegeben. In einer Studie mit US-Marines lieferte die Methode bei schlanken Menschen eher zu hohe und bei Menschen mit mehr Körperfett eher zu niedrige Werte, und in einer Studie von 2023 mit Rekruten lag sie im Mittel etwa 6 Punkte unter der DXA; der Fehler ist also nicht nur zufällig. Die Autoren der Marine-Studie schlossen, dass die Methode nicht taugt, wenn eine quantitative Messung der Körperzusammensetzung nötig ist. Auch wo und wie das Maßband angelegt wird, verändert das Ergebnis. Das Tool ist für Erwachsene gedacht. Das Ergebnis ist eine allgemeine Information, keine medizinische Beratung und keine Diagnose, und es sagt nicht, wie dein Körper sein sollte. Frag eine Ärztin, einen Arzt oder eine andere Fachperson nach der Körperzusammensetzung, besonders wenn du schwanger oder unter 18 bist, eine Erkrankung hast oder früher eine Essstörung hattest.',
  },
  faqTitle: 'Häufige Fragen',
  faq: [
    {
      question: 'Wie genau ist die Körperfett-Methode der US Navy?',
      answer:
        'Ihr Standardfehler der Schätzung wird mit 3 bis 4 Prozentpunkten Körperfett angegeben, und geschulte Messende wiederholen die Messungen auf etwa 1 Punkt genau. Gegenüber der DXA lag sie je nach Gruppe mal höher, mal niedriger als der gemessene Wert. Nimm das Ergebnis deshalb als grobe Schätzung.',
    },
    {
      question: 'Sagt das Tool, ob meine Zahl gut oder schlecht ist?',
      answer:
        'Nein. Es gibt eine Zahl aus, kein Urteil. Eine Schätzung mit einem Fehler von mehreren Punkten sagt über einen einzelnen Menschen wenig, und eine Kategorie würde mehr Genauigkeit vortäuschen, als die Methode hat. Wenn dich deine Körperzusammensetzung oder deine Gesundheit beschäftigt, frag eine Ärztin oder einen Arzt.',
    },
    {
      question: 'Wie messe ich Hals, Taille und Hüfte?',
      answer:
        'Nimm ein flexibles Maßband, das flach auf der Haut liegt. Miss den Hals direkt unterhalb des Kehlkopfs. Miss die Taille bei Männern auf Höhe des Bauchnabels und bei Frauen an der schmalsten Stelle des Rumpfes. Bei Frauen misst du die Hüfte an der breitesten Stelle des Gesäßes. Miss deine Größe aufrecht und ohne Schuhe.',
    },
    {
      question: 'Warum muss bei Männern die Taille größer sein als der Hals?',
      answer:
        'Die Gleichung verwendet den Logarithmus von Taille minus Hals, den es nur gibt, wenn diese Differenz größer als null ist. Zeigt das Tool kein Ergebnis, prüfe, ob du beide Stellen gemessen und in derselben Einheit eingegeben hast.',
    },
    {
      question: 'Wie unterscheidet sich das vom BMI?',
      answer:
        'Der BMI nutzt nur Gewicht und Größe. Diese Methode nutzt Größe und Umfänge, das Gewicht ist optional: Es dient nur dazu, dein Gewicht in Fettmasse und fettfreie Masse aufzuteilen. Beides sind Schätzungen, und keines ist eine Diagnose.',
    },
  ],
};
