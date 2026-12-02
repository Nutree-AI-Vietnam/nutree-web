import type { IntlPagesContent } from '../types';

export const why: IntlPagesContent['why'] = {
  title: 'Warum Nutree Vielbeschäftigten aus Skinny Fat heraushilft',
  description:
    'Warum Vielbeschäftigte im Skinny Fat stecken bleiben und wie Nutree Essensentscheidungen mit sich anpassenden Zielen reduziert.',
  copy: {
    badge: 'Raus aus Skinny Fat',
    heroTitle: 'Warum Nutree zu Vielbeschäftigten passt, die dem Skinny-Fat-Zustand entkommen wollen',
    heroSubtitle:
      'Dir fehlt nicht die Disziplin. Dir fehlt Platz im Kopf. Nutree übernimmt das Zählen, Planen und Anpassen, damit gutes Essen nicht zum zweiten Job wird.',
    dropout: {
      title: 'Anteil der Personen, die aufgehört hatten, ihre Mahlzeiten zu erfassen, Monat für Monat',
      month: 'Monat {n}',
      caption:
        'Ein sechsmonatiges Abnehmprogramm mit 142 Personen, die ihre Mahlzeiten von Hand auf einer Website erfassten. Im sechsten Monat hatte etwa jede dritte Person ganz aufgehört. Die Studie hat Nutree nicht untersucht.',
      alt: 'Balkendiagramm: 6 % der Teilnehmenden hatten im Monat 2 aufgehört zu erfassen, 13 % im Monat 3, 22 % im Monat 4, 31 % im Monat 5 und 34 % im Monat 6.',
    },
    problem: {
      title: 'Skinny Fat ist kein Charakterfehler. Es ist ein voller Kopf.',
      p1: 'Dein Tag ist schon eine lange Kette von Entscheidungen: was du zuerst beantwortest, was du auf morgen schiebst, was du im Meeting sagst, welchen Weg du nach Hause nimmst. Jede kostet ein bisschen Aufmerksamkeit.',
      p2: 'Am Abend ist davon nicht mehr viel übrig. Und genau dann kommt die schwerste Essensfrage des Tages:',
      quote: 'Was esse ich heute Abend, um in einem kleinen Defizit zu bleiben, genug Protein zu bekommen und morgen trotzdem zu trainieren?',
      p3: 'Also nimmst du, was gerade einfach ist, und lässt das Training ausfallen. Die Waage bleibt, wo sie war, und der Spiegel auch. Ein Abend wie dieser ändert nichts. Monate solcher Abende sind es, die Skinny Fat bleiben lassen.',
      chartTitle: 'Übrige Aufmerksamkeit im Tagesverlauf',
      chartTimes: ['Morgen', 'Mittag', 'Abend'],
      chartQuestion: '„Was esse ich heute Abend?“',
      chartNote: 'Illustration der Idee, keine Messung.',
    },
    cost: {
      title: 'Von Hand zu erfassen funktioniert. Die meisten halten es nicht durch.',
      intro:
        'Aufzuschreiben, was man isst, gehört zu den am besten untersuchten Gewohnheiten beim Gewichtsmanagement. Das Problem ist der Preis, den du dafür jeden Tag zahlst.',
      stats: [
        { stat: '23 Min.', label: 'pro Tag für das Erfassen von Mahlzeiten im ersten Monat eines sechsmonatigen Programms', source: 'harvey' },
        { stat: '34,5 %', label: 'der Teilnehmenden hatten im sechsten Monat ganz aufgehört zu erfassen', source: 'harvey' },
        { stat: 'Über 50 %', label: 'des abgenommenen Gewichts kamen innerhalb von zwei Jahren wieder drauf, nach 29 Langzeitstudien', source: 'hall' },
      ],
      note: 'Im selben Programm erfassten die Personen, die am meisten abnahmen, etwa dreimal am Tag. Häufiges Dranbleiben war wichtiger als perfektes Erfassen.',
    },
    friction: {
      title: 'Ein Kalorienzähler gibt dir einen zweiten Job',
      intro:
        'Bei Skinny Fat geht es um die Körperzusammensetzung, nicht nur um Kalorien: genug Protein, um Muskeln zu erhalten und aufzubauen, ein kleines Defizit, um Fett zu verlieren, und regelmäßiges Training. Ein klassischer Zähler überlässt dir die ganze Arbeit bei jeder Mahlzeit.',
      manualLabel: 'Eine Mahlzeit, wie üblich',
      steps: [
        '150 g Hähnchenbrust abwiegen',
        'Den Barcode der Reispackung scannen',
        'Nach „Olivenöl, 1 EL“ suchen',
        'Den Eintrag von Hand korrigieren, wenn du mehr gegessen hast',
        'Das Ganze drei- bis fünfmal am Tag wiederholen',
      ],
      nutreeLabel: 'Eine Mahlzeit mit Nutree',
      nutreeStep: 'Mach ein Foto',
      nutreeDetail:
        'Nutree erkennt das Essen, schätzt Kalorien und Makros und aktualisiert, was für den Tag noch übrig ist. Du korrigierst nur, wenn es danebenliegt.',
      outro: 'Weniger Arbeit pro Mahlzeit heißt weniger Gründe, in der zweiten Woche aufzugeben.',
    },
    formula: {
      title: 'Die Formel ist einfach. Sie jeden Tag umzusetzen ist das Schwere.',
      p1: 'Aus Skinny Fat herauszukommen bedeutet Körperrekomposition: Fett verlieren und dabei Muskeln erhalten oder aufbauen. Sie beruht auf drei Dingen, die zusammen laufen.',
      parts: [
        { name: 'Ein kleines Kaloriendefizit', desc: 'Genug, um Fett zu verlieren, klein genug, damit du weiter trainieren kannst.' },
        { name: 'Genug Protein', desc: 'Damit das verlorene Gewicht Fett ist und nicht die Muskeln, die du behalten willst.' },
        { name: 'Regelmäßiges Krafttraining', desc: 'Das Signal, das deinem Körper sagt, Muskeln zu erhalten und aufzubauen.' },
      ],
      result: 'Rekomposition',
      p2: 'Nichts davon ist neu. Schwer ist es, alle drei jeden Tag gleichzeitig durchzuhalten, ohne auszubrennen. Nutree übernimmt das Rechnen und Anpassen; du isst und trainierst.',
    },
    solution: {
      title: 'Was Nutree dir abnimmt',
      intro: 'Vier Dinge, die du nicht mehr selbst ausrechnen musst.',
      features: [
        {
          title: 'Foto von deiner Mahlzeit',
          desc: 'Ein Foto. Nutree erkennt die Zutaten und schätzt Kalorien, Protein, Kohlenhydrate und Fett. Keine Waage, kein Durchsuchen von Listen.',
        },
        {
          title: 'Ziele, die sich im Tagesverlauf anpassen',
          desc: 'Leichtes Mittagessen? Dein Proteinziel fürs Abendessen steigt von selbst. Du siehst, was übrig ist, keine Rechenaufgabe.',
        },
        {
          title: 'Ein Wochenbudget, das sich neu verteilt',
          desc: 'Heute mehr oder weniger gegessen als geplant? Nutree verteilt die Differenz auf die verbleibenden Tage, damit die Woche trotzdem aufgeht.',
        },
        {
          title: 'Wissen, was du als Nächstes isst',
          desc: 'Mahlzeitenideen, die zu den Kalorien und dem Protein passen, die dir noch bleiben, rund um Essen, das du magst.',
        },
      ],
    },
    weekly: {
      title: 'Ein schwerer Tag macht die Woche nicht zunichte',
      p1: 'Viele Pläne scheitern an einem einzigen Abendessen. Du schießt drüber, entscheidest, der Tag sei verloren, dann die Woche, dann der Plan. Psychologen nennen das den „Jetzt ist es auch egal“-Effekt.',
      p2: 'Nutree rechnet in Wochen. Ein schwerer Mittwoch wird zu etwas niedrigeren Zielen von Donnerstag bis Sonntag. Es gibt nichts nachzuholen und nichts neu zu starten.',
      days: ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'],
      legendPlan: 'Tagesplan',
      legendOver: 'Ein schwererer Tag',
      legendAdjusted: 'Angepasste Ziele',
      note: 'Illustration, wie sich das Wochenbudget verhält, keine Daten. Nutree hält das Protein stabil und setzt eine Untergrenze für die täglichen Kalorien.',
      alt: 'Illustration: sieben Tagesbalken. Der Mittwoch liegt über der Planlinie; Donnerstag bis Sonntag liegen etwas darunter, sodass die Wochensumme gleich bleibt.',
    },
    day: {
      title: 'Ein Tag mit Nutree',
      steps: [
        { time: 'Morgen', text: 'Öffne Nutree und sieh ein Frühstück, das zu deinem Tag passt. Kein Suchen, kein Raten.' },
        { time: 'Mittag', text: 'Fotografiere deinen Teller. Was dir an Protein und Kalorien bleibt, aktualisiert sich sofort.' },
        { time: 'Nachmittag', text: 'Lust auf einen Snack? Sieh nach, wie viel Protein noch fehlt, und wähle aus passenden Ideen.' },
        { time: 'Abend', text: 'Deine Ziele berücksichtigen den Tag schon. Ideen fürs Abendessen warten. Du isst.' },
      ],
      outro: 'Weniger Essensentscheidungen lassen mehr Aufmerksamkeit für das, was nur du tun kannst, das Training eingeschlossen.',
    },
    journey: {
      title: 'So sehen die ersten drei Monate aus',
      intro: 'Rekomposition ist langsam und summiert sich. Das ändert sich Monat für Monat in dem, was du tust.',
      monthLabel: 'Monat {n}',
      months: [
        { title: 'Erfassen wird zum Reflex', desc: 'Ein Foto bei jeder Mahlzeit. Du gewöhnst dich an dein Proteinziel und daran zu sehen, was für den Tag übrig ist.' },
        { title: 'Du fängst an, in Wochen zu denken', desc: 'Ein Essen auswärts ist kein Grund mehr, aufzugeben. Das Budget verschiebt sich und du machst weiter.' },
        { title: 'Es läuft fast von selbst', desc: 'Du kennst deine üblichen Mahlzeiten und deine Schwachstellen. Essen nimmt weniger Platz im Kopf ein; das Training mehr.' },
      ],
      note: 'Körper verändern sich unterschiedlich schnell, und Nutree verspricht kein Ergebnis. Es macht den täglichen Teil leichter. Das ist allgemeine Ernährungsorientierung, keine medizinische Beratung.',
    },
    sources: {
      title: 'Quellen',
      intro: 'Die Zahlen auf dieser Seite stammen aus diesen beiden Fachartikeln.',
      researchLink: 'Wie Nutree seine Ziele berechnet, mit der vollständigen Quellenliste',
    },
    cta: {
      title: 'Raus aus Skinny Fat, ohne den Verstand zu verlieren.',
      subtext: 'Erhalte einen Ernährungsplan, der auf dich zugeschnitten ist, und klarere Orientierung bei jeder Mahlzeit.',
      fineprint: 'Für iOS und Android. Die Preise werden in der App angezeigt, bevor du abonnierst.',
    },
  },
};
