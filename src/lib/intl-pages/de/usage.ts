import type { LegalPageContent } from '../../legal-content';
import { LEGAL_COMPANY } from '../../legal-company';

export const usage: LegalPageContent = {
  title: 'Nutzungsrichtlinie',
  description:
    'Was diese Seite zum Checkout auf der Nutree-Website aussagt. Sie sagt nicht, dass die Website eine Aktivierungs-E-Mail oder einen Deeplink versendet.',
  toc: 'Inhaltsverzeichnis',
  backHome: 'Zurück zur Startseite',
  home: 'Startseite',
  copyright: 'Nutree. Alle Rechte vorbehalten.',
  links: { privacy: 'Datenschutzerklärung', terms: 'Nutzungsbedingungen' },
  effectiveDate: '27/08/2026',
  updatedDate: '28/11/2026',
  version: '1.1',
  sections: [
    {
      title: 'Geltungsbereich',
      body: [
        `Diese Nutzungsrichtlinie betrifft die Nutree-Website (${LEGAL_COMPANY.websiteDisplay}). Anbieter: ${LEGAL_COMPANY.legalNameEn}. Veröffentlichte Unternehmens-E-Mail-Adresse: ${LEGAL_COMPANY.email}.`,
        'Die vietnamesische Kaufseite kann eine einmalige jährliche VietQR-Überweisung anzeigen. Die englische Kaufseite zeigt diesen VietQR-Checkout nicht an. In-App-Käufe bei Apple, In-App-Käufe bei Google Play und der Paddle-Webcheckout sind in der [Zahlungsrichtlinie](/de/payment) beschrieben. Diese Seite sagt nicht, dass diese drei Kanäle einen Website-Deeplink verwenden.',
        'Diese Seite sagt nicht, dass die Website eine Aktivierungs-E-Mail oder einen Deeplink versendet.',
      ],
    },
    {
      title: 'Schritt 1 — Tarif auf der Website auswählen',
      body: [
        'Auf der vietnamesischen Kaufseite wird VietQR für einen Tarif angeboten: eine einmalige jährliche Überweisung. Diese Seite sagt nicht, dass dieser Checkout einen Monatstarif anbietet.',
        'Der auf dem von Ihnen verwendeten Bildschirm angezeigte Betrag ist der Betrag für diesen Bildschirm. Diese Seite veröffentlicht keinen zweiten Preis.',
      ],
      images: [
        {
          src: '/images/vi/dashboard.webp',
          alt: 'Vorschau der Nutree-App',
          caption: 'Illustration der Nutree-App.',
        },
      ],
    },
    {
      title: 'Schritt 2 — Zahlung abschließen',
      body: [
        'Folgen Sie den Anweisungen im Checkout auf dem Bildschirm (zum Beispiel Banküberweisung mit VietQR und dem genau angezeigten Betrag).',
        'Überweisen Sie den genauen Betrag und bewahren Sie Ihren Zahlungsbeleg bzw. Ihre Transaktionsreferenz auf.',
        `Wenn der Checkout Sie auffordert, einen Beleg zu senden, senden Sie ihn über [Facebook Messenger](https://m.me/1019820571221637) oder an ${LEGAL_COMPANY.email} zusammen mit dem Überweisungsinhalt oder der Bestellreferenz.`,
      ],
      images: [
        {
          src: '/pay/mbbank-vietqr.png',
          alt: 'Beispiel für einen VietQR-Banküberweisungs-Checkout für Nutree',
          caption: 'Beispiel: VietQR scannen oder die Bankdaten kopieren und anschließend den genauen Betrag überweisen.',
        },
      ],
    },
    {
      title: 'Schritt 3 — E-Mail und Links',
      body: [
        'Diese Seite sagt nicht, dass auf eine Zahlung über die Website eine Aktivierungs-E-Mail oder ein Deeplink folgt.',
        'Wenn Sie eine Nachricht zu einem Kauf erhalten, prüfen Sie den Absender, bevor Sie einen Link öffnen. Nutree fragt weder per E-Mail noch im Chat nach einem Passwort für Ihr Online-Banking.',
        `Wenn Sie Hilfe benötigen, wenden Sie sich über [Facebook Messenger](https://m.me/1019820571221637) oder an ${LEGAL_COMPANY.email} und nennen Sie Ihren Zahlungsnachweis und die verwendete E-Mail-Adresse.`,
      ],
    },
    {
      title: 'Schritt 4 — Die App verwenden',
      body: [
        'Diese Seite enthält keine gerätespezifischen Aktivierungsschritte.',
        'In-App-Käufe bei Apple, In-App-Käufe bei Google Play und der Paddle-Webcheckout folgen der [Zahlungsrichtlinie](/de/payment). Sie verwenden nicht den vietnamesischen VietQR-Bildschirm.',
        'Installieren Sie Nutree aus dem Store für Ihr Gerät, falls Sie es noch nicht haben.',
      ],
      images: [
        {
          src: '/images/vi/meal-scanning.webp',
          alt: 'Mahlzeitenscan in Nutree',
          caption: 'Illustration des Mahlzeitenscans in der Nutree-App.',
        },
      ],
    },
    {
      title: 'Kontozuordnung und Sicherheit',
      body: [
        'Wenn ein Bildschirm Sie zur Anmeldung auffordert, verwenden Sie die E-Mail-Adresse, nach der dieser Bildschirm fragt.',
        'Wenn Sie einen Link zu einem Kauf erhalten, geben Sie ihn nicht weiter. Diese Seite sagt nicht, wie lange ein Link gültig ist.',
        'Nutree fragt weder per E-Mail noch im Chat nach einem Passwort für Ihr Online-Banking.',
      ],
    },
    {
      title: 'Fehlerbehebung',
      body: [
        `Keine E-Mail von der Website: Diese Seite sagt nicht, dass die Website eine versendet. Wenn Sie Hilfe benötigen, wenden Sie sich mit Zahlungsnachweis über [Facebook Messenger](https://m.me/1019820571221637) oder an ${LEGAL_COMPANY.email}.`,
        `Wenn der bezahlte Zugang fehlt, wenden Sie sich mit Ihrem Beleg über denselben Messenger-Link oder an ${LEGAL_COMPANY.email}.`,
      ],
    },
    {
      title: 'Zugehörige Richtlinien',
      body: [
        'Siehe auch: [Zahlungsrichtlinie](/de/payment) · [Preisrichtlinie](/de/pricing) · [Kündigung und Erstattung](/de/cancellation) · [Beschwerden und Support](/de/complaints) · [Nutzungsbedingungen](/de/terms).',
      ],
    },
  ],
};
