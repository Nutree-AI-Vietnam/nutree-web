import type { LegalPageContent } from '../../legal-content';
import { LEGAL_COMPANY } from '../../legal-company';

export const complaints: LegalPageContent = {
  title: 'Beschwerden und Support',
  description:
    'Wie Nutree Feedback, Supportanfragen und Beschwerden zu Konten, Zahlungen und Daten entgegennimmt und löst.',
  toc: 'Inhaltsverzeichnis',
  backHome: 'Zurück zur Startseite',
  home: 'Startseite',
  copyright: 'Nutree. Alle Rechte vorbehalten.',
  links: { privacy: 'Datenschutzerklärung', terms: 'Nutzungsbedingungen' },
  tableHeaders: ['Schritt', 'Phase', 'Auf dieser Seite angegebene Frist'],
  effectiveDate: LEGAL_COMPANY.effectiveDate,
  updatedDate: '28/11/2026',
  version: '1.1',
  sections: [
    {
      title: 'Geltungsbereich und Grundsätze',
      body: [
        `Gilt für Support und Beschwerden zu Nutree-Konten, Funktionen, Preisen, Zahlungen, Verlängerungen, Beendigung, Daten und Servicequalität. Anbieter: ${LEGAL_COMPANY.legalNameEn}. Anschrift: ${LEGAL_COMPANY.addressEn}.`,
        'Die Entgegennahme ist kostenlos. Wir handeln nach Treu und Glauben, schützen die Angaben der Absender und fragen nicht nach Passwörtern, OTPs, CVV oder vollständigen Zahlungskartennummern.',
      ],
    },
    {
      title: 'Kanäle zur Entgegennahme',
      body: [
        `Veröffentlichte Unternehmens-E-Mail-Adresse: ${LEGAL_COMPANY.email}.`,
        `Hilfe zu Zahlung und Zugang nutzt dieselben Kontakte wie die Zahlungsrichtlinie: [Facebook Messenger](https://m.me/1019820571221637) oder ${LEGAL_COMPANY.email}.`,
        'Support/Feedback in der App, sofern verfügbar.',
        `Schriftliche Post: ${LEGAL_COMPANY.legalNameEn}, ${LEGAL_COMPANY.addressEn}.`,
        `Website: ${LEGAL_COMPANY.websiteDisplay}.`,
        'Diese Seite stellt keine Rangfolge dieser Kontakte auf und veröffentlicht keine Antwortfrist.',
      ],
    },
    {
      title: 'Anzugebende Informationen',
      body: [
        'Name/Konto und registrierte E-Mail-Adresse.',
        'Was ist passiert, wann und bei welcher Funktion oder welchem Tarif.',
        'Der Beleg des Kanals, der Sie belastet hat – Apple, Google Play, Paddle oder die VietQR-Überweisung –, wenn sich die Beschwerde auf eine Zahlung bezieht. Sie können nicht erforderliche Angaben schwärzen.',
        'Screenshots, App-Version, Gerät und bereits versuchte Schritte.',
        'Gewünschtes Ergebnis. Senden Sie niemals Passwörter, OTPs oder vollständige Kartennummern.',
      ],
    },
    {
      title: 'Ablauf',
      body: [
        'Diese Seite veröffentlicht keine Zusage von 3, 7 oder 15 Werktagen. Eine Ersatzfrist wird hier nicht genannt.',
      ],
      table: [
        ['1', 'Entgegennahme und Einordnung', 'Auf dieser Seite wird keine Frist veröffentlicht'],
        ['2', 'Überprüfung', 'Auf dieser Seite wird keine Frist veröffentlicht'],
        ['3', 'Lösungsvorschlag', 'Auf dieser Seite wird keine Frist veröffentlicht'],
        ['4', 'Komplexe Fälle', 'Auf dieser Seite wird keine Frist veröffentlicht'],
        ['5', 'Ergebnis / erneute Prüfung', 'Auf dieser Seite wird keine Frist veröffentlicht'],
      ],
    },
    {
      title: 'Ergebnisse und Eskalation',
      body: [
        'Ergebnisse können Hinweise, Fehlerbehebungen, Hilfe beim Zugang oder eine schriftliche Antwort umfassen. Nutree unterstützt eine Erstattung innerhalb von 14 Tagen nach dem Kauf für VietQR- und Webkäufe, Google Play und den App Store. Bei App-Store-Käufen entscheidet Apple über die Erstattung nach seinem eigenen Verfahren. Google Play prüft Erstattungsanträge, die innerhalb von 48 Stunden nach einer Belastung gestellt werden. Danach prüft Nutree sie. Siehe die Kündigungs- und Erstattungsrichtlinie.',
        'Sie können mit neuen Nachweisen eine erneute Prüfung beantragen. Sie können sich außerdem nach vietnamesischem Recht an Verbraucherbehörden oder Gerichte wenden. Unverzichtbare Verbraucherrechte werden durch diese Richtlinie nicht eingeschränkt.',
      ],
    },
  ],
};
