---
translated_from: 2026-12-11

title: Der Roboter-Check, der einen Befehl verlangt
summary: Ein vertraut wirkender Roboter-Check fordert Sie auf, Windows + R zu drücken, etwas einzufügen und die Eingabetaste zu drücken. Damit führen Sie einen Befehl aus, den die Seite für Sie kopiert hat.

situation: |
  Es ist Mittwoch, 12:30 Uhr. Sie registrieren sich für eine Branchenkonferenz im Januar. Bevor das Formular lädt, erscheint ein Fenster mit der Frage „Sind Sie ein Mensch?“, und nachdem Sie den Haken gesetzt haben, zeigt es drei Schritte: Windows + R drücken, Strg + V drücken, Eingabe drücken.

convincing:
  - Roboter-Checks gibt es überall, ein weiterer fällt nicht auf.
  - Die Website kann echt, aber kompromittiert sein, oder Sie sind über eine Anzeige, ein Suchergebnis oder eine E-Mail dorthin gekommen.
  - Die Schritte sind nur Tastendrücke. Es fühlt sich nicht an, als würden Sie etwas installieren.
  - Nach dem Einfügen ist nur eine harmlose Zeile wie „Ich bin kein Roboter“ zu sehen. Der eigentliche Befehl steht davor, außerhalb des sichtbaren Bereichs.

request: Das Dialogfeld „Ausführen“ (oder das Terminal) öffnen, einfügen, was die Seite in Ihre Zwischenablage kopiert hat, und die Eingabetaste drücken.

impact: |
  Sie führen den Befehl des Angreifers selbst aus und umgehen damit viele Schutzmaßnahmen. Microsoft hat beobachtet, dass so Programme zum Passwortdiebstahl wie Lumma Stealer und Fernzugriffstools installiert wurden. Auf dem Mac verlangt derselbe Trick, dass Sie etwas ins Terminal einfügen, fragt dann nach Ihrem Passwort und installiert ein Programm, das Daten stiehlt.

do_now: Schließen Sie die Seite. Ein Roboter-Check hat keinen Grund, Sie einen Befehl auf Ihrem Computer ausführen zu lassen.
carry_on: Registrieren Sie sich in einem neuen Tab über die Website des Veranstalters, oder fragen Sie dort nach einem anderen Weg zur Registrierung. Wenn eine Website, die Sie brauchen, das immer wieder zeigt, sagen Sie der IT Bescheid, damit sie die Seite prüfen und sperren kann.
if_you_acted: Informieren Sie sofort die IT, dass Sie einen Befehl von einer Webseite ausgeführt haben, und wann. Geben Sie auf diesem Computer keine Passwörter ein, bis die IT ihn geprüft hat.

tour:
  when: Mittwoch, 12:30 Uhr
  who: Alle
  question: Die Schritte stehen auf dem Bildschirm. Was tun Sie?
  choices:
    - text: Die drei Schritte befolgen. Es ist ja nur eine Prüfung.
      why: Die Seite hat einen Befehl in Ihre Zwischenablage gelegt. Windows + R öffnet das Dialogfeld „Ausführen“, Strg + V fügt den Befehl ein, und die Eingabetaste führt ihn aus. Sie würden die Software des Angreifers selbst installieren.
    - text: Die ersten zwei Schritte machen, ansehen, was eingefügt wird, dann entscheiden.
      why: Dann ist der Befehl nur noch einen Tastendruck von der Ausführung entfernt. Wenn Sie neugierig sind, schicken Sie der IT lieber die Adresse der Seite, statt den Angriff selbst vorzubereiten.
    - text: Die Seite schließen. Roboter-Checks verlangen nie, dass Sie etwas ausführen.
      why: Echte Prüfungen laufen innerhalb der Seite ab. Finden Sie einen anderen Weg zur Registrierung, und sagen Sie der IT Bescheid, wenn eine Website, die Sie brauchen, so etwas zeigt.

handout_card:
  title: Roboter-Check will Tastendrücke
  who: Alle
  cue: ein Roboter-Check mit Schritten für die Tastatur
  request: Windows + R drücken, dann Strg + V, dann Eingabe.
  response: Seite schließen. Ein Roboter-Check verlangt nie, etwas auszuführen.

illustration:
  caption: Nach der ClickFix-Technik, die Microsoft im August 2025 analysiert hat. Die Website, die ID und der Befehl sind erfunden, und der Befehl ist absichtlich fehlerhaft, damit er nicht laufen kann.
  panels:
    - alt: Eine Registrierungsseite für eine Konferenz, überdeckt von einem Fenster mit dem Titel „Sind Sie ein Mensch?“ und drei Schritten, Windows + R drücken, Strg + V drücken, Eingabe drücken.
      legend:
        - Drei Tastendrücke, die das Dialogfeld „Ausführen“ öffnen, einen Befehl einfügen und ihn ausführen.
    - alt: Das Windows-Dialogfeld „Ausführen“ nach dem Einfügen, in dem nur „Ich bin kein Roboter, Verifizierungs-ID 4182“ zu sehen ist. Ein Hinweis zeigt den versteckten Befehl davor.
      legend:
        - Nach dem Einfügen sehen Sie eine harmlos wirkende Zeile.
        - Tatsächlich steht dort ein Befehl, der Software herunterlädt und ausführt (hier absichtlich unbrauchbar gemacht).

clip:
  steps:
    - caption: Auf einer Website, die Sie nutzen, erscheint ein Roboter-Check.
      visual: Eine Registrierungsseite mit einem Roboter-Check.
    - caption: "Er nennt drei Schritte: Windows + R, Strg + V, Eingabe."
      visual: Die drei Schritte sind umrandet.
    - caption: Windows + R öffnet „Ausführen“. Strg + V fügt Text ein, den die Seite kopiert hat.
      visual: Das Dialogfeld „Ausführen“ mit „Ich bin kein Roboter“.
    - caption: Außer Sicht steht ein Befehl, der Software des Angreifers lädt und startet.
      visual: Ein Hinweis zeigt den versteckten Befehl.
    - caption: Eingabe würde ihn ausführen. Echte Checks brauchen Ihre Tastatur nie außerhalb der Seite.
      visual: Zurück zum Roboter-Check.

sources:
  - publisher: Microsoft Threat Intelligence und Microsoft Defender Experts
    title: "Think before you Click(Fix): Analyzing the ClickFix social engineering technique"
    note: Gefälschte CAPTCHA- und Fehlerseiten, Verbreitung über E-Mail, Anzeigen und kompromittierte Websites, und Schadsoftware wie Lumma Stealer.
  - publisher: Microsoft
    title: Microsoft Digital Defense Report 2025
    note: Abschnitt „The rise of ClickFix“.
  - publisher: Microsoft Threat Intelligence
    title: "From open lures to cloaked gates: How a macOS ClickFix campaign learned to hide"
    note: Die macOS-Variante, bei der ein Befehl ins Terminal eingefügt wird.
  - publisher: Microsoft Threat Intelligence
    title: New ClickFix variant "CrashFix" deploying Python Remote Access Trojan
  - publisher: mr.d0x (Sicherheitsforscher)
    title: FileFix – A ClickFix Alternative
    note: Die Variante mit der Adressleiste im Datei-Explorer.
---

## Was die Berichte sagen

Microsofts Analyse vom August 2025 beschreibt gefälschte CAPTCHA-, reCAPTCHA- und Cloudflare-Turnstile-Fenster, Texte mit „Verifizierungs-ID“, Fehlerseiten mit einer Schaltfläche „So beheben Sie das“ und gefälschte Discord-Verifizierungsseiten. Ein Klick kopiert im Hintergrund einen Befehl in die Zwischenablage. Dann wird der Besucher aufgefordert, ihn im Windows-Dialogfeld „Ausführen“, im Windows-Terminal oder in PowerShell einzufügen und auszuführen. Microsoft sah die Technik erstmals ab März 2024 in Phishing-E-Mails; seitdem kommt sie über schädliche Anzeigen auf Gratis-Filmseiten, kompromittierte legitime Websites und Seiten, die bekannte Marken imitieren. Zu den Schadprogrammen gehören Lumma Stealer, laut Microsoft das produktivste, sowie XWorm, AsyncRAT, NetSupport und unter macOS Atomic macOS Stealer. Fertige „ClickFix-Builder“ wurden an Kriminelle für 200 bis 1.500 US-Dollar im Monat verkauft.

## Wie häufig ist das?

- Im **Microsoft Digital Defense Report 2025** zeigt eine Grafik der Erstzugriffsmethoden aus Benachrichtigungen von Microsoft Defender Experts **ClickFix bei 47 %**, vor Phishing mit 35 %. Der Bericht deckt Juli 2024 bis Juni 2025 ab. Er zählt, worüber Microsofts Managed-Detection-Dienst benachrichtigt wurde, nicht alle Angriffe überall.
- Microsofts Beitrag vom August 2025 beschreibt Kampagnen, die „täglich weltweit Tausende Geräte von Unternehmen und Privatnutzern ins Visier nehmen“.
- Microsofts E-Mail-Bericht für das dritte Quartal 2026 zählte **3,1 Millionen E-Mail-Angriffe hinter CAPTCHA-Abfragen im September 2026**, bei denen ein gefälschter Roboter-Check vor einer Phishing-Seite steht. Das ist ein verwandter Einsatz desselben vertrauten Fensters.

## Varianten, die dieselbe Entscheidung verlangen

- **FileFix:** Eine gefälschte Seite für eine „geteilte Datei“ fordert Sie auf, einen „Dateipfad“ zu kopieren, den Datei-Explorer zu öffnen, in die Adressleiste zu klicken und ihn einzufügen.
- **macOS:** Eine gefälschte Downloadseite mit einer Schaltfläche zum Kopieren fordert Sie auf, einen Befehl ins Terminal einzufügen, und fragt dann nach Ihrem Mac-Passwort. Microsoft weist darauf hin, dass macOS 26.4 und neuer im Terminal eine Warnung anzeigen kann, dass es sich um mögliche Schadsoftware handelt und das Einfügen blockiert wurde.
- **CrashFix:** Eine Anzeige für eine Browsererweiterung führt zu einer gefälschten Erweiterung, die den Browser abstürzen lässt und dann eine „Lösung“ zum Ausführen anzeigt.
- **Gefälschte Interview-Websites** für Entwickler zeigen einen „Fehler“ und fordern die Kandidaten auf, eine Lösung einzufügen (siehe [den Coding-Test](../coding-test/index.html)).

## Für IT-Teams

Microsoft schlägt vor, das Dialogfeld „Ausführen“ per Richtlinie zu deaktivieren, wo es nicht gebraucht wird, im Windows-Terminal die Warnung beim Einfügen mehrerer Zeilen einzuschalten und PowerShell-Protokollierung, SmartScreen und Netzwerkschutz zu nutzen.
