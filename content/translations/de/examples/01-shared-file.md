---
translated_from: 2026-12-11

title: Die geteilte Datei, für die Sie sich anmelden sollen
summary: Ein Partner, den Sie kennen, teilt ein Dokument. Die Benachrichtigung ist echt, doch wer sie öffnet, landet auf einer zweiten Anmeldeseite.

situation: |
  Es ist Montag, 08:52 Uhr. Dana, Ihre Ansprechperson bei einem Beratungspartner, mit dem Sie seit Jahren zusammenarbeiten, hat eine Datei namens „Bonusabrechnung Q4 2026“ geteilt. Die Benachrichtigung kommt von Danas echter Adresse. Sie klicken auf **Öffnen**, sehen eine Vorschau, und dann verlangt eine Seite, dass Sie sich erneut anmelden, um das Dokument anzusehen.

convincing:
  - Die Benachrichtigung ist echt. Sie kommt vom echten Konto eines Partners, das Angreifer übernommen haben. Name, Signatur und bisheriger Austausch passen also.
  - Der Dateiname passt zur Jahreszeit. Microsoft hat Namen wie „Audit Report 2024“ und „Forms related to Tax submission“ gesehen.
  - Die Anmeldeseite sieht aus wie die, die Sie jeden Tag nutzen, und sie kann Ihre MFA-Bestätigung direkt an den Angreifer weiterreichen.

request: Das Passwort für Ihr Arbeitskonto eingeben und die Anmeldung bestätigen, auf einer Seite, zu der Sie über eine geteilte Datei gekommen sind.

impact: |
  Die Seite sitzt zwischen Ihnen und dem echten Dienst. Sie reicht Ihr Passwort und Ihre MFA-Bestätigung weiter und behält die angemeldete Sitzung für den Angreifer. Er kann Ihre E-Mails lesen, Regeln anlegen, die Antworten verstecken, und dieselbe „geteilte Datei“ an alle schicken, mit denen Sie zusammenarbeiten. In einer Kampagne, die Microsoft im Januar 2026 beschrieb, verschickten die Angreifer aus einem einzigen kompromittierten Postfach mehr als 600 weitere Phishing-E-Mails und antworteten Menschen, die nachfragten, ob die Nachricht echt sei.

do_now: Melden Sie sich nicht an. Fragen Sie Dana in einem separaten Gespräch, ob Dana die Datei geteilt hat.
carry_on: Wenn die Datei echt ist, bitten Sie Dana, sie mit Ihrem Arbeitskonto zu teilen, und öffnen Sie sie in Ihrem eigenen OneDrive, SharePoint oder Teams. Melden Sie die Benachrichtigung in jedem Fall.
if_you_acted: Informieren Sie die IT, dass Sie Ihr Passwort auf einer Seite eingegeben haben, zu der Sie über eine geteilte Datei gekommen sind, und wann. Die IT muss alle Ihre Sitzungen abmelden und nach neuen Postfachregeln suchen, denn eine Passwortänderung allein beendet eine gestohlene Sitzung nicht.

tour:
  when: Montag, 08:52 Uhr
  who: Alle
  question: Das Dokument wartet. Was tun Sie?
  choices:
    - text: Anmelden. Die Freigabe kam von Danas echter Adresse, also passt das schon.
      why: Danas Konto ist echt, aber vielleicht nutzt es gerade nicht Dana. Angreifer übernehmen das Postfach eines Partners, weil man dessen Nachrichten vertraut, und die Anmeldeseite gibt Ihr Passwort und Ihre Bestätigung direkt an sie weiter.
    - text: Prüfen, ob Schloss-Symbol und Adresse stimmen, dann anmelden.
      why: Ein Blick lohnt sich, klärt die Sache aber nicht. Solche Seiten haben gültige Zertifikate und glaubwürdige Adressen. Die eigentliche Frage ist, ob Dana die Datei geteilt hat, und das kann nur Dana beantworten.
    - text: Seite schließen. Dana per neuer Nachricht oder Anruf fragen, ob Dana sie geschickt hat.
      why: Ein separates Gespräch ist der eine Kanal, den der Angreifer nicht kontrolliert. Ist die Datei echt, kann Dana sie in einer Minute richtig teilen.

handout_card:
  title: Geteilte Datei fordert Anmeldung
  who: Alle
  cue: eine Freigabe von jemandem, den Sie kennen, dann eine Anmeldeseite
  request: Zum Ansehen bitte anmelden.
  response: Nicht anmelden. Beim Absender separat per Chat oder Anruf nachfragen.

illustration:
  caption: Nach den Kampagnen mit geteilten Dateien, die Microsoft im Oktober 2024 und im Januar 2026 beschrieben hat. Namen, Adressen und die Datei sind erfunden.
  panels:
    - alt: Ein E-Mail-Fenster mit „Dana Weber hat eine Datei mit Ihnen geteilt“, einer PDF-Datei namens „Bonusabrechnung Q4 2026“ und einer Schaltfläche „Öffnen“.
      legend:
        - Das Konto eines echten Kontakts. Die Benachrichtigung ist echt, aber der Angreifer nutzt das Konto.
        - „Öffnen“ führt zu einer Vorschau und von dort weiter auf eine andere Seite.
    - alt: Eine Browserseite unter alderfinch-docs.example mit dem Titel „Sicheres Dokument. Zum Lesen anmelden“, die nach E-Mail-Adresse und Passwort fragt.
      legend:
        - Eine zweite Anmeldung, obwohl Sie die Freigabe schon geöffnet haben.
        - Nicht die übliche Anmeldeadresse Ihres Unternehmens.

clip:
  steps:
    - caption: Montagmorgen. Ein bekannter Partner teilt eine Datei.
      visual: Eine E-Mail-Benachrichtigung, dass Dana Weber „Bonusabrechnung Q4 2026“ geteilt hat.
    - caption: Die Benachrichtigung ist echt. Sie kommt von Danas echtem Konto, das Angreifer übernommen haben.
      visual: Die Absenderzeile ist rot umrandet.
    - caption: Beim Öffnen sollen Sie sich *erneut anmelden*, um das Dokument zu sehen.
      visual: Eine Anmeldeseite mit dem Titel „Sicheres Dokument. Zum Lesen anmelden“.
    - caption: Was Sie hier eingeben, Passwort und Bestätigung, geht an den Angreifer.
      visual: Das Anmeldeformular und die Adressleiste sind umrandet.
    - caption: Ob Dana es war, weiß nur Dana. Fragen Sie separat per Chat oder Anruf.
      visual: Beide Bildschirme nebeneinander.

sources:
  - publisher: Microsoft Threat Intelligence
    title: File hosting services misused for identity phishing
    note: Kompromittierte Konten bei vertrauenswürdigen Lieferanten teilen Dateien über OneDrive, SharePoint und Dropbox; die Datei führt zu einer Adversary-in-the-Middle-Anmeldeseite.
  - publisher: Microsoft Defender Security Research Team
    title: Resurgence of a multi-stage AiTM phishing and BEC campaign abusing SharePoint
    note: Kampagne im Energiesektor; mehr als 600 Folge-E-Mails aus einem Postfach; Sitzungen mussten widerrufen werden, ein Zurücksetzen der Passwörter reichte nicht.
  - publisher: Microsoft Threat Intelligence und Microsoft Defender Security Research Team
    title: "Email threat landscape: Q3 2026 trends and insights"
    note: Zahlen zur Verbreitung für Juli bis September 2026.
---

## Was die Berichte sagen

Microsoft berichtete im Oktober 2024, dass Angreifer seit Mitte April 2024 zunehmend **kompromittierte Konten bei vertrauenswürdigen Lieferanten** nutzten, um Dateien über OneDrive, SharePoint und Dropbox zu teilen. Weil die Freigabe von einem echten Konto kommt, ist die Benachrichtigungs-E-Mail die des Dienstes selbst. Bei SharePoint und OneDrive zeigt sie die Adresse des Benutzers beim Lieferanten. Manche Empfänger mussten zuerst ihre E-Mail-Adresse und einen Einmalcode eingeben, bevor sich eine schreibgeschützte Vorschau öffnete, mit einem Link weiter zu einer Adversary-in-the-Middle-Seite (AiTM). Microsoft beschrieb die Kampagnen als „allgemein und opportunistisch“.

Im Januar 2026 beschrieb Microsoft eine ähnliche Kampagne gegen Organisationen im Energiesektor, mit einer SharePoint-Freigabe zum Thema Angebot oder Geheimhaltungsvereinbarung (NDA). Nachdem sie eine Sitzung gestohlen hatten, legten die Angreifer eine Posteingangsregel an, die eingehende E-Mails löschte, schickten mehr als 600 weitere Phishing-E-Mails an die Kontakte des Opfers und antworteten Empfängern, die die Nachricht infrage stellten. Microsoft betonte, dass ein Zurücksetzen des Passworts allein nicht reichte: Die Sitzungen mussten widerrufen und die MFA-Änderungen der Angreifer entfernt werden.

## Wie häufig ist das?

Microsofts E-Mail-Bedrohungsbericht für das dritte Quartal 2026 (veröffentlicht am 5. November 2026) zählte von Juli bis September 2026 etwa **7,3 Milliarden erkannte E-Mail-Phishing-Bedrohungen**. Von den Angriffen mit einer Nutzlast führten etwa **94–96 % zu einer Phishing-Website oder einer gefälschten Anmeldeseite** statt zu Schadsoftware. Das sind Erkennungen in Microsofts eigener Telemetrie; laut Bericht zeigen die Zahlen nicht, ob Nachrichten geöffnet oder Konten kompromittiert wurden. DocuSign war im September 2026 der am häufigsten imitierte Unternehmensdienst, mit 29 % der Nachrichten mit gefälschtem Absender in diesem Monat. Das erinnert daran, dass Anfragen zur elektronischen Signatur genauso funktionieren wie Dateifreigaben.

## Varianten, die dieselbe Entscheidung verlangen

- Eine Anfrage zur elektronischen Signatur, eine Sprachnachricht, ein Portal für „sichere Nachrichten“ oder ein HR-Dokument statt einer Dateifreigabe.
- Ein QR-Code in einer PDF-Datei, der zur gleichen Art von Anmeldeseite führt. Laut Microsoft steckten im Juli und August 2026 78 % der QR-Code-Angriffe in PDFs, im September 61 %.
- Eine Freigabe aus Ihrem eigenen Unternehmen, über das übernommene Konto einer Kollegin oder eines Kollegen.

## Warum der Rat funktioniert

Adresse und Schloss-Symbol zu prüfen hilft manchmal, aber Angreifer nutzen gültige Zertifikate und in manchen Kampagnen echte Hosting-Dienste. Wer über einen selbst gewählten Kanal beim Absender nachfragt, klärt die Frage, auf die es ankommt: Wurde die Datei wirklich geteilt? Wenn ja, kann der Absender sie mit Ihrem Arbeitskonto teilen, und Sie brauchen nie eine zweite Anmeldung.
