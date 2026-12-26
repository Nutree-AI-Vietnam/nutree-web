import type { LegalPageContent } from '../../legal-content';
import { LEGAL_COMPANY } from '../../legal-company';

export const payment: LegalPageContent = {
  title: 'Zahlungsrichtlinie',
  description:
    'Wie Nutree-Käufe über Apple, Google Play, Paddle und die einmalige VietQR-Überweisung funktionieren und was diese Website nicht wiederherstellt.',
  toc: 'Inhaltsverzeichnis',
  backHome: 'Zurück zur Startseite',
  home: 'Startseite',
  copyright: 'Nutree. Alle Rechte vorbehalten.',
  links: { privacy: 'Datenschutzerklärung', terms: 'Nutzungsbedingungen' },
  effectiveDate: LEGAL_COMPANY.effectiveDate,
  updatedDate: '26/12/2026',
  version: '1.1',
  sections: [
    {
      title: 'Geltungsbereich',
      body: [
        `Nutree wird über In-App-Käufe bei Apple, In-App-Käufe bei Google Play, den Paddle-Webcheckout und eine einmalige VietQR-Banküberweisung angeboten. Anbieter: ${LEGAL_COMPANY.legalNameEn}. Anschrift: ${LEGAL_COMPANY.addressEn}.`,
      ],
    },
    {
      title: 'Zahlungsmethode',
      body: [
        'In-App-Kauf bei Apple: Sie bezahlen mit der Zahlungsmethode, die im Apple-Konto hinterlegt ist. Apple zeigt den Betrag an, bevor Sie bestätigen. Eine Erstattung innerhalb von 14 Tagen wird unterstützt. Apple entscheidet über die Erstattung nach seinem eigenen Verfahren.',
        'In-App-Kauf bei Google Play: Sie bezahlen mit der Zahlungsmethode, die im Google-Play-Konto hinterlegt ist. Google Play zeigt den Betrag an, bevor Sie bestätigen. Eine Erstattung innerhalb von 14 Tagen wird unterstützt.',
        'Paddle-Webcheckout: Paddle ist der Merchant of Record und zeigt den Betrag in seinem Checkout an. Eine Erstattung innerhalb von 14 Tagen nach einem Webcheckout-Kauf wird unterstützt. Siehe die [Paddle-Käuferbedingungen](https://www.paddle.com/legal/buyer-terms) und die [Kündigungs- und Erstattungsrichtlinie](/de/cancellation). Dies hebt kein Verbraucherrecht auf, auf das nach anwendbarem Recht nicht verzichtet werden kann.',
        'VietQR: Sie überweisen den einmaligen Betrag, der im Checkout angezeigt wird. Er verlängert sich nicht automatisch. Eine Erstattung innerhalb von 14 Tagen nach einem VietQR-Kauf wird unterstützt.',
        `${LEGAL_COMPANY.tradeName} speichert auf dieser Website keine vollständigen Kartennummern.`,
      ],
    },
    {
      title: 'Ablauf des Checkouts',
      body: [
        'Wählen Sie den Kanal, den Sie verwenden. Apple, Google Play, Paddle und der VietQR-Bildschirm zeigen jeweils den Betrag an, bevor Sie bestätigen. Diese Seite veröffentlicht diesen Betrag nicht.',
        'Apple kann nach Face ID, Touch ID oder einem Passwort fragen. Der in dem jeweiligen Kanal bestätigte Betrag ist der Betrag für diese Transaktion.',
        'Der Zugang wird nach einer erfolgreichen, verifizierten Transaktion freigeschaltet.',
      ],
    },
    {
      title: 'Aktivierung und Wiederherstellung',
      body: [
        'Ein abgeschlossener Kauf ist der Anspruch für diese Transaktion. Diese Seite beschreibt keine Wiederherstellungsfunktion („Restore“) auf der Website und sagt nicht, dass ein Paddle-Webcheckout oder eine VietQR-Überweisung automatisch wiederhergestellt wird.',
        `Wenn der Zugang fehlt, prüfen Sie die Netzwerkverbindung und den Status in dem Kanal, über den Sie bezahlt haben, und wenden Sie sich dann mit Ihrem Beleg über [Facebook Messenger](https://m.me/1019820571221637) oder an ${LEGAL_COMPANY.email}.`,
      ],
    },
    {
      title: 'Automatische Verlängerung und Kündigung',
      body: [
        'Tarife bei Apple und Google Play verlängern sich, bis sie in dem jeweiligen Store gekündigt werden. Der Paddle-Webcheckout verlängert sich, bis er über Paddle gekündigt wird. VietQR verlängert sich nicht automatisch.',
        'Das Löschen der App oder eines Nutree-Kontos kündigt ein Abonnement bei Apple, Google Play oder Paddle nicht.',
      ],
    },
    {
      title: 'Fehlgeschlagene, doppelte oder nicht erkannte Belastungen',
      body: [
        'Wenn eine Belastung fehlschlägt, folgen Sie den Hinweisen des Kanals, den Sie verwendet haben: Apple, Google Play oder Paddle. Eine VietQR-Überweisung ist einmalig; wenn sie nicht abgeschlossen wird, kann der Checkout den Betrag erneut anzeigen. Diese Seite fügt keine Frist für einen weiteren Versuch hinzu.',
        `Bei einer doppelten oder nicht erkannten Belastung prüfen Sie den Verlauf in dem Kanal, der Sie belastet hat. Bei einem Apple-Kauf prüfen Sie zusätzlich das Apple-Konto und die Familienfreigabe, falls jemand anderes sie verwaltet. Wenden Sie sich anschließend mit dem Beleg über [Facebook Messenger](https://m.me/1019820571221637) oder an ${LEGAL_COMPANY.email}. Senden Sie keine vollständige Kartennummer.`,
      ],
    },
    {
      title: 'Kontakt',
      body: [
        `Hilfe zur Zahlung: [Facebook Messenger](https://m.me/1019820571221637) oder ${LEGAL_COMPANY.email}. Siehe auch die [Richtlinie zu Kündigung und Erstattung](/de/cancellation).`,
      ],
    },
  ],
};
