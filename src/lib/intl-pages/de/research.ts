import { referencesWithSupports } from '../../../app/(vi)/research/research-content';
import type { IntlPagesContent } from '../types';

export const research: IntlPagesContent['research'] = {
  title: 'Wissenschaft & Quellen | Nutree',
  description:
    'Nutrees Ernährungsschätzungen folgen begutachteten Fachartikeln, Referenzen der öffentlichen Gesundheit und dokumentierten Produktregeln. Diese Seite zeigt die Quellen, die Formeln und die Grenzen.',
  copy: {
    eyebrow: 'Transparenz der Evidenz',
    title: 'Wissenschaft & Quellen',
    summary:
      'Nutrees Ernährungsschätzungen folgen begutachteten Fachartikeln, Referenzen der öffentlichen Gesundheit und dokumentierten Produktregeln. Diese Seite zeigt die Quellen, die Formeln und die Grenzen.',
    reviewed: 'Zuletzt geprüft: 29. August 2026',
    contents: 'Auf dieser Seite',
    methodology: 'Wie Nutree deine Ziele schätzt',
    sequence: [
      { title: 'Profil', detail: 'Du gibst die Profildaten an, die für die Schätzungen verwendet werden.' },
      { title: 'Geschätzter BMR', detail: 'Nutree schätzt den Energieumsatz in Ruhe; den Stoffwechsel misst es nicht.' },
      { title: 'Aktivitäts-Basiswert', detail: 'Ein Berufs-/Aktivitätsfaktor bildet den Basiswert. Bewegung, die du erfasst, wird separat behandelt.' },
      { title: 'Zielanpassung', detail: 'Die App wendet auf die Schätzung eine zielspezifische Produktregel an.' },
      { title: 'Makroverteilung', detail: 'Zuerst werden die Regeln für Protein und Fett festgelegt; die verbleibenden Zielkalorien gehen an die Kohlenhydrate.' },
      { title: 'Wöchentliche Umverteilung', detail: 'Frühere erfasste Tage können spätere Ziele anheben oder senken. Morgen springt nicht auf den ursprünglichen Tagesplan zurück.' },
    ],
    sections: [
      {
        id: 'estimates',
        title: 'Schätzungen, keine Messungen',
        paragraphs: [
          'Ist der Körperfettanteil nicht bekannt, verwendet Nutree die Mifflin-St-Jeor-Gleichung. Ist er bekannt, nutzt Nutree als alternative Schätzung eine Katch-McArdle-Berechnung aus der fettfreien Masse. Keines der beiden Ergebnisse ist eine direkte Messung des Stoffwechsels, und Nutree behauptet nicht, dass einer der beiden Wege für jeden Menschen genauer ist.',
          'Der Basiswert verwendet außerdem einen Berufs-/Aktivitätsfaktor für Alltagsbewegung außerhalb des Trainings. Bewegung, die du erfasst, wird separat angerechnet, statt diesen Basiswert zu erhöhen.',
        ],
      },
      {
        id: 'macros',
        title: 'Makros und angezeigte Kalorien',
        paragraphs: [
          'Nutree beginnt die Makroziele mit körpergewichtsbasierten Proteinregeln, wendet Fettregeln an und weist dann die verbleibenden Zielkalorien den Kohlenhydraten zu. Die veröffentlichte Sporternährungsliteratur liefert nützlichen Kontext zu Protein und Kohlenhydraten, bestätigt aber nicht jede Produktschwelle oder jedes Ergebnis.',
          'Die Kalorien der Ernährungs-Engine werden aus den Makrogramm-Werten nach Rundung auf eine Nachkommastelle abgeleitet. Es sind Schätzungen, die von Lebensmitteletiketten, Datenbanken und Labormessungen abweichen können.',
        ],
      },
      {
        id: 'weekly',
        title: 'Wöchentliche Anpassung',
        paragraphs: [
          'Das Körpergewicht folgt dem durchschnittlichen Energieungleichgewicht über Tage und Wochen, nicht einem einzigen perfekten Tag. Deshalb arbeitet Nutree mit einem wöchentlichen Kalorienbudget. Wer früh in der Woche weniger isst, kann spätere Tagesziele anheben; wer mehr isst, kann sie senken. Morgen springt nicht auf den ursprünglichen Tagesplan zurück.',
          'Studien zu ungleichmäßigen Wochenmustern bei Erwachsenen mit Übergewicht zeigen einen ähnlichen Gewichtsverlust wie bei einer gleichmäßigen Tagesdiät. Sie prüfen Nutrees Regel zur Aufteilung übriger Kalorien nicht. Nutree hält das Protein fest, passt Kohlenhydrate und Fett innerhalb der App-Grenzen an und kann eine auf dem BMR basierende Untergrenze anwenden. Das sind Schutzmechanismen des Produkts, keine klinische Behandlung und kein Carb-Cycling-Protokoll.',
        ],
      },
      {
        id: 'bmi',
        title: 'BMI: Kontext und Grenzen',
        paragraphs: [
          'Der BMI ist ein Screening- und Klassifikationsmaß aus Gewicht und Körpergröße. Er ist weder eine Diagnose noch ein direktes Maß für das Körperfett.',
          'Die Auslegung kann je nach Körperzusammensetzung, Alter, Schwangerschaft, Bevölkerungsgruppe und klinischem Kontext variieren. Nutze ihn als einen Baustein des Kontexts, nicht als individuelle Gesundheitsaussage.',
        ],
      },
    ],
    detailsTitle: 'Berechnungsdetails: Nutrees Produktregeln',
    details: [
      'Die vollständige TDEE-Berechnung wendet Zielanpassungen von −300 kcal für Definition, +300 kcal für Aufbau und 0 kcal für Rekomposition an.',
      'Die vollständige TDEE-Berechnung setzt kein Ziel unter den geschätzten BMR oder unter das geschlechtsspezifische Minimum der App: 1.200 kcal für weibliche und 1.500 kcal für männliche Profile.',
      'Grenzen für Protein, Fett und Kohlenhydrate, Obergrenzen für tägliche Änderungen und die BMR-Untergrenze von 85 % des Standard-Tagesziels sind Schutzmechanismen der Umsetzung. Sie sind keine klinischen Verordnungen und nicht für jeden Menschen durch Evidenz bestätigt.',
    ],
    detailsNote: 'Diese Werte beschreiben das aktuelle Verhalten der App und können sich ändern. Sie sind nicht als medizinischer Rat zu verstehen.',
    referencesTitle: 'Quellen',
    referencesIntro:
      'Diese maßgeblichen Quellen liefern Kontext für die oben begrenzten Aussagen. Sie bestätigen nicht jede Produktregel von Nutree.',
    references: referencesWithSupports({
      who: 'Kontext zu BMI-Screening und -Klassifikation; der BMI ist weder eine Diagnose noch ein direktes Maß für das Körperfett.',
      yepes: 'Kontext zu bildbasierten Umfrageinstrumenten für die Körpergröße; er macht BMI oder bildbasierte Schätzungen nicht zur Diagnose.',
      mifflin: 'Kontext zur Vorhersagegleichung von Mifflin-St Jeor.',
      hall: 'Kontext, dass die Gewichtsveränderung dem durchschnittlichen Energieungleichgewicht über die Zeit folgt, nicht einem einzelnen perfekten Tag. Sie bestätigt weder Nutrees Regel zur Aufteilung übriger Kalorien noch die Tageslimits.',
      morton: 'Kontext zur Proteinzufuhr; sie bestätigt nicht jede Makroregel von Nutree.',
      kerksick: 'Breiter Kontext der Sporternährung, keine Bestätigung von Nutrees genauen Zielen.',
      helms: 'Kontext für vorsichtige wöchentliche Fettverlustraten (etwa 0,5–1 % des Körpergewichts) und dafür, zuerst das Protein festzulegen, mit den restlichen Kalorien aus Kohlenhydraten und Fett. Sie bestätigt weder Nutrees Umverteilung übriger Kalorien noch die genauen Tageslimits.',
      harvie: 'Kontext, dass ein ungleichmäßiges Wochenmuster bei Erwachsenen mit Übergewicht einen ähnlichen Gewichtsverlust bewirken kann wie eine gleichmäßige Tagesdiät. Sie prüft Nutrees Umverteilung übriger Kalorien nicht.',
      burke: 'Kontext zu Kohlenhydraten für Training und Wettkampf.',
      trexler: 'Kontext zu den TDEE-Bestandteilen und zur metabolischen Anpassung; sie bestätigt Nutrees Umverteilung nicht.',
    }),
    disclaimerTitle: 'Medizinischer Hinweis',
    disclaimer:
      'Die Ergebnisse von Nutree sind Schätzungen zu Bildungszwecken, kein medizinischer Rat, keine Diagnose und kein Behandlungsplan. Sprich mit einer qualifizierten medizinischen Fachperson, wenn du eine Erkrankung hast, schwanger bist, eine Vorgeschichte mit Essstörungen hast, medikamentenbezogenen Bedarf hast oder ein Ziel unter der in der App angezeigten Untergrenze brauchst.',
    sourceLink: 'Quelle öffnen',
  },
};
