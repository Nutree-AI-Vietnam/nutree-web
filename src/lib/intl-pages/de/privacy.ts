import type { LegalPageContent } from '../../legal-content';

export const privacy: LegalPageContent = {
  title: 'Datenschutzerklärung',
  description:
    'Wie Nutree personenbezogene Daten wie Mahlzeitenprotokolle, Fotos und Kontodaten erhebt, verwendet, weitergibt, aufbewahrt und schützt.',
  toc: 'Inhaltsverzeichnis',
  backHome: 'Zurück zur Startseite',
  home: 'Startseite',
  copyright: 'Nutree. Alle Rechte vorbehalten.',
  links: { privacy: 'Datenschutzerklärung', terms: 'Nutzungsbedingungen' },
  tableHeaders: ['Empfänger', 'Zweck', 'Betroffene Daten'],
  effectiveDate: '13. Juli 2026',
  updatedDate: '26. Dezember 2026',
  version: '3.0',
  sections: [
    {
      title: 'Einleitung',
      body: [
        'Diese Erklärung beschreibt, wie die NUTREE AI VIETNAM JOINT STOCK COMPANY („Nutree“, „wir“, „uns“ oder „unser“) personenbezogene Daten erhebt, verwendet, weitergibt, aufbewahrt und schützt, wenn Sie Nutree nutzen.',
        'Diese Erklärung ist eine Datenschutzinformation und stellt für sich genommen keine Einwilligung in sämtliche Verarbeitungstätigkeiten dar. Wo eine Einwilligung erforderlich ist, holt Nutree von Ihnen bzw. von Ihrem Elternteil oder gesetzlichen Vertreter eine gesonderte, eindeutige und zweckbezogene Bestätigung ein.',
      ],
    },
    {
      title: 'Welche Informationen wir erheben',
      body: [
        'Konto- und Identitätsdaten: Name, E-Mail-Adresse, Anmeldekennung, Nutzer-ID, Kontostatus und Support-Kommunikation.',
        'Alters- und Erziehungsberechtigtendaten: Altersgruppe, Berechtigungsstatus, Kontaktdaten des Elternteils oder gesetzlichen Vertreters, Beziehung, Umfang der Einwilligung, Richtlinienversion, Zeitpunkt der Einwilligung, Verifizierungsmethode und – soweit erforderlich – Nachweis des Widerrufs.',
        'Profil- und gesundheitsbezogene Daten: Körpergröße, Gewicht, Aktivitätsniveau, Gesundheits- oder Ernährungsziele, Ernährungsvorlieben, Einschränkungen, Ernährungsverlauf und Fortschrittsdaten.',
        'Mahlzeiten- und Inhaltsdaten: Mahlzeitenfotos, Lebensmittelprotokolle, Zutaten, Portionen, Zeitstempel, Kalorien, Makronährstoffe, Mikronährstoffe, Korrekturen und Notizen, die Sie eingeben.',
        'Geräte- und technische Daten: Gerätetyp, Betriebssystem, App-Version, Diagnosedaten, Absturzprotokolle, Tokens für Push-Benachrichtigungen und begrenzte Produktanalyse-Ereignisse.',
        'Daten von Apple Health oder ähnlichen Plattformen werden erst erhoben, nachdem Sie den Zugriff über das Betriebssystem autorisiert haben, und nur für die Funktionen, die Sie nutzen möchten.',
      ],
    },
    {
      title: 'Sensible personenbezogene Daten',
      body: [
        'Nutree verarbeitet einige Daten, die als sensible personenbezogene Daten gelten können, darunter Gesundheitsinformationen, Gewicht, Körpergröße, Aktivitätsniveau, Gesundheitsziele, Ernährungsverlauf, Mahlzeitenfotos sowie aus diesen Angaben abgeleitete Daten.',
        'Bevor Nutree sensible Daten verarbeitet, für die eine Einwilligung erforderlich ist, erläutert Nutree die sensible Natur der Daten, die Verwendungszwecke, die beteiligten Empfänger und die Möglichkeit, die Einwilligung zu widerrufen.',
        'Nutree beschränkt den Zugriff auf sensible Daten, wendet angemessene Schutzmaßnahmen an und verwendet Gesundheitsdaten von Kindern nicht für verhaltensbasierte Werbung.',
      ],
    },
    {
      title: 'Einwilligung und Rechtsgrundlagen',
      body: [
        'Nutree verarbeitet Daten, um den Dienst bereitzustellen, die Sicherheit zu gewährleisten, rechtlichen Pflichten nachzukommen, Anfragen zu beantworten und – soweit gesetzlich zulässig – berechtigte Produktabläufe zu unterstützen.',
        'Nutree holt eine gesonderte Einwilligung ein, wenn sie für Gesundheitsdaten, KI- und Bildverarbeitung, den Import aus Apple Health, optionale Analysen oder Sitzungsaufzeichnungen (Session Replay) sowie Marketingkommunikation erforderlich ist.',
        'Einwilligungen werden nicht über vorangekreuzte Kästchen eingeholt. Wo Nutree eine Einwilligung protokolliert, speichert es die akzeptierte Richtlinienversion, den Umfang, den Zeitpunkt und die Verifizierungsmethode, sodass die Entscheidung nachgewiesen und später widerrufen werden kann.',
      ],
    },
    {
      title: 'Wie wir Informationen verwenden',
      body: [
        'Bereitstellung der Mahlzeitenfoto-Analyse, der Lebensmittelprotokollierung, von Nährwertschätzungen, der Fortschrittsverfolgung und personalisierter Mahlzeitenvorschläge.',
        'Einrichtung und Pflege von Konten, Bestätigung der Berechtigung, Verwaltung der Einwilligungsabläufe für Erziehungsberechtigte, Abwicklung von Abonnements und Bereitstellung von Support.',
        'Verbesserung der Zuverlässigkeit der App, Messung der Leistung von Funktionen, Diagnose von Fehlern, Verhinderung von Missbrauch sowie Einhaltung rechtlicher und plattformbezogener Anforderungen.',
        'Versand von Servicemitteilungen, Erinnerungen, Fortschrittsmeldungen und optionalem Marketing, soweit zulässig.',
        'Wir verkaufen keine personenbezogenen Daten und verwenden Gesundheitsdaten, Daten von Minderjährigen oder sensible Ernährungsdaten nicht für verhaltensbasierte Werbung.',
      ],
    },
    {
      title: 'Dienste von Drittanbietern',
      body: [
        'Nutree setzt Dienstleister nur für die Zwecke ein, die für den Betrieb der App erforderlich sind. Diese Liste muss mit den tatsächlich im Produktivbetrieb eingesetzten SDKs, Backend-Diensten und Auftragsverarbeitern übereinstimmen.',
      ],
      table: [
        ['Authentifizierungsanbieter, einschließlich Firebase Auth, sofern aktiviert', 'Kontoanmeldung und Identitätsverwaltung', 'E-Mail-Adresse, Nutzer-ID, Authentifizierungskennungen'],
        ['KI-Anbieter, z. B. Gemini, OpenAI oder ein anderer konfigurierter Anbieter', 'Analyse von Mahlzeitenbildern oder -texten', 'Mahlzeitenfotos, Mahlzeitenbeschreibungen und der für die Anfrage erforderliche Ernährungskontext'],
        ['Objektspeicher oder Bildhosting, z. B. Cloudinary oder Cloud-Speicher', 'Speicherung von Mahlzeitenfotos und zugehörigen Dateien', 'Mahlzeitenfotos, Bild-URLs, Speicher-Metadaten'],
        ['RevenueCat, Apple App Store, Google Play und Paddle (Merchant of Record für den Nutree-Webcheckout)', 'Abonnementverwaltung und Kaufverifizierung', 'App-Nutzer-ID, Kaufstatus, Transaktions-Metadaten'],
        ['PostHog oder ein Anbieter für Produktanalysen', 'Produktanalysen; Session Replay nur, wo aktiviert und rechtmäßig', 'Nutzungsereignisse, Geräteinformationen, maskierte Sitzungsdaten'],
        ['Sentry oder ein Anbieter für Fehlerüberwachung', 'Absturz- und Fehlerdiagnose', 'Absturzprotokolle, Geräteinformationen, bereinigte Diagnosedaten'],
        ['Apple Health oder Gesundheits-APIs der Plattform', 'Import von vom Nutzer autorisierten Gesundheits- und Aktivitätsdaten', 'Nur Datentypen, die der Nutzer im Berechtigungsdialog des Betriebssystems genehmigt hat'],
        ['Anbieter für Lebensmitteldaten, Übersetzung, Backend, Cloud und Datenbanken', 'Lebensmittelvalidierung, Übersetzung, Kernverarbeitung, Speicherung und Bereitstellung', 'Daten, die für die angeforderte Funktion oder Infrastrukturleistung erforderlich sind'],
      ],
    },
    {
      title: 'KI- und Bildverarbeitung',
      body: [
        'Wenn Sie eine Mahlzeit scannen oder beschreiben, kann Nutree das Bild, den Text und den relevanten Ernährungskontext an den konfigurierten KI-Anbieter senden, um Lebensmittel zu erkennen und Nährwerte zu schätzen.',
        'KI-Ergebnisse sind Schätzungen. Sie können Mahlzeiteneinträge in der App prüfen, korrigieren oder löschen. Nutree stellt KI-Ausgaben nicht als medizinische Beratung dar. Kalorien, Makronährstoffe und Tagesziele, die Nutree aus Gesundheits- oder Ernährungsinformationen berechnet, sind Schätzungen. Sie sind weder eine klinische Messung noch medizinische Beratung.',
        'Nutree wird die Einstellungen der Anbieter, Verträge, Aufbewahrungsbedingungen und diese Erklärung aufeinander abstimmen. Falls Nutree Daten über die Bereitstellung des Dienstes hinaus für das Training von Modellen verwendet, wird Nutree – soweit erforderlich – eine gesonderte Einwilligung einholen.',
        'Mahlzeitenfotos und KI-Protokolle werden nur so lange aufbewahrt, wie es für den Mahlzeitenverlauf, den Support, die Sicherheit, die Einhaltung rechtlicher Vorgaben und die in dieser Erklärung beschriebenen Löschabläufe erforderlich ist.',
      ],
    },
    {
      title: 'Analysen und Sitzungsaufzeichnung',
      body: [
        'Nutree kann Analysen nutzen, um die Produktnutzung zu verstehen und die Zuverlässigkeit zu verbessern. Analysen vor der Einwilligung sind, soweit sie eingesetzt werden, auf das Notwendige beschränkt und sollen keinen minderjährigen Nutzer identifizieren.',
        'Die Sitzungsaufzeichnung ist für Nutzer unter 18 Jahren deaktiviert. Für alle Nutzer maskiert Nutree sensible Felder, Mahlzeitenfotos, Gewicht, Ziele, Paywall-Bildschirme und andere sensible Inhalte, sofern Werkzeuge für Sitzungsaufzeichnung oder Diagnose eingesetzt werden.',
        'Nutree verwendet Gesundheitsdaten, Daten von Kindern oder sensible Ernährungsdaten nicht für verhaltensbasierte Werbung, Lookalike-Zielgruppen oder ähnliche Werbezwecke.',
      ],
    },
    {
      title: 'Datenschutz für Kinder',
      body: [
        'Nutree richtet sich an Nutzer ab 16 Jahren. Nutree erlaubt Nutzern unter 16 Jahren nicht, ein Konto zu erstellen oder die App zu nutzen. Nach vietnamesischem Recht gilt eine Person unter 16 Jahren als Kind.',
        'Ein Elternteil oder gesetzlicher Vertreter kann über die App oder unter privacy@nutreeai.com Auskunft, Berichtigung, Export, Einschränkung oder Löschung der Daten einer minderjährigen Person verlangen, die Einwilligung widerrufen oder die Schließung des Kontos beantragen.',
        'Stellt Nutree fest, dass es Daten eines Nutzers unter 16 Jahren erhoben hat, wird Nutree die Verarbeitung einschränken oder einstellen und die Daten nach Maßgabe des anwendbaren Rechts löschen.',
        'Für Nutzer außerhalb Vietnams wendet Nutree die örtlichen Altersgrenzen und Anforderungen an die Einwilligung der Eltern an. Stellt Nutree fest, dass es Daten eines nicht berechtigten Nutzers ohne die erforderliche Genehmigung erhoben hat, wird Nutree die Verarbeitung einschränken oder einstellen und die Daten nach Maßgabe des anwendbaren Rechts löschen.',
      ],
    },
    {
      title: 'Datenspeicherung',
      body: [
        'Nutree bewahrt personenbezogene Daten auf, solange Ihr Konto aktiv ist und so lange, wie es erforderlich ist, um den Dienst bereitzustellen, rechtlichen Pflichten nachzukommen, Streitigkeiten beizulegen, die Bedingungen durchzusetzen, die Sicherheit zu gewährleisten oder den Verlauf der Einwilligungen nachzuweisen.',
        'Wenn Sie Ihr Konto löschen, löscht Nutree aktive Kontodaten, Mahlzeitenprotokolle und Fotos gemäß dem Löschablauf oder anonymisiert sie. Backups, Sicherheitsprotokolle, Zahlungsunterlagen und Kopien bei Anbietern können, soweit rechtlich oder technisch erforderlich, eigenen Aufbewahrungsfristen unterliegen.',
        'Einwilligungsnachweise können aufbewahrt werden, wenn dies erforderlich ist, um nachzuweisen, dass eine Einwilligung eingeholt, geändert oder widerrufen wurde.',
      ],
    },
    {
      title: 'Ihre Rechte',
      body: [
        'Je nach anwendbarem Recht können Sie Auskunft, Berichtigung, Export, Einschränkung oder Löschung Ihrer personenbezogenen Daten verlangen, Widerspruch einlegen oder die Einwilligung widerrufen.',
        'Ein Elternteil oder gesetzlicher Vertreter kann diese Rechte im Namen eines Kindes ausüben, nachdem Nutree die Identität und die Befugnis des Antragstellers überprüft hat.',
        'Sie können Anfragen über die App oder per Kontaktaufnahme unter privacy@nutreeai.com stellen. Nutree wird innerhalb der nach anwendbarem Recht vorgeschriebenen Frist antworten.',
      ],
    },
    {
      title: 'Datensicherheit',
      body: [
        'Nutree setzt HTTPS/TLS bei der Übertragung, Zugriffskontrollen, Schutzmaßnahmen der Anbieter, Überwachung und betriebliche Kontrollen ein, die dem Schutz personenbezogener Daten dienen.',
        'Nutree bemüht sich, sensible Daten in Protokollen, Diagnosen, Analysen und Support-Abläufen zu begrenzen. Die Fehlerüberwachung soll E-Mail-Adressen, Gesundheitswerte, Mahlzeitenbeschreibungen, Bild-URLs und ähnliche sensible Inhalte nach Möglichkeit bereinigen.',
        'Kein System ist vollständig sicher. Falls ein Datenvorfall eine Benachrichtigung erfordert, wird Nutree betroffene Nutzer, Erziehungsberechtigte oder Aufsichtsbehörden benachrichtigen, soweit dies nach anwendbarem Recht vorgeschrieben ist.',
      ],
    },
    {
      title: 'Internationale Nutzer und Datenübermittlungen',
      body: [
        'Nutree wird von der NUTREE AI VIETNAM JOINT STOCK COMPANY betrieben. Daten können in Vietnam und in anderen Regionen verarbeitet werden, in denen unsere Anbieter für Cloud, KI, Analysen, Zahlungen, Support oder Infrastruktur tätig sind.',
        'Wenn Sie sich in der EU/im EWR oder im Vereinigten Königreich befinden, gilt die DSGVO bzw. die UK GDPR. Nutree verarbeitet personenbezogene Daten auf diesen Rechtsgrundlagen, wie in dieser Erklärung beschrieben: Vertragserfüllung zur Bereitstellung des Dienstes und der Abonnements; Einwilligung, soweit diese Erklärung sie einholt; berechtigte Interessen an Sicherheit und Produktbetrieb, soweit gesetzlich zulässig; und rechtliche Verpflichtung. Gesundheits-, Ernährungs- und damit zusammenhängende Daten sind besondere Kategorien personenbezogener Daten und werden auf Grundlage Ihrer ausdrücklichen Einwilligung verarbeitet, die Sie widerrufen können. Sie können Auskunft, Berichtigung, Löschung, Einschränkung, Datenübertragbarkeit oder Widerspruch verlangen und die Einwilligung widerrufen. Sie können sich außerdem bei Ihrer örtlichen Aufsichtsbehörde beschweren. Übermittlungen personenbezogener Daten außerhalb des EWR oder des Vereinigten Königreichs stützen sich auf geeignete Garantien wie Standardvertragsklauseln.',
        'Das Alter, ab dem eine Person digitalen Diensten zustimmen darf, unterscheidet sich je nach Land und liegt in der Regel zwischen 13 und 16 Jahren. Soweit örtliches Recht unterhalb dieses Alters die Einwilligung der Eltern verlangt, ist diese Einwilligung erforderlich. Das eigene Mindestalter von Nutree zum Anlegen eines Kontos oder zur Nutzung der App beträgt 16 Jahre.',
        'Wenn Sie sich in einem anderen Land befinden, einschließlich Singapur, Thailand, Australien, Kanada, Japan, Korea oder Brasilien, können Ihnen Rechte nach örtlichem Recht zustehen, einschließlich des PDPA von Singapur, des PDPA von Thailand, der LGPD oder ähnlicher Vorschriften. Sie können diese Rechte über die App oder per E-Mail an privacy@nutreeai.com ausüben.',
        'Bei Kindern in den Vereinigten Staaten kann nach dem COPPA, soweit anwendbar, eine überprüfbare Einwilligung der Eltern erforderlich sein. Soweit Garantien für grenzüberschreitende Übermittlungen, Unterauftragsverarbeiter oder örtliche Hinweise erforderlich sind, wird Nutree geeignete Dokumentation und Offenlegungen bereithalten.',
      ],
    },
    {
      title: 'Verbrauchergesundheitsdaten in den USA',
      body: [
        'Dieser Abschnitt gilt für Nutzer in den Vereinigten Staaten, einschließlich nach dem My Health My Data Act von Washington und ähnlichen Gesetzen zu Verbrauchergesundheitsdaten in Nevada, Connecticut und anderen Bundesstaaten.',
        'Zu den gesundheitsbezogenen Daten, die Nutree erhebt, gehören Ernährungsprotokolle, Mahlzeitenfotos, Gewicht und andere Körpermaße, Aktivitätsniveau, Gesundheits- oder Ernährungsziele, Ernährungsvorlieben und -einschränkungen, Ernährungsverlauf, Fortschrittsdaten und Gesundheitsinformationen, die Sie eingeben, einschließlich Apple-Health- oder ähnlicher Plattformdaten, die Sie freigeben.',
        'Nutree verwendet diese Daten, um Mahlzeitenanalyse, Ernährungsprotokollierung, Nährwertschätzungen, Fortschrittsverfolgung, personalisierte Mahlzeitenvorschläge, Konto- und Abonnementvorgänge, Support, Sicherheit und die Einhaltung von Rechtspflichten bereitzustellen, wie in dieser Erklärung beschrieben.',
        'Nutree gibt diese Daten nur an die in Dienste Dritter genannten Kategorien von Dienstleistern weiter: Authentifizierung, KI-Mahlzeitenanalyse, Bildspeicherung, Abonnement- und Zahlungsabwicklung, Produktanalyse, Fehlerüberwachung, von Ihnen freigegebene Plattform-Gesundheits-APIs sowie Anbieter für Lebensmittel, Übersetzung, Backend, Cloud und Datenbanken. Die Weitergabe beschränkt sich auf das, was für den Betrieb von Nutree nötig ist. Nutree verkauft keine Verbrauchergesundheitsdaten und keine anderen personenbezogenen Daten.',
        'Sie können Auskunft oder Löschung dieser Daten verlangen oder die Einwilligung widerrufen, über die App, per E-Mail an privacy@nutreeai.com oder anhand der Schritte zur Kontolöschung unter https://nutreeai.com/de/delete-account.',
      ],
    },
    {
      title: 'Änderungen dieser Erklärung',
      body: [
        'Nutree kann diese Erklärung aktualisieren, um Änderungen am Produkt, an der Technologie, an der Rechtslage oder an betrieblichen Abläufen widerzuspiegeln.',
        'Wenn eine Änderung Kinder, sensible Daten oder eine einwilligungspflichtige Verarbeitung wesentlich betrifft, wird Nutree – soweit gesetzlich vorgeschrieben – eine erneute Einwilligung einholen, statt sich allein auf die fortgesetzte Nutzung zu stützen.',
      ],
    },
    {
      title: 'Kontakt',
      body: [
        'Bei Fragen oder Anliegen zum Datenschutz wenden Sie sich an die NUTREE AI VIETNAM JOINT STOCK COMPANY unter privacy@nutreeai.com.',
        'Rechtliche Mitteilungen können an legal@nutreeai.com gesendet werden. Nutree kann weitere Angaben zur Unternehmensregistrierung, die Anschrift und Anfragekanäle in der App oder auf der Website veröffentlichen, sobald diese feststehen.',
      ],
    },
  ],
};
