import type { LegalPageContent } from '../../legal-content';
import { LEGAL_COMPANY } from '../../legal-company';

export const cancellation: LegalPageContent = {
  title: 'Kündigungs- und Erstattungsrichtlinie',
  description:
    'Wie Sie ein Nutree-Abonnement kündigen, welcher Zugang nach der Kündigung bestehen bleibt und wie Erstattungen in den einzelnen Stores abgewickelt werden.',
  toc: 'Inhaltsverzeichnis',
  backHome: 'Zurück zur Startseite',
  home: 'Startseite',
  copyright: 'Nutree. Alle Rechte vorbehalten.',
  links: { privacy: 'Datenschutzerklärung', terms: 'Nutzungsbedingungen' },
  effectiveDate: LEGAL_COMPANY.effectiveDate,
  updatedDate: '26/12/2026',
  version: '1.2',
  sections: [
    {
      title: 'Überblick',
      body: [
        `Nutree wird über vier Kanäle verkauft: In-App-Kauf bei Apple, In-App-Kauf bei Google Play, Paddle-Webcheckout und eine einmalige VietQR-Banküberweisung. Anbieter: ${LEGAL_COMPANY.legalNameEn}. Anschrift: ${LEGAL_COMPANY.addressEn}. Hilfe bei der Kündigung: Facebook Messenger oder ${LEGAL_COMPANY.email}.`,
        'Käufe über Apple, Google Play und Paddle können sich verlängern, bis sie in dem jeweiligen Kanal gekündigt werden. VietQR ist einmalig und verlängert sich nicht automatisch.',
        'Nutree unterstützt eine Erstattung innerhalb von 14 Tagen nach dem Kauf. Das gilt für VietQR- und Webkäufe, Google Play und den App Store. Bei App-Store-Käufen entscheidet Apple über die Erstattung nach seinem eigenen Verfahren. Paddle ist der Merchant of Record für den Webcheckout. Siehe die [Paddle-Käuferbedingungen](https://www.paddle.com/legal/buyer-terms). Dies hebt kein Verbraucherrecht auf, auf das nach anwendbarem Recht nicht verzichtet werden kann.',
      ],
    },
    {
      title: 'So kündigen Sie',
      body: [
        'Nutree-Webcheckout (Paddle): Verwenden Sie den Link „Abonnement verwalten“ („Manage subscription“) in Ihrer Paddle-Transaktions-E-Mail oder besuchen Sie [paddle.net](https://paddle.net).',
        'In-App-Kauf bei Apple: Öffnen Sie die Einstellungen auf Ihrem iPhone oder iPad, tippen Sie auf Ihren Namen und dann auf „Abonnements“. Wählen Sie Nutree, tippen Sie auf „Abonnement kündigen“ und bestätigen Sie.',
        'In-App-Kauf bei Google Play: Google Play → Profil → Zahlungen und Abos → Abos → Nutree → Kündigen.',
        'VietQR: Es gibt keine Verlängerung, die gekündigt werden müsste. Die Überweisung ist einmalig. Eine Erstattung innerhalb von 14 Tagen nach einem VietQR-Kauf wird unterstützt; wenden Sie sich mit dem Überweisungsbeleg an Nutree.',
        'Das Löschen der Nutree-App oder Ihres Nutree-Kontos kündigt ein Abonnement bei Apple, Google Play oder Paddle nicht.',
      ],
    },
    {
      title: 'Was nach der Kündigung geschieht',
      body: [
        'Nach einer erfolgreichen Kündigung endet die automatische Verlängerung. Sie behalten die kostenpflichtigen Funktionen bis zum Ende des laufenden, bereits bezahlten Abrechnungszeitraums.',
        'Wenn der Zeitraum endet, endet auch der kostenpflichtige Zugang, es sei denn, Sie schließen erneut ein Abonnement ab. Kostenlose oder eingeschränkte Funktionen (falls vorhanden) können je nach Produktgestaltung weiter verfügbar bleiben.',
        'Sie können später über einen verfügbaren Nutree-Kaufkanal erneut ein Abonnement abschließen.',
      ],
    },
    {
      title: 'Paddle-Webcheckout',
      body: [
        'Käufe über den Webcheckout von Nutree werden von Paddle abgewickelt. Paddle ist der Merchant of Record für diese Käufe.',
        'Eine Erstattung innerhalb von 14 Tagen nach einem Webcheckout-Kauf wird unterstützt. Beantragen Sie sie über Paddle oder wenden Sie sich an Nutree. Siehe die [Paddle-Käuferbedingungen](https://www.paddle.com/legal/buyer-terms).',
        'Dies hebt kein Verbraucherrecht auf, auf das nach anwendbarem Recht nicht verzichtet werden kann.',
        `Hilfe beim Auffinden einer Paddle-Transaktion erhalten Sie über Facebook Messenger oder per E-Mail an ${LEGAL_COMPANY.email} mit der E-Mail-Adresse Ihres Nutree-Kontos, der Transaktions-ID, dem Datum und dem Betrag.`,
      ],
    },
    {
      title: 'Erstattungen bei In-App-Käufen über Google Play',
      body: [
        'Innerhalb von 48 Stunden nach einer Belastung über Google Play können Sie in Google Play mit dem Konto, das bezahlt hat, eine Erstattung beantragen. Google prüft diese Anträge und entscheidet darüber. Siehe [Erstattung bei Google Play beantragen](https://support.google.com/googleplay/answer/15574897).',
        'Eine Erstattung innerhalb von 14 Tagen nach einem Google-Play-Kauf wird unterstützt. Nach 48 Stunden wenden Sie sich an Nutree. Wir prüfen jeden Antrag und können über Google Play erstatten.',
        'Die Kündigung eines Google-Play-Abonnements beendet künftige Verlängerungen. Eine bereits erfolgte Belastung wird dadurch nicht erstattet.',
        `Um Nutree zu kontaktieren, nutzen Sie Facebook Messenger oder senden Sie eine E-Mail an ${LEGAL_COMPANY.email} mit der E-Mail-Adresse Ihres Nutree-Kontos und der Bestellnummer auf Ihrem Google-Play-Beleg.`,
      ],
    },
    {
      title: 'Erstattungen bei In-App-Käufen unter iOS (Apple App Store)',
      body: [
        'Eine Erstattung innerhalb von 14 Tagen nach einem App-Store-Kauf wird unterstützt. Bei Käufen, die über den Apple App Store abgewickelt werden, entscheidet Apple über die Erstattung nach seinem eigenen Verfahren.',
        'Besuchen Sie [reportaproblem.apple.com](https://reportaproblem.apple.com), melden Sie sich mit der Apple-ID an, die für den Kauf verwendet wurde, wählen Sie die Nutree-Transaktion aus und reichen Sie den Erstattungsantrag ein.',
        `Hilfe bei der Aktivierung oder bei fehlendem Zugang nach einer Zahlung über den App Store erhalten Sie über Facebook Messenger oder per E-Mail an ${LEGAL_COMPANY.email} mit der E-Mail-Adresse Ihres Nutree-Kontos und dem Apple-Beleg oder der Transaktions-ID.`,
      ],
    },
    {
      title: 'Kontolöschung und Kündigung',
      body: [
        'Kündigen Sie ein Abonnement bei Apple, Google Play oder Paddle in dem jeweiligen Kanal anhand der obigen Schritte. VietQR verlängert sich nicht, es gibt daher keine Verlängerung, die gekündigt werden müsste.',
        'Nutree-Konto löschen = die In-App-Kontofunktion, die auf der öffentlichen Löschseite beschrieben ist. Diese Richtlinie sagt keinen Zeitpunkt zu, bis zu dem Daten gelöscht werden.',
        'Dies sind getrennte Vorgänge. Das Löschen des Kontos kündigt ein Abonnement bei Apple, Google Play oder Paddle nicht.',
      ],
    },
    {
      title: 'Kontakt und Beschwerden',
      body: [
        `Hilfe bei der Kündigung: [Facebook Messenger](https://m.me/1019820571221637) oder ${LEGAL_COMPANY.email}.`,
        'Für förmliche Beschwerden oder Eskalationen siehe unsere [Beschwerderichtlinie](/de/complaints).',
      ],
    },
  ],
};
