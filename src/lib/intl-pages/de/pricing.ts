import type { LegalPageContent } from '../../legal-content';
import { LEGAL_COMPANY } from '../../legal-company';

export const pricing: LegalPageContent = {
  title: 'Preisrichtlinie',
  description:
    'Wie die Preise der Nutree-Abonnements offengelegt und bestätigt werden. Die genauen Beträge werden in der App angezeigt, bevor Sie bezahlen.',
  toc: 'Inhaltsverzeichnis',
  backHome: 'Zurück zur Startseite',
  home: 'Startseite',
  copyright: 'Nutree. Alle Rechte vorbehalten.',
  links: { privacy: 'Datenschutzerklärung', terms: 'Nutzungsbedingungen' },
  effectiveDate: LEGAL_COMPANY.effectiveDate,
  updatedDate: '28/11/2026',
  version: '1.1',
  sections: [
    {
      title: 'Über diese Richtlinie',
      body: [
        `Dokument 03/2026/CSG-NT. Diese Preisrichtlinie gilt für die digitalen Abonnementtarife von Nutree, die in Vietnam von der ${LEGAL_COMPANY.legalNameEn} (Handelsname: ${LEGAL_COMPANY.tradeName}) angeboten werden.`,
        `Unternehmensregistrierungsnummer: ${LEGAL_COMPANY.taxId}. Eingetragene Anschrift: ${LEGAL_COMPANY.addressEn}. Website: ${LEGAL_COMPANY.websiteDisplay}. Support: ${LEGAL_COMPANY.email}.`,
        'Sie wurde unter Bezugnahme auf die vietnamesischen Vorschriften zu Preisen, Verbraucherschutz und E-Commerce erstellt.',
        'Käufe werden über In-App-Käufe bei Apple, In-App-Käufe bei Google Play, den Paddle-Webcheckout oder eine einmalige VietQR-Banküberweisung abgewickelt.',
      ],
    },
    {
      title: 'Wo Preise angegeben werden',
      body: [
        'Diese Richtlinienseite legt den Preis nicht fest. Der vietnamesische VietQR-Checkout auf dieser Website zeigt den Jahresbetrag auf dem jeweiligen Bildschirm an, bevor Sie überweisen. Apple zeigt seinen Betrag im Bestätigungsfenster von Apple an. Google Play zeigt seinen Betrag in Google Play an. Paddle zeigt seinen Betrag im Paddle-Checkout an. Der Betrag, den Sie auf dem von Ihnen verwendeten Bildschirm bestätigen, ist der Betrag für diesen Kauf.',
      ],
    },
    {
      title: 'Tarifarten',
      body: [
        'Apple, Google Play und Paddle können sich automatisch verlängernde Tarife anbieten. Name, Laufzeit und Preis des Tarifs werden in dem jeweiligen Kanal angezeigt, bevor Sie bestätigen. Diese Seite listet diese Preise nicht auf.',
        'Der VietQR-Checkout auf der Website bietet einen Tarif an: eine einmalige jährliche Überweisung. Einen monatlichen VietQR-Tarif bietet er nicht an. VietQR verlängert sich nicht automatisch. So kündigen Sie einen sich verlängernden Tarif: [Kündigung und Erstattung](/de/cancellation).',
      ],
    },
    {
      title: 'Was Sie nach dem Kauf erhalten',
      body: [
        'Sobald die Zahlung bestätigt ist, schaltet Ihr Konto die kostenpflichtigen Funktionen frei, die zum Zeitpunkt Ihrer Transaktion auf dem Kaufbildschirm beschrieben sind – zum Beispiel personalisierte Ernährungsplanung, Werkzeuge zur Mahlzeitenprotokollierung und -analyse, Fortschrittsverfolgung und weitere von uns veröffentlichte Nutree-Funktionen.',
        'Die genaue Funktionsliste wird angezeigt, bevor Sie bestätigen. Wir können Funktionen im Laufe der Zeit verbessern oder ersetzen, ohne den grundlegenden kostenpflichtigen Zugang für einen bereits bezahlten Zeitraum zu entfernen, es sei denn, eine Änderung ist aus Gründen der Sicherheit, des Rechts, der Plattformvorgaben oder aus einem berechtigten technischen Grund erforderlich. Über Änderungen, die Sie wesentlich betreffen, werden wir Sie informieren.',
      ],
    },
    {
      title: 'Angezeigter Preis und endgültige Belastung',
      body: [
        'Jeder Kanal zeigt den Betrag an, bevor Sie bestätigen. Apple zeigt ihn bei einem In-App-Kauf bei Apple an, Google Play bei einem Kauf über Google Play, Paddle im Paddle-Checkout und VietQR als Betrag der einmaligen Überweisung.',
        'Der Betrag, den Sie in dem jeweiligen Kanal bestätigen, ist der Betrag für diesen Kauf. Diese Seite veröffentlicht den Preis nicht. Die Anzeige von Steuern oder Währung richtet sich nach dem jeweiligen Kanal.',
      ],
    },
    {
      title: 'Aktionscodes, Empfehlungen und Sonderangebote',
      body: [
        'Nutree kann vor dem Kauf einen Aktionscode oder Empfehlungscode zulassen oder ein zeitlich begrenztes Angebot oder ein Preisexperiment durchführen.',
        'Jedes Programm hat eigene Teilnahmebedingungen, eine eigene Dauer, Zielgruppe, Nutzungsgrenzen und einen eigenen Rabatt. Angebote können nicht gegen Bargeld eingetauscht werden, sind nicht kombinierbar, sofern wir nichts anderes angeben, und können abgelehnt werden, wenn sie abgelaufen, nicht anwendbar, bereits verwendet oder missbraucht worden sind.',
        'Wenn ein Angebot den von Ihnen zu zahlenden Betrag ändert, erscheint dieser Betrag weiterhin in dem Kanal, den Sie bestätigen – Apple, Google Play, Paddle oder dem VietQR-Bildschirm –, bevor Sie bezahlen.',
      ],
    },
    {
      title: 'Automatische Verlängerung und Preisänderungen',
      body: [
        'Käufe über Apple, Google Play und Paddle können sich verlängern, bis Sie das Abonnement in dem jeweiligen Kanal kündigen. Jede nächste Belastung ist diejenige, die der jeweilige Kanal anzeigt. VietQR verlängert sich nicht automatisch. Diese Seite legt keinen Verlängerungspreis fest.',
        'Wir können Preise für künftige Zeiträume anpassen. Wenn die Plattform es verlangt, werden Sie benachrichtigt und müssen möglicherweise den neuen Preis akzeptieren. Für den Teil eines Zeitraums, den Sie bereits bezahlt haben, berechnen wir nichts zusätzlich.',
        'Ein zu einem bestimmten Zeitpunkt angezeigter Preis ist kein Versprechen, dass er sich nie ändern wird. Aktionspreise gelten nur zu den für das jeweilige Angebot veröffentlichten Bedingungen.',
      ],
    },
    {
      title: 'Wenn ein Preis falsch aussieht',
      body: [
        'Wenn der Nutree-Bildschirm und der Bestätigungsbetrag bei Apple, Google Play, Paddle oder auf dem VietQR-Bildschirm voneinander abweichen, prüfen Sie den Betrag in dem jeweiligen Kanal, bevor Sie bestätigen.',
        `Wenn eine abgeschlossene Belastung falsch aussieht, wenden Sie sich mit dem Beleg des jeweiligen Kanals über [Facebook Messenger](https://m.me/1019820571221637) oder an ${LEGAL_COMPANY.email}. Siehe [Zahlung](/de/payment) und [Kündigung und Erstattung](/de/cancellation).`,
      ],
    },
    {
      title: 'Kontakt',
      body: [
        `Fragen zu dieser Preisrichtlinie: ${LEGAL_COMPANY.legalNameEn}; E-Mail ${LEGAL_COMPANY.email}; Website ${LEGAL_COMPANY.websiteDisplay}.`,
        'Siehe auch: [Zahlungsrichtlinie](/de/payment) · [Kündigung und Erstattung](/de/cancellation) · [Beschwerden](/de/complaints).',
      ],
    },
    {
      title: 'Inkrafttreten und Aktualisierungen',
      body: [
        `Diese Richtlinie tritt am ${LEGAL_COMPANY.effectiveDate} in Kraft, Version ${LEGAL_COMPANY.version}, für das Produkt Nutree, das von ${LEGAL_COMPANY.tradeName} bereitgestellt wird.`,
        'Wir veröffentlichen diese Richtlinie auf unserer offiziellen Website und/oder in der App. Bei wesentlichen Änderungen aktualisieren wir das Datum des Inkrafttretens und informieren Sie in geeigneter Weise, bevor die Änderung gilt, es sei denn, das Gesetz verlangt eine sofortige Wirkung.',
        'Wenn sich die Preisdarstellung oder die Abrechnungsbedingungen wesentlich ändern, aktualisieren wir diese Richtlinie und die Kaufbildschirme in der App bei Bedarf.',
      ],
    },
  ],
};
