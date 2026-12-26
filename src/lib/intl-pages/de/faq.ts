import type { TranslationStrings } from '../../translations';

export const faq: TranslationStrings['faq'] = {
  pageTitle: 'Häufig gestellte Fragen',
  pageDescription:
    'Antworten auf häufige Fragen zu Nutree: Mahlzeiten eintragen, Abonnements, Konto löschen, Sprachen und wie du den Support erreichst.',
  sections: [
    {
      title: 'Erste Schritte',
      items: [
        {
          question: 'Was ist Nutree AI?',
          answer: 'Nutree ist ein KI-Ernährungsassistent, der deine Makros trackt, Mahlzeiten plant und deine Tagesziele automatisch anpasst. Es ist nicht nur ein Kalorienzähler – Nutree versteht deine Ziele und passt dein Wochenbudget an, damit du auch im echten Leben auf Kurs bleibst.',
        },
        {
          question: 'Wie erstelle ich ein Konto?',
          answer: 'Lade die Nutree-App herunter und melde dich mit deinem Google- oder Apple-Konto an. Du brauchst keine E-Mail-Adresse und kein Passwort.',
        },
        {
          question: 'Welche Sprachen unterstützt Nutree?',
          answer: 'Die Nutree-App unterstützt 16 Sprachen: Englisch, Vietnamesisch, Spanisch, Französisch, Deutsch, Japanisch, vereinfachtes Chinesisch, traditionelles Chinesisch, Koreanisch, Thai, Indonesisch, Malaiisch, Russisch, Khmer, Birmanisch und Arabisch. Die wichtigsten Seiten von nutreeai.com gibt es in denselben 16 Sprachen; der Blog ist auf Englisch, Vietnamesisch und Japanisch verfügbar.',
        },
      ],
    },
    {
      title: 'Mahlzeiten tracken',
      items: [
        {
          question: 'Wie trage ich eine Mahlzeit ein?',
          answer: 'Du kannst eine Mahlzeit eintragen, indem du ein Foto machst, einen Barcode scannst oder deine Mahlzeit in einfachen Worten beschreibst. Die KI zerlegt die Zutaten und berechnet die Makros automatisch.',
        },
        {
          question: 'Wie genau ist der KI-Mahlzeitenscan?',
          answer: 'Die KI analysiert jede Zutat einzeln, um eine hohe Genauigkeit zu erreichen. Du kannst die Ergebnisse nach dem Scan jederzeit prüfen und bearbeiten.',
        },
        {
          question: 'Kann ich eine Mahlzeit nach dem Scan bearbeiten?',
          answer: 'Ja. Tippe auf eine beliebige eingetragene Mahlzeit, um Zutaten zu bearbeiten, Portionen anzupassen oder fehlende Zutaten hinzuzufügen.',
        },
        {
          question: 'Was, wenn die KI mein Essen nicht erkennt?',
          answer: 'Nutze die manuelle Texteingabe, um deine Mahlzeit zu beschreiben. Die KI versteht die meisten Beschreibungen von Gerichten in den 16 Sprachen der App.',
        },
        {
          question: 'Wie viele Mahlzeiten kann ich scannen?',
          answer: 'Dein personalisierter Plan enthält unbegrenzte KI-Scans, Mahlzeitenvorschläge und alle Funktionen.',
        },
      ],
    },
    {
      title: 'Ernährung und Ziele',
      items: [
        {
          question: 'Wie werden meine Tagesziele berechnet?',
          answer: 'Die Tagesziele basieren auf deinen Körperdaten, deinem Aktivitätsniveau und deinem Ziel und werden mit dem TDEE (Total Daily Energy Expenditure, Gesamtenergieumsatz pro Tag) nach evidenzbasierten Formeln berechnet.',
        },
        {
          question: 'Was ist die Funktion Wochenbudget?',
          answer: 'Du hast ein Kalorienbudget für die Woche, nicht sieben identische Tage. Wenn du früher in der Woche weniger isst, können spätere Tagesziele steigen; wenn du mehr isst, können sie sinken. Der nächste Tag setzt sich nicht auf deinen ursprünglichen Tagesplan zurück. Das Protein bleibt fest; Kohlenhydrate und Fett können sich verschieben. Das ist eine Produktregel von Nutree, die sich am Kontext der wöchentlichen Energiebilanz orientiert, kein klinisches Carb-Cycling-Protokoll.',
        },
        {
          question: 'Kann ich meine Ernährungsziele anpassen?',
          answer: 'Ja. Aktualisiere dein Ziel (Abnehmen, Aufbauen oder Rekomposition) und deine Körperdaten jederzeit unter Einstellungen → Mein Plan.',
        },
        {
          question: 'Wie passt Nutree sich an, wenn sich mein Tag ändert?',
          answer: 'Automatisch. Nicht verbrauchte oder zusätzliche Kalorien werden auf die Tage verteilt, die diese Woche noch übrig sind, mit Obergrenzen für die tägliche Schwankung. Der ursprüngliche Tagesplan ist die Ausgangsbasis, kein Zurücksetzen am nächsten Tag.',
        },
      ],
    },
    {
      title: 'Mahlzeitenvorschläge',
      items: [
        {
          question: 'Wie funktionieren die KI-Mahlzeitenvorschläge?',
          answer: 'Die Vorschläge werden anhand deiner verbleibenden Tagesmakros, deiner bevorzugten Kochzeit und der vorhandenen Zutaten erstellt. Jeder Vorschlag enthält Portionen und Rezepte Schritt für Schritt.',
        },
        {
          question: 'Kann ich Vorschläge in meiner Sprache erhalten?',
          answer: 'Ja. Namen, Beschreibungen und Rezepte der Mahlzeiten werden in der von dir gewählten App-Sprache erstellt.',
        },
        {
          question: 'Kann ich nach Kochzeit oder Zutaten filtern?',
          answer: 'Ja. Lege deine verfügbare Kochzeit fest und gib die Zutaten an, die du zur Hand hast, bevor du Vorschläge erstellst.',
        },
      ],
    },
    {
      title: 'Abonnement und Preise',
      items: [
        {
          question: 'Gibt es bei Nutree einen kostenlosen Tarif?',
          answer: 'Nein. Nutree hat keinen kostenlosen Tarif. Nutree ist über personalisierte Premium-Tarife verfügbar. Dein Preis und die Abrechnungsbedingungen werden angezeigt, bevor du ein Abonnement abschließt.',
        },
        {
          question: 'Was ist in einem personalisierten Tarif enthalten?',
          answer: 'Dein Tarif enthält unbegrenzte KI-Scans, Mahlzeitenvorschläge und das gesamte Nutree-Erlebnis, zugeschnitten auf deine Ziele.',
        },
        {
          question: 'Wie kündige ich mein Abonnement?',
          answer: 'iOS: Einstellungen → Apple-ID → Abonnements → Nutree → Kündigen. Das Löschen der App kündigt die Abrechnung nicht. Android: Google Play → Profil → Zahlungen und Abos → Abos → Nutree → Kündigen. Paddle-Webcheckout: Nutze den Link „Abonnement verwalten“ in der Paddle-Transaktions-E-Mail oder besuche paddle.net. VietQR ist eine einmalige Überweisung und hat keine Verlängerung, die gekündigt werden müsste.',
        },
        {
          question: 'Wann wird Premium abgerechnet?',
          answer: 'Erst nachdem du den Kauf in dem Kanal bestätigst, den du verwendest. Apple, Google Play, Paddle und der VietQR-Checkout zeigen jeweils den Betrag an, bevor du bestätigst. Diese Seite veröffentlicht diesen Preis nicht. VietQR ist eine einmalige Überweisung und verlängert sich nicht automatisch.',
        },
        {
          question: 'Wie beantrage ich eine Erstattung?',
          answer: 'Nutree unterstützt eine Erstattung innerhalb von 14 Tagen nach dem Kauf. Das gilt für VietQR- und Webkäufe, Google Play und den App Store. Bei App-Store-Käufen entscheidet Apple über die Erstattung nach seinem eigenen Verfahren unter reportaproblem.apple.com. Bei Google Play beantragen Sie die Erstattung in Google Play; innerhalb von 48 Stunden nach einer Belastung prüft Google diese Anträge. Nach 48 Stunden wenden Sie sich an Nutree. Die Kündigung eines Google-Play-Abonnements beendet die Verlängerungen, erstattet aber nicht allein eine bereits erfolgte Belastung. Paddle ist der Merchant of Record für den Webcheckout, und die Käuferbedingungen finden Sie unter https://www.paddle.com/legal/buyer-terms. Dieser Verweis hebt kein Verbraucherrecht auf, auf das nach dem Gesetz nicht verzichtet werden kann. VietQR verlängert sich nicht automatisch. Hilfe: https://m.me/1019820571221637 oder support@nutreeai.com. Veröffentlichte Schritte: nutreeai.com/de/cancellation.',
        },
        {
          question: 'Wie stelle ich meinen Kauf auf einem neuen Gerät wieder her?',
          answer: 'Ein Abonnement bei Apple oder Google Play kann in der Nutree-App wiederhergestellt werden, indem du dich mit demselben Store-Konto anmeldest. Diese Antwort sagt nicht, dass ein Paddle-Webcheckout oder eine VietQR-Überweisung automatisch wiederhergestellt wird. Wenn der Zugang fehlt, wende dich an https://m.me/1019820571221637 oder support@nutreeai.com.',
        },
      ],
    },
    {
      title: 'Datenschutz und Daten',
      items: [
        {
          question: 'Sind meine Ernährungsdaten privat?',
          answer: 'Ja. Deine Daten werden sicher auf unseren Cloud-Servern gespeichert. Nutree verkauft keine personenbezogenen Daten. Daten werden nur mit den Dienstleistern geteilt, die für den Betrieb von Nutree nötig sind, wie in der Datenschutzerklärung aufgeführt: https://nutreeai.com/de/privacy.',
        },
        {
          question: 'Speichert ihr meine Mahlzeitenfotos?',
          answer:
            'Mahlzeitenfotos werden für deinen Mahlzeitenverlauf und für erneute Analysen gespeichert. Was diese Website beim Löschen eines Kontos tut und was nicht, wird unter nutreeai.com/de/delete-account erklärt.',
        },
        {
          question: 'Wie lösche ich mein Konto?',
          answer:
            'Öffne in der Nutree-App Einstellungen → Kontoverwaltung → Konto löschen. Das Löschen des Kontos kündigt kein Abonnement im App Store, bei Google Play oder in einem anderen Store. Diese Website löscht das Konto nicht für dich und nennt kein Löschdatum. Schritte: nutreeai.com/de/delete-account.',
        },
      ],
    },
    {
      title: 'Fehlerbehebung',
      items: [
        {
          question: 'Der Mahlzeitenscan funktioniert nicht – was soll ich tun?',
          answer: 'Sorge für gutes Licht, halte dein Smartphone ruhig und achte darauf, dass der ganze Teller im Bild ist. Wenn es weiterhin nicht klappt, versuche die manuelle Texteingabe.',
        },
        {
          question: 'Meine Tagesziele wirken falsch.',
          answer: 'Prüfe deine Körperdaten und dein Ziel unter Einstellungen → Mein Plan. Die Ziele werden automatisch aktualisiert, wenn du Änderungen vornimmst.',
        },
        {
          question: 'Wie erreiche ich den Support?',
          answer: 'Schreib uns eine E-Mail an support@nutreeai.com, sende uns eine Nachricht über Facebook Messenger oder folge uns auf TikTok @nutree.ai.',
        },
      ],
    },
  ],
};
